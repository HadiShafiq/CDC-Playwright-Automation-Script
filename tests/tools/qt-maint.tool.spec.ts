// QT maintenance screens (804 coverage, 2026-12-07): Specification Maintenance (SE 63550-63554), Desk Officer
// Maintenance (QDR 63460-63462 / DAR 63557-63561), Quotation/Tender Maintenance (QC cancellation 63450-63452).
// READ-ONLY: opens QA_URL as QA_USER, searches Quotation/Tender Document No. = QA_QT, dumps the list and opens each row's
// Action control to list its options (never picks one).
//   QA_TOOL=qt-maint QA_USER=881204115188 QA_URL=/web/epapp/specification-maintenance QA_QT=QT260000000004712 TEST_ENV=SIT npx playwright test tests/tools/qt-maint.tool.spec.ts --project=tools
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pageMessages, pfIdle, pressAndConfirm } from '../../support/modules/qt/pf';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-maint @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-maint');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const user = process.env.QA_USER!;
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  const url = process.env.QA_URL ?? '/web/epapp/specification-maintenance';
  await page.goto(`${env.baseURL}${url}`);
  await pfIdle(page);
  const qt = process.env.QA_QT ?? '';
  if (qt) {
    await page.locator('xpath=//*[contains(normalize-space(text()),"Document No.")]/following::input[@type="text"][1]').first().fill(qt);
    await page.getByRole('button', { name: 'Search', exact: true }).first().click();
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
  }
  const tag = `maint ${url.split('/').pop()} ${qt}`;
  await dumpScreen(page, tag);
  // the Action column: links / icons / split buttons / selects in the result rows
  const rows = page.locator('tbody tr').filter({ hasText: qt || /QT\d{15}/ });
  const n = await rows.count();
  for (let i = 0; i < n; i++) {
    const row = rows.nth(i);
    const ctrls = await row.evaluate((r) => [...r.querySelectorAll('a, button, img[title], select')].map((e) => `${e.tagName.toLowerCase()} ${(e.getAttribute('title') ?? '') || (e.textContent ?? '').trim().slice(0, 40)}${e.tagName === 'SELECT' ? ` [${[...(e as HTMLSelectElement).options].map((o) => o.text.trim()).join(' / ')}]` : ''}`));
    console.log(`row ${i}: ${(await row.innerText()).replace(/\s+/g, ' ').slice(0, 200)}\n   controls: ${ctrls.join(' | ')}`);
    const menuBtn = row.locator('[id$="_button"], .ui-menubutton button, .ui-splitbutton-menubutton').first();
    if (await menuBtn.count()) {
      await menuBtn.click();
      const items = await page.locator('.ui-menu:visible li').evaluateAll((ls) => ls.map((l) => `${(l.textContent ?? '').trim()}${l.classList.contains('ui-state-disabled') || l.querySelector('.ui-state-disabled') ? ' (disabled)' : ''}`));
      console.log(`   menu: ${items.join(' | ')}`);
      await page.keyboard.press('Escape');
    }
  }
  if (process.env.QA_OPEN === '1' && n) {
    // the row's pencil ("Click … to update"), or with QA_OPTION its "Option" menu item (Quotation/Tender Maintenance:
    // View | Update | Clone): opens the maintenance form, saves nothing
    if (process.env.QA_OPTION) {
      await rows.first().getByRole('button', { name: 'Option' }).click();
      await page.locator('.ui-menu:visible li').filter({ hasText: new RegExp(`^\\s*${process.env.QA_OPTION}\\s*$`) }).first().click();
    } else await rows.first().locator('img[title*="update" i], img[title*="pencil" i]').first().click();
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    await dumpScreen(page, `${tag} opened`);
    console.log(`tabs: ${(await page.locator('li.ui-tabmenuitem:visible, ul.ui-tabs-nav li:visible').allInnerTexts()).map((t) => t.trim()).join(' | ')}`);
    if (process.env.QA_PRESS) {
      // STATE-CHANGING (QA_PRESS=Submit): press that button and answer its confirmation
      const msgs = await pressAndConfirm(page, process.env.QA_PRESS, (m) => console.log(m));
      await pfIdle(page).catch(() => {});
      console.log(`${process.env.QA_PRESS}: ${[...msgs, ...(await pageMessages(page))].join(' | ')}`);
      return;
    }
  }
  console.log('READ-ONLY: nothing saved');
});
