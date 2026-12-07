import type { Page } from '@playwright/test';
import { sitQuery } from '../../core/sit-db';
import { openTab, pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../qt/pf';
import { openTask } from '../qt/tasklist';

/**
 * Procurement plan (doc PL: PP Procurement plan 30001-30005/30010/30011/30013, PE Expenditure plan 30006-30009/30012/30014).
 * Screen mapped read-only on SIT 2026-12-07 (Plan Officer 250101010036, /web/epapp/create-procurement-plan):
 * Plan Type (Expenditure | Procurement) → Plan Year → plan detail rows (Add: title, description, Procurement Type
 * Category, Procurement Method, Expected Invitation Date, Estimated Amount, Status) → Plan Approver picklist → Submit.
 * BPM tasks of a SIT plan (PP260000000000285): Create Plan / Submit Plan → Verify Plan → Review Plan, and Revise Plan.
 */
export type Log = (m: string) => void;

const idOf = (page: Page, suffix: string) =>
  page.evaluate((s) => (document.querySelector(`[id$="${s}_input"]`) as HTMLElement | null)?.id.replace(/_input$/, '') ?? '', suffix);

/** Every visible picklist (Plan Verifier on a Procurement plan, Plan Approver …): pick the user of the given logins it offers. */
async function pickApprovers(page: Page, logins: string[], log: Log) {
  const lists = page.locator('.ui-picklist:visible');
  const n = await lists.count();
  if (!n) throw new Error('Create Plan: no approver picklist');
  for (let k = 0; k < n; k++) await pickOne(page, lists.nth(k), logins, log);
}

async function pickOne(page: Page, pl: ReturnType<Page['locator']>, logins: string[], log: Log) {
  const values = await pl.locator('.ui-picklist-source li').evaluateAll((els) => els.map((e) => `${e.getAttribute('data-item-value') ?? ''}|${(e as HTMLElement).innerText.trim()}`));
  let idx = -1; let login = '';
  for (const l of logins) {
    const ids = sitQuery(`select u.user_id, o.user_org_id from ngep_sit.pm_user u join ngep_sit.pm_user_org o on o.user_id = u.user_id where u.login_id = '${l.replace(/\D/g, '')}'`)[0] ?? [];
    idx = values.findIndex((v) => ids.some((id) => id && v.split('|')[0] === String(id).trim()));
    if (idx >= 0) { login = l; break; }
  }
  if (idx < 0) throw new Error(`None of ${logins.join(', ')} is in the picklist: ${values.join(' ; ')}`);
  const item = pl.locator('.ui-picklist-source li').nth(idx);
  const name = (await item.innerText()).trim();
  // the item moves with a fade animation after ▶ (as in qt selectApprover): wait, then check; double-click as fallback
  const target = pl.locator('.ui-picklist-target li', { hasText: name });
  // old PrimeFaces picklist (table.ui-picklist, buttons in the middle cell, hidden selects <id>_source / <id>_target that
  // the server reads; SIT 2026-12-07)
  await item.click();
  await page.waitForTimeout(500);
  await pl.locator('button.ui-picklist-button-add').first().click();
  for (let i = 0; i < 10 && !(await target.count()); i++) await page.waitForTimeout(500);
  if (!(await target.count())) {
    // the click only hovers the item here: move the item and its option to Selected as the widget would
    const value = await item.getAttribute('data-item-value');
    await pl.evaluate((root, v) => {
      const li = root.querySelector(`.ui-picklist-source li[data-item-value="${v}"]`)!;
      root.querySelector('.ui-picklist-target')!.appendChild(li);
      const src = root.querySelector('select[id$="_source"]') as HTMLSelectElement;
      const tgt = root.querySelector('select[id$="_target"]') as HTMLSelectElement;
      const opt = [...src.options].find((o) => o.value === v)!;
      tgt.appendChild(opt);
      opt.selected = true;
      [...tgt.options].forEach((o) => { o.selected = true; });
    }, value);
    log(`picklist: ${name} moved to Selected through its hidden select (value ${value})`);
  }
  await pfIdle(page);
  if (!(await target.count())) {
    const cls = await item.getAttribute('class').catch(() => '?');
    throw new Error(`Plan Approver "${name}" did not move to Selected (item class "${cls}")`);
  }
  log(`plan approver: ${name} (${login})`);
}

/** Plan Officer: create a plan with one detail row and submit it (→ 30002 Pending Verification for PP). Returns the plan no. */
export async function createPlan(page: Page, baseURL: string, log: Log, o: { type: 'Procurement' | 'Expenditure'; approvers: string[]; title: string; amount?: string }) {
  await page.goto(`${baseURL}/web/epapp/create-procurement-plan`);
  await pfIdle(page);
  await pfSelect(page, await idOf(page, ':somPlanType'), o.type);
  await pfIdle(page);
  const years = await page.evaluate(() => [...(document.querySelector('[id$=":somPlanYear_input"]') as HTMLSelectElement).options].map((x) => x.text.trim()).filter((t) => /^\d{4}$/.test(t)));
  if (!years.length) throw new Error('Create Plan: no plan year offered');
  await pfSelect(page, await idOf(page, ':somPlanYear'), years[0]);
  await pfIdle(page);
  log(`plan ${o.type} ${years[0]}`);
  if (o.type === 'Procurement') {
    await page.getByRole('button', { name: 'Add', exact: true }).first().click();
    await pfIdle(page);
    const row = '[id$=":dtProcurementPlan:0:';
    await page.locator(`${row}itaPpTitle"]`).fill(o.title);
    await page.locator(`${row}itaPpDesc"]`).fill(`${o.title} (QA automation)`);
    await pfSelect(page, await idOf(page, ':dtProcurementPlan:0:somCategory'), 'Goods');
    await pfIdle(page);
    const methods = await page.evaluate(() => [...(document.querySelector('[id$=":dtProcurementPlan:0:somProcurementMethod_input"]') as HTMLSelectElement).options].map((x) => x.text.trim()).filter((t) => t && !/Select One/i.test(t)));
    log(`procurement methods offered for Goods: ${methods.join(' | ')}`);
    const method = methods.find((m) => /quotation|sebut harga/i.test(m)) ?? methods[0];
    if (!method) throw new Error('Create Plan: no Procurement Method for Goods');
    await pfSelect(page, await idOf(page, ':dtProcurementPlan:0:somProcurementMethod'), method);
    await pfIdle(page);
    const amt = page.locator(`${row}itEstAmt"]`);
    await amt.click();
    await amt.pressSequentially(o.amount ?? '100000');
    await amt.press('Tab');
    await pfIdle(page);
    log(`row: "${o.title}", Goods, ${method}, invitation ${await page.locator(`${row}effDateId_input"]`).inputValue()}, RM ${await amt.inputValue()}`);
  } else {
    // Expenditure: one Belanja Mengurus (Vot B) row. Account Code through the "Listing - GL Account" dialog: Account Type
    // Belanja → Class 02 (emoluments 01 are not for this plan) → first Sub Class → first Series → Search → first result →
    // Select. Then Total Approved Budget and Budget to spend through eP (SIT 2026-12-07).
    await page.getByRole('button', { name: 'Add', exact: true }).first().click();
    await pfIdle(page);
    const row = '[id$=":dtExpenditurePlanB:0:';
    await page.locator(`${row}itSelectedGlAccount"]`).locator('xpath=following::*[self::a or self::button or self::img][1]').click();
    await pfIdle(page);
    await pfSelect(page, await idOf(page, ':glAccountCcId:somAccType'), 'Belanja');
    await pfIdle(page);
    for (const [suffix, want] of [[':glAccountCcId:somAccClass', '02'], [':glAccountCcId:somGoCode', ''], [':glAccountCcId:somGoSoCode', '']] as const) {
      const opts = await page.evaluate((s) => [...(document.querySelector(`[id$="${s}_input"]`) as HTMLSelectElement).options].map((x) => x.text.trim()).filter((t) => t && !/Select One/i.test(t)), suffix);
      const pick = want ? (opts.find((x) => x.startsWith(want)) ?? opts[0]) : opts[0];
      if (!pick) throw new Error(`GL account: no option for ${suffix}`);
      await pfSelect(page, await idOf(page, suffix), pick);
      await pfIdle(page);
    }
    const dlg = page.locator('.ui-dialog:visible').filter({ hasText: 'Listing - GL Account' }).last();
    await dlg.getByRole('button', { name: 'Search', exact: true }).click();
    await pfIdle(page);
    // the Result row (an account code such as B0221000), not a row of the search form table
    const first = dlg.locator('tr[data-ri], tr').filter({ hasText: /^\s*[A-Z]\d{7}/ }).first();
    await first.waitFor({ timeout: 20_000 });
    const account = (await first.innerText()).replace(/\s+/g, ' ').trim();
    await first.locator('td').first().click();
    await pfIdle(page);
    await dlg.getByRole('button', { name: 'Select', exact: true }).click();
    await pfIdle(page);
    const typeAmt = async (suffix: string, v: string) => {
      const box = page.locator(`${row}${suffix}"]`);
      await box.click();
      await box.pressSequentially(v);
      await box.press('Tab');
      await pfIdle(page);
    };
    await typeAmt('itBudgetAmt', o.amount ?? '100000');
    await typeAmt('itPlanAmt', o.amount ?? '100000');
    log(`Vot B row: account ${account} → "${await page.locator(`${row}itSelectedGlAccount"]`).inputValue()}", budget ${await page.locator(`${row}itBudgetAmt"]`).inputValue()}, through eP ${await page.locator(`${row}itPlanAmt"]`).inputValue()}`);
  }
  await pickApprovers(page, o.approvers, log);
  await page.getByRole('button', { name: 'Save', exact: true }).first().click();
  await pfIdle(page);
  const saved = await pageMessages(page);
  log(`save: ${saved.join(' | ') || 'no message'}`);
  const planNo = (saved.join(' ').match(/P[PE]\d{15}/) ?? (await page.locator('body').innerText()).match(/P[PE]\d{15}/))?.[0];
  if (!planNo) throw new Error(`Create Plan: no plan number after Save (${saved.join(' | ') || 'no message'})`);
  // Save leaves an acknowledgement page (no Submit): the plan is at 30001 Pending Submission with the BPM task
  // "Submit Plan" for the Plan Officer (SIT PP260000000000305, 2026-12-07) → planTask(..., 'Submit')
  return planNo;
}

/**
 * A plan task from the Task List (Submit Plan / Verify Plan / Review Plan / Revise Plan): open it, fill an empty
 * remark, press the button (Submit, Verify, Approve, Reject, Revise …) and confirm. Logs the buttons offered.
 */
export async function planTask(page: Page, baseURL: string, log: Log, planNo: string, button: string, tab?: string, status?: RegExp) {
  // status: pick the task-list row by its status when the user holds several tasks of the document
  await openTask(page, baseURL, planNo, log, 8, status);
  await pfIdle(page);
  // the remark box can sit on a side tab (e.g. QT "Specification Endorsement Status": ERR-100022 without it)
  if (tab) { await openTab(page, tab); await pfIdle(page); }
  const buttons = await page.evaluate(() => [...new Set([...document.querySelectorAll('button')].filter((b) => (b as HTMLElement).offsetParent).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean))]);
  log(`${planNo} task buttons: ${buttons.join(' | ')}`);
  await page.evaluate((r) => document.querySelectorAll('textarea').forEach((t) => {
    const ta = t as HTMLTextAreaElement;
    if (ta.offsetWidth && !ta.disabled && !ta.readOnly && !ta.value && !ta.closest('.ui-dialog')) { ta.value = r; ta.dispatchEvent(new Event('change', { bubbles: true })); }
  }), `${button} (QA automation)`);
  const msgs = await pressAndConfirm(page, button, log);
  log(`${button}: ${msgs.join(' | ') || 'no message'}`);
  if (!msgs.some((m) => /success|submitted|verified|approved|rejected|revis|endors|sign|cancel|agree|accept|respon/i.test(m))) throw new Error(`Plan ${button} (${planNo}) not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return msgs;
}
