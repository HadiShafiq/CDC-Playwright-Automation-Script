// READ-ONLY: open our own QTs' tasks at different statuses and read every dropdown / radio on every tab, looking for a
// Quotation / Tender Type other than Open (user 2026-12-16). Nothing is claimed, saved or submitted.
//   QA_TOOL=qt-type-scan QA_LOGIN_LOCK=1 QA_TARGETS="<login>:<QT no>[:maint],…" TEST_ENV=SIT npx playwright test tests/tools/qt-type-scan.tool.spec.ts --project=tools
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { openTab, pfIdle } from '../../support/modules/qt/pf';
import { findTask, openTask } from '../../support/modules/qt/tasklist';
import { scanTypes } from '../../support/modules/qt/type-scan';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-type-scan @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-type-scan');
  test.setTimeout(60 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const log = (m: string) => console.log(m);
  for (const target of process.env.QA_TARGETS!.split(',')) {
    const [user, qt, mode] = target.split(':');
    try {
      const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
      if (!pw) throw new Error('no password');
      await ssoLogin(page, env, user, pw, () => {});
      if (mode === 'maint') {
        await page.goto(`${env.baseURL}/web/epapp/quotation-tender-maintenance`);
        await pfIdle(page);
        await page.locator('xpath=//*[contains(normalize-space(text()),"Document No.") or contains(normalize-space(text()),"Tender No.")]/following::input[@type="text"][1]').first().fill(qt);
        await page.getByRole('button', { name: 'Search', exact: true }).first().click();
        await pfIdle(page);
        await page.locator('tbody tr').filter({ hasText: qt }).first().getByRole('button', { name: 'Option' }).click();
        await page.locator('.ui-menu:visible li').filter({ hasText: /^\s*Update\s*$/ }).first().click();
        await pfIdle(page);
      } else {
        const row = await findTask(page, env.baseURL, qt);
        if (!row?.linkId) throw new Error('not in My Task');
        if (row.claimId) throw new Error('group task: not opened (opening would claim it)');
        await openTask(page, env.baseURL, qt, log, 0);
      }
      const tabs = [...new Set((await page.locator('li.ui-tabmenuitem:visible, .ui-tabs-nav li:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean))];
      const all: string[] = [];
      let screens = 0, selects = 0, status = '', type: unknown = '';
      for (const t of ['', ...tabs]) {
        if (t) await openTab(page, t).catch(() => {});
        const r = await scanTypes(page, qt, `${mode ?? 'task'} ${t || 'first view'}`);
        if (!r) continue;
        screens++; selects += r.selects; status ||= r.status; if (r.qtType.length) type = r.qtType.join('/');
        all.push(...r.hits);
      }
      console.log(`OK ${qt} ${mode ?? 'task'} | ${status || (await page.title())} | ${screens} views, ${selects} dropdowns | type radio: ${type || '-'} | other types: ${[...new Set(all)].join('; ') || 'NONE'}`);
    } catch (e) {
      console.log(`-- ${qt} ${mode ?? 'task'} (${user}): ${String((e as Error).message).slice(0, 160)}`);
    }
    await ssoLogout(page, env).catch(() => {});
  }
});
