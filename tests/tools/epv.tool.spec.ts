// EPV (Extension of Proposal Validity, statuses 60350-60354; 804 coverage, 2026-12-07). A TENDER QT (Quotation QTs have
// Proposal Validity disabled): DO → Quotation/Tender Maintenance → Update → Proposal Validity (Days) → Submit = EPV 60350,
// task "FC Approve QT Change" (FC secretary) on /web/epapp/appl-proposal-valid-period-extension.
// READ-ONLY by default: opens that task, types today's Decision Date, dumps the Type of Request table. Nothing is saved.
// QA_DECISION=<option text> QA_PRESS=Submit: pick that Decision on every request row, remark, Submit (STATE-CHANGING).
//   QA_TOOL=epv QA_QT=QT260000000004708 QA_USER=511205010033 TEST_ENV=SIT npx playwright test tests/tools/epv.tool.spec.ts --project=tools
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('epv @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'epv');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const qt = process.env.QA_QT!, user = process.env.QA_USER!;
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  await openTask(page, env.baseURL, qt, (m) => console.log(m));
  await pfIdle(page);
  // Decision Date by Supplier Finalization Committee Chairperson: today (live date), dd/MM/yyyy
  const d = new Date();
  const today = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  // the label is split ("* Decision Date by Supplier Finalization" <br> "Committee Chairperson"): take the innermost
  // element whose text contains it, then the next text box (the calendar input)
  const date = page.locator('xpath=//*[contains(normalize-space(.),"Decision Date by Supplier")][not(*[contains(normalize-space(.),"Decision Date by Supplier")])]/following::input[@type="text"][1]').first();
  // the box is read-only: open its calendar and pick today (live date)
  const readOnly = await date.evaluate((e) => (e as HTMLInputElement).readOnly || (e as HTMLInputElement).disabled).catch(() => true);
  if (readOnly || !(await date.isVisible().catch(() => false))) {
    await page.locator('xpath=//*[contains(normalize-space(.),"Decision Date by Supplier")][not(*[contains(normalize-space(.),"Decision Date by Supplier")])]/following::*[contains(@class,"ui-datepicker-trigger") or self::button][1]').first().click();
    await page.locator('#ui-datepicker-div td.ui-datepicker-today a, .ui-datepicker:visible td.ui-datepicker-today a').first().click();
  } else {
    await date.click();
    await date.pressSequentially(today);
    await date.press('Tab');
  }
  await pfIdle(page);
  await page.keyboard.press('Escape');
  console.log(`decision date: ${await page.evaluate(() => [...document.querySelectorAll('input[type=text]')].filter((i) => /\d{2}\/\d{2}\/\d{4}/.test((i as HTMLInputElement).value)).map((i) => `${i.id.split(':').pop()}=${(i as HTMLInputElement).value}`).join(', '))}`);
  await dumpScreen(page, `epv ${qt}`);
  const rows = await page.evaluate(() => [...document.querySelectorAll('tbody tr')].filter((r) => (r as HTMLElement).offsetParent && r.querySelector('select')).map((r) => `${(r as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 120)} :: ${[...r.querySelectorAll('select')].map((s) => `${s.id.split(':').slice(-2).join(':')} [${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).join(' / ')}]`).join(' ; ')}`));
  console.log(`request rows with a Decision:\n  ${rows.join('\n  ') || '(none)'}`);
  if (!process.env.QA_DECISION || !process.env.QA_PRESS) { console.log('READ-ONLY: nothing saved'); return; }
  const ids = await page.evaluate(() => [...document.querySelectorAll('tbody tr select')].filter((s) => (s.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent).map((s) => s.id.replace(/_input$/, '')));
  if (!ids.length) throw new Error('no Decision select on the request rows (nothing changed)');
  for (const id of ids) { await pfSelect(page, id, process.env.QA_DECISION); await pfIdle(page); }
  // Attach File(s) is mandatory on the row: its button opens the upload dialog (as the LOA upload, support/modules/qt/loa.ts)
  const row = page.locator('tbody tr').filter({ has: page.locator('select[id$="decisiontypeid_input"]') }).first();
  await row.locator('button').last().click();
  await pfIdle(page);
  const input = page.locator('.ui-dialog:not([aria-hidden="true"]) input[type=file]').first();
  if (await input.waitFor({ state: 'attached', timeout: 15_000 }).then(() => true, () => false)) {
    await input.setInputFiles(path.resolve(__dirname, '..', '..', 'fixtures', 'files', 'File_pdf_for_testing.pdf'));
    await page.locator('.ui-dialog:not([aria-hidden="true"]) table.files td.start button').first().click().catch(() => {});
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    await page.waitForTimeout(2000);
    await page.locator('.ui-dialog:not([aria-hidden="true"])').filter({ has: page.locator('input[type=file]') }).getByRole('button', { name: 'Close', exact: true }).click().catch(() => {});
    await pfIdle(page);
    console.log('attachment uploaded');
  } else console.log('no upload dialog opened');
  await page.evaluate((r) => document.querySelectorAll('textarea').forEach((t) => {
    const ta = t as HTMLTextAreaElement;
    if (ta.offsetWidth && !ta.disabled && !ta.readOnly && !ta.value && !ta.closest('.ui-dialog')) { ta.value = r; ta.dispatchEvent(new Event('change', { bubbles: true })); }
  }), `${process.env.QA_DECISION} (QA automation)`);
  const msgs = await pressAndConfirm(page, process.env.QA_PRESS, (m) => console.log(m));
  await pfIdle(page).catch(() => {});
  console.log(`${process.env.QA_PRESS}: ${[...msgs, ...(await pageMessages(page))].join(' | ')}`);
});
