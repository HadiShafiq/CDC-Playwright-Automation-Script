// READ-ONLY (WIP V4 075, 2026-12-22): where is an online bidding cancelled (BD 63354 → QT 60017 Re-Finalization)?
// Logs every portal link mentioning bidding for QA_USER, then opens QA_URL (if given) and dumps the screen; with QA_QT it
// fills the first text input next to a "Document No." label and presses Search (a search only, never Save/Submit/Cancel).
//   QA_TOOL=bid-menu QA_USER=881204115188 [QA_URL=/web/epapp/...] [QA_QT=QT…] TEST_ENV=SIT npx playwright test tests/tools/bid-menu.tool.spec.ts --project=tools
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle } from '../../support/modules/qt/pf';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('bid-menu @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'bid-menu');
  test.setTimeout(8 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const user = process.env.QA_USER ?? '881204115188';
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  await page.goto(`${env.baseURL}/web/epapp/task-list`);
  await pfIdle(page);
  const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map((a) => `${(a as HTMLElement).innerText.replace(/\s+/g, ' ').trim()} -> ${(a as HTMLAnchorElement).getAttribute('href')}`))]);
  console.log(`bidding links:\n${links.filter((l) => /bid|bida|lelong|auction/i.test(l)).join('\n') || '(none)'}`);
  console.log(`epapp links:\n${links.filter((l) => /\/web\/epapp\//.test(l)).join('\n')}`);
  // the top menu opens its sub-menus on hover: hover each and log what shows
  for (const top of (process.env.QA_MENUS ?? 'My Application,More').split(',')) {
    const item = page.locator('a', { hasText: top }).first();
    if (!(await item.count())) continue;
    await item.hover().catch(() => {});
    await page.waitForTimeout(1500);
    const shown = await page.evaluate(() => [...document.querySelectorAll('a')].filter((a) => (a as HTMLElement).offsetWidth).map((a) => `${(a as HTMLElement).innerText.replace(/\s+/g, ' ').trim()} -> ${a.getAttribute('href')}`));
    console.log(`after hover ${top}:\n${shown.filter((l) => !/^\s*->/.test(l)).join('\n')}`);
  }
  // Technical Support (/web/epapp/admin): its links, then the row menu of QA_TECH_QT in Quotation / Tender Search (opened, not clicked)
  if (process.env.QA_TECH_QT) {
    await page.goto(`${env.baseURL}/web/epapp/admin`);
    await pfIdle(page);
    const admin = await page.evaluate(() => [...document.querySelectorAll('a')].filter((a) => (a as HTMLElement).offsetWidth).map((a) => (a as HTMLElement).innerText.replace(/\s+/g, ' ').trim()).filter(Boolean));
    console.log(`admin links: ${JSON.stringify(admin.filter((t) => t.length < 80))}`);
    await page.getByRole('link', { name: 'Quotation / Tender Search', exact: true }).first().click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    await page.locator('xpath=//*[normalize-space()="Document No."]/following::input[@type="text"][1]').first().fill(process.env.QA_TECH_QT);
    await page.getByRole('button', { name: 'Search', exact: true }).first().click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    const row = page.locator('tr', { hasText: process.env.QA_TECH_QT }).last();
    console.log(`row: ${(await row.innerText().catch(() => '')).replace(/\s+/g, ' ')}`);
    await row.locator('[id$="_button"]').first().click().catch(() => {});
    await page.waitForTimeout(1000);
    console.log(`row menu: ${JSON.stringify(await page.locator('.ui-menu:visible a, [id$="_menu"]:visible a').allInnerTexts())}`);
    await page.keyboard.press('Escape');
  }
  if (process.env.QA_URL) {
    await page.goto(`${env.baseURL}${process.env.QA_URL}`);
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    if (process.env.QA_QT) {
      const box = page.locator('xpath=//*[contains(normalize-space(text()),"Document No")]/following::input[@type="text"][1]').first();
      if (await box.count()) {
        await box.fill(process.env.QA_QT);
        const search = page.getByRole('button', { name: /^Search$/ }).first();
        if (await search.count()) await search.click();
        await pfIdle(page);
        await page.waitForLoadState('networkidle').catch(() => {});
      }
    }
    await dumpScreen(page, `page ${process.env.QA_URL}`);
    await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'bid-menu.png'), fullPage: true });
  }
  console.log('READ-ONLY: nothing saved');
});
