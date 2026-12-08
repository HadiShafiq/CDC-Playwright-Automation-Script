// The Simple Quote an approved Purchase in Default creates by itself (SIT 2026-12-07: PD 60806 → SQ 60850 draft with
// sc_quote.pid_id, BPM task "Submit Simple Quote" for the requisitioner; PD → 60804 when that SQ is submitted, 60851).
// Opens QA_SQ's task as the requisitioner (KAT-057), fills General Information (category, live-date start at the next
// quarter hour, end date +QA_END_DAYS) and dumps the side tabs. STATE-CHANGING only with QA_SAVE=1 / QA_SUBMIT=1.
//   QA_TOOL=sq-pid QA_SQ=SQ260000000002402 TEST_ENV=SIT npx playwright test tests/tools/sq-pid.tool.spec.ts --project=tools
import fs from 'node:fs';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

const msgs = async (page: Page) => (await page.locator('.ui-messages, .ui-growl-message, .ui-message').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim()).filter(Boolean);

async function pickDate(page: Page, inputSel: string, d: Date) {
  // the read-only box does not open the picker; its calendar icon (trigger button right after it) does
  const trigger = page.locator(inputSel).locator('xpath=following-sibling::button[1] | following::button[contains(@class,"ui-datepicker-trigger")][1]').first();
  await ((await trigger.count()) ? trigger : page.locator(inputSel)).click();
  const dp = page.locator('#ui-datepicker-div');
  await dp.waitFor({ state: 'visible', timeout: 10_000 });
  for (let i = 0; i < 24; i++) {
    const day = dp.locator(`td[data-year="${d.getFullYear()}"][data-month="${d.getMonth()}"]:not(.ui-state-disabled) a`, { hasText: new RegExp(`^${d.getDate()}$`) });
    if (await day.count()) { await day.first().click(); await pfIdle(page); return; }
    await dp.locator('a.ui-datepicker-next').click();
  }
  throw new Error(`date ${d.toDateString()} not in the datepicker`);
}

test('sq-pid @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'sq-pid');
  test.setTimeout(15 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const acc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '.auth', 'katalon-variables.json'), 'utf8'))[process.env.QA_ACCOUNT ?? 'KAT-057'];
  await ssoLogin(page, env, String(acc.Username), String(acc.Password), (m) => console.log(m));
  const sq = process.env.QA_SQ!;
  await openTask(page, env.baseURL, sq, (m) => console.log(m), 8);
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  const ns = (await page.locator('[id$=":form:procTypeCategory_input"]').getAttribute('id'))!.replace('procTypeCategory_input', '');
  await pfSelect(page, `${ns}procTypeCategory`, process.env.QA_CATEGORY ?? 'Services');
  await pfIdle(page);
  // live date: start = next quarter hour (+15 min margin), end = start + QA_END_DAYS (default 2)
  const now = new Date(Date.now() + 15 * 60_000);
  const start = new Date(now);
  start.setMinutes(Math.ceil(now.getMinutes() / 15) * 15, 0, 0);
  const end = new Date(start.getTime() + Number(process.env.QA_END_DAYS ?? 2) * 86_400_000);
  const two = (n: number) => String(n).padStart(2, '0');
  const startIn = await page.locator(`[id="${ns}startDatesb:calDate_input"]`).inputValue();
  console.log(`start box: ${startIn}; wanted start ${start.toString().slice(0, 21)}, end ${end.toString().slice(0, 21)}`);
  if (startIn !== `${two(start.getDate())}/${two(start.getMonth() + 1)}/${start.getFullYear()}`) await pickDate(page, `[id="${ns}startDatesb:calDate_input"]`, start);
  await page.locator(`[id="${ns}startDatesb:calHour"]`).selectOption(two(start.getHours()));
  await pfIdle(page);
  await page.locator(`[id="${ns}startDatesb:calMin"]`).selectOption(two(start.getMinutes()));
  await pfIdle(page);
  const endIds = await page.evaluate(() => [...document.querySelectorAll('[id*="endDate"], [id*="EndDate"], [id*="endDatesb"]')].map((e) => e.id).filter((id) => /calDate_input$|calHour$|calMin$/.test(id)));
  console.log(`end ids: ${JSON.stringify(endIds)}`);
  const endDate = endIds.find((i) => i.endsWith('calDate_input')), endHour = endIds.find((i) => i.endsWith('calHour')), endMin = endIds.find((i) => i.endsWith('calMin'));
  if (endDate) await pickDate(page, `[id="${endDate}"]`, end);
  if (endHour) { await page.locator(`[id="${endHour}"]`).selectOption(two(end.getHours())); await pfIdle(page); }
  if (endMin) { await page.locator(`[id="${endMin}"]`).selectOption(two(end.getMinutes())); await pfIdle(page); }
  await page.locator('xpath=//*[normalize-space(text())="Remarks"]/following::textarea[1]').first().fill('QA automation: Simple Quote from Purchase in Default (PD coverage)').catch(() => {});
  await dumpScreen(page, `SQ ${sq} general`);
  for (const tab of (process.env.QA_TABS ?? 'Item List|Criteria and Supplier List').split('|')) {
    await page.locator('a, li, span', { hasText: new RegExp(`^\\s*${tab}\\s*$`) }).first().click();
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    if (tab === 'Item List') {
      // the contract item row (One-off, UOM and Service Period already filled): Quantity is the only empty mandatory box
      const ids = await page.evaluate(() => [...document.querySelectorAll('input[type=text], input:not([type])')].filter((i) => (i as HTMLElement).offsetParent && /qty|quantity/i.test(i.id)).map((i) => `${i.id}=${(i as HTMLInputElement).value}`));
      console.log(`quantity boxes: ${JSON.stringify(ids)}`);
      for (const q of ids.filter((x) => x.endsWith('='))) {
        const id = q.slice(0, -1);
        await page.locator(`[id="${id}"]`).fill(process.env.QA_QTY ?? '1');
        await page.locator(`[id="${id}"]`).press('Tab');
        await pfIdle(page);
      }
      // ERR-700119 "At least one specification required": row action (+, :addBtn) → menu "Specification" → text area
      if (!(await page.locator('textarea[id*=":questionTbl:"][id*=":specification"]').count())) {
        await page.locator('xpath=//div[contains(@id,":spg_header") and .//span[normalize-space(.)="Service List"]]/following-sibling::*[1]//button[contains(@id,":questionTbl:") and substring(@id, string-length(@id) - string-length(":addBtn") + 1) = ":addBtn"]').first().click();
        await page.locator('a.ui-menuitem-link:visible', { hasText: /^\s*Specification\s*$/ }).first().click();
        await pfIdle(page);
      }
      const spec = page.locator('textarea[id*=":questionTbl:"][id*=":specification"]').first();
      if (!(await spec.inputValue())) { await spec.fill('QA automation specification (PD coverage)'); await spec.press('Tab'); await pfIdle(page); }
    }
    await dumpScreen(page, `SQ ${sq} ${tab}`);
  }
  // supplier (ERR-760109 "At least one supplier is required"): Supplier List → Add (supplierlovBtn) → criteria = 2nd
  // option → name → Search → first row → Select (as KAT-021)
  const supplier = process.env.QA_SUPPLIER ?? 'Basic FL ROC (registration with SSM as ROC) 3';
  if (supplier !== 'none') {
    await page.locator('a', { hasText: /^\s*Supplier List\s*$/ }).first().click();
    await pfIdle(page);
    for (let k = 0; k < Number(process.env.QA_SUPPLIER_COUNT ?? 3); k++) {
      await page.locator('[id*="supplierlovBtn"]').first().click();
      await pfIdle(page);
      const dlg = page.locator('.ui-dialog[aria-hidden="false"]').last();
      const sel = dlg.locator('select').first();
      const opts = await sel.locator('option').allInnerTexts();
      console.log(`supplier search by: ${JSON.stringify(opts)}`);
      if (opts[1]) await pfSelect(page, (await sel.getAttribute('id'))!.replace(/_input$/, ''), opts[1].trim());
      await pfIdle(page);
      await dlg.locator('input[type=text]:not([id$="_focus"])').first().fill(supplier);
      await dlg.locator('button[id*="lovSearchBtn"]').first().click();
      await pfIdle(page);
      const first = dlg.locator('tbody[id*="lovTb"] tr').nth(k);
      console.log(`supplier rows: ${(await dlg.locator('tbody[id*="lovTb"]').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 300)}`);
      await first.locator('td').first().click();
      await dlg.locator('button[id*="slbtn"]').first().click();
      await pfIdle(page);
    }
    console.log(`suppliers now: ${(await page.locator('xpath=//a[normalize-space()="Supplier List"]/following::table[1]').first().innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 300)}`);
  }
  if (process.env.QA_SAVE === '1' || process.env.QA_SUBMIT === '1') {
    // STATE-CHANGING (our own PID's SQ only)
    const btn = process.env.QA_SUBMIT === '1' ? 'Submit' : 'Save';
    await page.getByRole('button', { name: btn, exact: true }).first().click();
    await pfIdle(page);
    for (let i = 0; i < 3; i++) {
      const yes = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*(Yes|Ya|OK|Sign W\/O GPKI)\s*$/ });
      if (!(await yes.count())) break;
      console.log(`confirm: ${(await page.locator('.ui-dialog[aria-hidden="false"]').last().innerText()).replace(/\s+/g, ' ').slice(0, 200)}`);
      await yes.last().click();
      await pfIdle(page);
    }
    await page.waitForLoadState('networkidle').catch(() => {});
    console.log(`after ${btn}: ${JSON.stringify(await msgs(page))}`);
    await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', `sq-pid-${btn}.png`), fullPage: true });
  } else console.log('READ-ONLY: nothing saved');
});
