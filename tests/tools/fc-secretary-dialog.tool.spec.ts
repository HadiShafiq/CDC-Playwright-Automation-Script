// READ-ONLY (WIP V4 043, 2026-12-24): what does the "Add … Secretary" dialog of the Assign FC Secretary task offer?
// Opens the task of QA_QT as QA_USER, the Procurement Board / Quotation Committee Secretary tab, presses Add, logs the
// dialog (radio labels, menus, preset values) and closes it with Cancel / the close icon. Never Save / Submit / OK.
//   QA_TOOL=fc-sec-dialog QA_QT=QT… [QA_USER=881204115188] TEST_ENV=SIT npx playwright test tests/tools/fc-secretary-dialog.tool.spec.ts --project=tools
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { openTab, pfIdle } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('fc-sec-dialog @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'fc-sec-dialog');
  test.setTimeout(8 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const qt = process.env.QA_QT;
  if (!qt) throw new Error('QA_QT is required');
  const user = process.env.QA_USER ?? '881204115188';
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  const log = (m: string) => console.log(m);
  await ssoLogin(page, env, user, pw, log);
  await openTask(page, env.baseURL, qt, log);
  const pb = await page.locator('li.ui-tabmenuitem:visible, a:visible, span:visible', { hasText: /^\s*Procurement Board Secretary\s*$/ }).count();
  const tab = pb ? 'Procurement Board Secretary' : 'Quotation Committee Secretary';
  log(`tab: ${tab}`);
  await openTab(page, tab);
  await pfIdle(page);
  await page.getByRole('button', { name: 'Add', exact: true }).first().click();
  const dlg = page.locator('.ui-dialog:visible').filter({ hasText: /Add .*Secretary/ }).first();
  await dlg.waitFor({ timeout: 20_000 });
  await pfIdle(page);
  const info = await dlg.evaluate((d) => ({
    title: (d.querySelector('.ui-dialog-title') as HTMLElement | null)?.innerText,
    radios: [...d.querySelectorAll('.ui-radiobutton')].map((r) => {
      const input = r.querySelector('input') as HTMLInputElement | null;
      const label = input ? d.querySelector(`label[for="${input.id}"]`) : null;
      return `${(label as HTMLElement | null)?.innerText ?? '?'} = ${input?.value} ${/ui-state-active/.test(r.querySelector('.ui-radiobutton-box')?.className ?? '') ? '(selected)' : ''}`;
    }),
    selects: [...d.querySelectorAll('select')].map((s) => `${s.id.split(':').pop()}: [${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).join(' | ')}] selected=${(s as HTMLSelectElement).selectedOptions[0]?.text.trim()}`),
    text: (d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 1500),
  }));
  log(JSON.stringify(info, null, 1));
  // QA_SEARCH: a search only (IC, or empty = everybody offered); logs the result rows, never ticks or presses OK
  if (process.env.QA_SEARCH !== undefined) {
    const ic = process.env.QA_SEARCH.trim();
    if (ic) {
      const idType = await dlg.evaluate((d) => [...d.querySelectorAll('select')].find((x) => [...(x as HTMLSelectElement).options].some((o) => o.text.trim() === 'Identification Card'))?.id.replace(/_input$/, '') ?? '');
      await page.evaluate((id) => { const s = document.getElementById(`${id}_input`) as HTMLSelectElement; s.value = [...s.options].find((o) => o.text.trim() === 'Identification Card')!.value; s.dispatchEvent(new Event('change', { bubbles: true })); }, idType);
      await pfIdle(page);
      await dlg.locator('xpath=.//*[starts-with(normalize-space(text()),"Identification No")]/following::input[@type="text"][1]').first().fill(ic);
    }
    await dlg.getByRole('button', { name: 'Search', exact: true }).first().click();
    await pfIdle(page);
    await page.waitForTimeout(2000);
    const rows = await dlg.locator('tbody tr').allInnerTexts();
    log(`search "${ic}": ${rows.length} row(s)\n${rows.map((r) => r.replace(/\s+/g, ' ').trim()).join('\n')}`);
  }
  await page.screenshot({ path: `test-results/fc-sec-dialog-${qt}.png`, fullPage: true });
  // close without adding anything
  const cancel = dlg.getByRole('button', { name: /^(Cancel|Close)$/ }).first();
  if (await cancel.count()) await cancel.click(); else await dlg.locator('.ui-dialog-titlebar-close').first().click();
  await pfIdle(page);
  log('dialog closed (nothing added, nothing saved)');
});
