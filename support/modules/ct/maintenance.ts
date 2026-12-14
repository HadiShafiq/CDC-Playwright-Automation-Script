import type { Page } from '@playwright/test';
import { currentStatus } from '../../core/doc-status';
import { sitQuery } from '../../core/sit-db';
import { clickButton, pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../qt/pf';
import type { StageCtx } from '../qt/stages';
import { openTask } from '../qt/tasklist';
import { DECISION_PDF, dialogUpload, openContractOption, pickToday, sideMenu } from './amendment';

/*
 * Contract maintenance workflows on a contract version (CT_CONTRACT_VER): FS suspension, FT termination.
 * FS path read 2026-11-29 from CT260000000002190 (another team, read only): Create FS → 53050 → Review FS: Approve →
 * 53200 | Revise → 53100 → Revise FS → 53150 → Review FS | Reject → 53250. Screen probed on our CT260000000002308:
 * Contract Maintenance → Option → Suspend Contract: item rows and agency rows with Active/Inactive, approver picklist
 * (Shamsul Azri preselected), remarks; Save / Submit.
 */

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

/** Current status of a contract's workflow type (FS, FT, …) from its newest version row; undefined when none. */
export function ctWfStatus(ct: string, wf: string): number | undefined {
  return currentStatus(`CT:${wf}`, ct)?.statusId;
}

async function waitLeave(page: Page, ct: string, wf: string, from: number | undefined): Promise<number | undefined> {
  let st = ctWfStatus(ct, wf);
  for (let i = 0; i < 24 && st === from; i++) {
    await page.waitForTimeout(5000);
    st = ctWfStatus(ct, wf);
  }
  return st;
}

/** Fill the first empty remarks box of the form (outside dialogs). */
async function remark(page: Page, text: string) {
  // the usual remarks box ends in textAreaId; some screens (Notification Setting review, SIT 2026-11-29: "Remarks is
  // mandatory" ERR-100022) use another id → the first empty, enabled, visible textarea outside dialogs
  let box = page.locator('textarea[id$="textAreaId"]:visible').first();
  if (!(await box.count()))
    box = page.locator('textarea:visible:enabled:not([readonly])').filter({ hasNot: page.locator('xpath=ancestor::*[contains(@class,"ui-dialog")]') }).last();
  if ((await box.count()) && !(await box.inputValue()).trim()) {
    await box.fill(text);
    await box.blur();
  }
}

/**
 * CT-201 (Create FS, Contract Administrator): Suspend Contract → the LAST row still Active (items first, then agencies)
 * set to Inactive → remarks → Submit → 53050. Each new suspension of the same contract takes the next active row.
 */
export async function suspendContract(ctx: StageCtx, ct: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'FS');
  if (before && [53000, 53050, 53100, 53150].includes(before)) throw new Error(`${ct} already has a suspension in progress (FS ${before})`);
  await openContractOption(page, ct, 'Suspend Contract', log);
  await page.getByText(/^item details$/i).first().waitFor({ timeout: 60_000 });
  // status menus of the item and agency rows ("Inactive / Active"): pick the last one still Active
  const row = await page.evaluate(() => {
    const menus = [...document.querySelectorAll('select')].filter((s) => {
      const opts = [...(s as HTMLSelectElement).options].map((o) => o.text.trim());
      return opts.length === 2 && opts.includes('Active') && opts.includes('Inactive') && (s.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent;
    }) as HTMLSelectElement[];
    const active = menus.filter((s) => s.selectedOptions[0]?.text.trim() === 'Active');
    const s = active.at(-1);
    return s ? { id: s.id.replace(/_input$/, ''), label: (s.closest('tr') as HTMLElement | null)?.innerText.replace(/\s+/g, ' ').trim().slice(0, 90) ?? '', left: active.length } : null;
  });
  if (!row) throw new Error(`${ct}: no Active item or agency row left to suspend`);
  await pfSelect(page, row.id, 'Inactive');
  await pfIdle(page);
  log(`suspend row: ${row.label} (${row.left} active before)`);
  await remark(page, 'Contract suspension (QA automation)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`suspension submit: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, 'FS', before);
  if (st !== 53050) throw new Error(`suspension submit: FS ${st ?? 'none'} (expected 53050): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} FS ${st}`].map(clean) };
}

/**
 * A reviewer task on a contract workflow (Review FS / Revise FS …): open the contract's task from My Task, remarks,
 * press `button` (Approve / Revise / Reject / Submit) and answer its dialogs; the status must leave `from`.
 */
export async function ctTaskAction(ctx: StageCtx, ct: string, wf: string, button: string, from: number, menu?: string, taskDoc?: string, taskStatus?: RegExp): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, wf);
  if (before !== from) throw new Error(`${ct} ${wf} is at ${before ?? 'none'}, not ${from}: nothing to ${button}`);
  // factoring tasks (Ack RF, Endorse RF) are keyed on the LA number, not the contract (SIT 2026-11-29)
  await openTask(page, ctx.baseURL, taskDoc ?? ct, log, 8, taskStatus);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
  // the remarks box of some reviews lives on one menu only (Notification Setting: "Notification Settings", SIT 2026-11-29)
  // (the FU review screen has no Approver Settings menu: remarks sit on Fulfilment Details, SIT 2026-12-02)
  const tab = page.locator('li.ui-tabmenuitem:visible a', { hasText: menu ?? /^$/ }).first();
  if (menu && (await tab.count())) {
    await tab.click();
    await pfIdle(page);
  }
  await remark(page, `${button} (QA automation)`);
  const msgs = await pressAndConfirm(page, button, log);
  log(`${wf} ${button}: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, wf, from);
  if (st === from) throw new Error(`${wf} ${button}: still ${from} (${msgs.join(' | ') || 'no message'}; ${(await pageMessages(page)).join(' | ')})`);
  return { messages: [...msgs, `${ct} ${wf} ${st}`].map(clean) };
}

/**
 * CT-211 (Create FT, Contract Administrator): Termination → Termination Decision (Mutual Terminate), Decision Date
 * (today), one contract clause row (Add → clause, description), remarks → Submit → 52050. When the submit leaves a
 * draft (52000, BPM "Submit FT" as on CT250000000000410), the task is opened and submitted. Screen probed 2026-11-29 on
 * CT260000000002293.
 */
export async function terminateContract(ctx: StageCtx, ct: string, decision = 'Mutual Terminate'): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'FT');
  if (before && [52050, 52100, 52150, 52200, 52250].includes(before)) throw new Error(`${ct} already has a termination at FT ${before}`);
  const msgs: string[] = [];
  if (before !== 52000) {
    await openContractOption(page, ct, 'Termination', log);
    await page.getByText(/^termination details$/i).first().waitFor({ timeout: 60_000 });
    const menu = await page.evaluate(() => (document.querySelector('select[id$="menuSelectionId_input"]') as HTMLSelectElement | null)?.id.replace(/_input$/, '') ?? '');
    if (!menu) throw new Error('Termination Decision menu not found');
    await pfSelect(page, menu, decision);
    await pfIdle(page);
    // ERR-100061 "File Reference No. is mandatory" (SIT 2026-11-29): the box renders once the decision is chosen
    const fileRef = page.locator('xpath=//label[contains(normalize-space(),"File Reference No")]/following::input[@type="text"][not(@readonly) and not(@disabled)][1]').filter({ visible: true }).first();
    if ((await fileRef.count()) && !(await fileRef.inputValue()).trim()) {
      await fileRef.fill(`QA/FT/${ct.slice(-6)}`);
      await fileRef.blur();
      await pfIdle(page);
    }
    const date = await page.evaluate(() =>
      [...document.querySelectorAll('input[type=text]')].find((e) => (e as HTMLElement).offsetParent && !(e as HTMLInputElement).value && (e.nextElementSibling as HTMLElement | null)?.classList.contains('ui-datepicker-trigger'))?.id ?? '',
    );
    if (date) await pickToday(page, `[id="${date}"]`);
    // clause row: Add → two text boxes (clause, description)
    const clauseBox = () => page.locator('xpath=//*[contains(normalize-space(),"Contract clause and non-compliance")]/following::tbody[1]//textarea | //*[contains(normalize-space(),"Contract clause and non-compliance")]/following::tbody[1]//input[@type="text"]').filter({ visible: true });
    if (!(await clauseBox().count())) {
      await page.locator('xpath=//*[contains(normalize-space(),"Contract clause and non-compliance")]/following::button[.//span[normalize-space()="Add"]][1]').click();
      await pfIdle(page);
    }
    const values = ['Klausa 1: penamatan secara persetujuan bersama (QA automation)', 'Kontrak ditamatkan secara persetujuan bersama (QA automation)'];
    for (let i = 0; i < Math.min(2, await clauseBox().count()); i++) {
      const f = clauseBox().nth(i);
      if (!(await f.inputValue()).trim()) {
        await f.fill(values[i]);
        await f.blur();
        await pfIdle(page);
      }
    }
    log(`termination: ${decision}, decision date ${date ? 'today' : '(no picker found)'}, clause rows ${await clauseBox().count()}`);
    // ERR-100022 "Copy Of Mutual Termination Agreement is mandatory", then "Upload notice is mandatory" (SIT 2026-11-29):
    // every upload icon of the termination details (each opens its own dialog → Upload), once each
    const uploads = () => page.locator('button:has(span.ui-icon-upload)').filter({ visible: true }).filter({ hasNot: page.locator('xpath=ancestor::*[contains(@class,"ui-dialog")]') });
    const n = await uploads().count();
    for (let i = 0; i < n; i++) await dialogUpload(page, '', DECISION_PDF, log, uploads().nth(i));
    log(`termination uploads: ${n}`);
    // "Mutual Termination Notice" (ERR-100022 "Upload notice is mandatory"): its button shows only after the clause rows
    // are filled and has another icon (SIT 2026-11-29)
    const notice = page.locator('xpath=//label[contains(normalize-space(),"Termination Notice") or contains(normalize-space(),"Notice of Default")]/following::button[1]').filter({ visible: true });
    if (await notice.count()) await dialogUpload(page, '', DECISION_PDF, log, notice.first());
    else log('no termination notice upload button on the form');
    await remark(page, 'Contract termination (QA automation)');
    msgs.push(...(await pressAndConfirm(page, 'Submit', log)));
    log(`termination submit: ${msgs.join(' | ') || 'no message'}`);
  }
  let st = await waitLeave(page, ct, 'FT', before);
  if (st === 52000) {
    // a draft: submit it from the task ("Submit FT")
    await openTask(page, ctx.baseURL, ct, log);
    await page.getByRole('button', { name: 'Submit', exact: true }).first().waitFor({ timeout: 60_000 });
    msgs.push(...(await pressAndConfirm(page, 'Submit', log)));
    st = await waitLeave(page, ct, 'FT', 52000);
  }
  if (st !== 52050) throw new Error(`termination submit: FT ${st ?? 'none'} (expected 52050): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} FT ${st}`].map(clean) };
}

/**
 * CT-213 (Print And Update FT, Contract Administrator): Notice Submission And Received Record → receiver name and IC,
 * delivery date and received date (today; the notice date is filled) → Submit → 52250 Contract Termination Completed.
 * Screen probed 2026-11-29 on CT260000000002293.
 */
export async function recordTerminationNotice(ctx: StageCtx, ct: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  if (ctWfStatus(ct, 'FT') !== 52200) throw new Error(`${ct} FT is at ${ctWfStatus(ct, 'FT') ?? 'none'}, not 52200 Pending Termination Letter Printing`);
  await openTask(page, ctx.baseURL, ct, log);
  await page.locator('input[id$="receiverName"]').first().waitFor({ timeout: 60_000 });
  for (const [end, v] of [['receiverName', 'Penerima Notis QA'], ['icNo', '900101017777']] as const) {
    const f = page.locator(`input[id$="${end}"]`).first();
    if (!(await f.inputValue()).trim()) {
      await f.fill(v);
      await f.blur();
      await pfIdle(page);
    }
  }
  // every empty date box with a picker (delivery date, received date)
  for (let i = 0; i < 4; i++) {
    const id = await page.evaluate(() =>
      [...document.querySelectorAll('input[type=text]')].find((e) => (e as HTMLElement).offsetParent && !(e as HTMLInputElement).value && !(e as HTMLInputElement).disabled && (e.nextElementSibling as HTMLElement | null)?.classList.contains('ui-datepicker-trigger'))?.id ?? '',
    );
    if (!id) break;
    await pickToday(page, `[id="${id}"]`);
  }
  await remark(page, 'Termination notice delivered and received (QA automation)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`notice submit: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, 'FT', 52200);
  if (st !== 52250) throw new Error(`notice submit: FT ${st ?? 'none'} (expected 52250): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} FT ${st}`].map(clean) };
}

/**
 * CT-221 (Amendment Without Supplement = FW amendment without supplemental, Contract Administrator): Delivery / Service Period
 * + 1 day (a harmless change; each update adds one) → remarks → Submit → 54550 (a draft 54500 is submitted from its task).
 * Approver preselected (Shamsul Azri). Screen probed 2026-11-29 on CT260000000002301.
 */
export async function updateFulfilmentDetails(ctx: StageCtx, ct: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'FW');
  if (before && [54550, 54600, 54650].includes(before)) throw new Error(`${ct} already has a fulfilment details update in progress (FW ${before})`);
  const msgs: string[] = [];
  if (before !== 54500) {
    await openContractOption(page, ct, 'Amendment Without Supplement', log);
    const period = page.locator('input[id$="dperiod"]').first();
    await period.waitFor({ timeout: 60_000 });
    const days = Number((await period.inputValue()).replace(/\D/g, '')) || 60;
    await period.fill(String(days + 1));
    await period.blur();
    await pfIdle(page);
    log(`delivery / service period ${days} → ${days + 1} days`);
    await remark(page, 'Fulfilment details update: delivery period + 1 day (QA automation)');
    msgs.push(...(await pressAndConfirm(page, 'Submit', log)));
    log(`FW submit: ${msgs.join(' | ') || 'no message'}`);
  }
  let st = await waitLeave(page, ct, 'FW', before);
  if (st === 54500) {
    await openTask(page, ctx.baseURL, ct, log);
    await page.getByRole('button', { name: 'Submit', exact: true }).first().waitFor({ timeout: 60_000 });
    msgs.push(...(await pressAndConfirm(page, 'Submit', log)));
    st = await waitLeave(page, ct, 'FW', 54500);
  }
  if (st !== 54550) throw new Error(`FW submit: ${st ?? 'none'} (expected 54550): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} FW ${st}`].map(clean) };
}

/**
 * CT-231 (Notification Setting = NT, Contract Administrator): Notification Settings menu → "Contract Notification" days
 * + 1 (a harmless change; each update adds one) → remarks → Submit → 54860. Approver preselected (Shamsul Azri). Screen
 * probed 2026-11-29 on CT260000000002301 (six day fields, default 30/30/30/30/7/30).
 */
export async function updateNotificationSetting(ctx: StageCtx, ct: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'NT');
  if (before && [54860, 54870, 54880].includes(before)) throw new Error(`${ct} already has a notification setting change in progress (NT ${before})`);
  const msgs: string[] = [];
  if (before !== 54850) {
    await openContractOption(page, ct, 'Notification Setting', log);
    await page.locator('li.ui-tabmenuitem:visible a', { hasText: /^\s*Notification Settings\s*$/ }).first().click();
    await pfIdle(page);
    const days = page.locator('xpath=//*[contains(normalize-space(),"Days before contract expiry date")]/preceding::input[@type="text"][1]').filter({ visible: true }).first();
    await days.waitFor({ timeout: 30_000 });
    const n = Number((await days.inputValue()).replace(/\D/g, '')) || 30;
    await days.fill(String(n + 1));
    await days.blur();
    await pfIdle(page);
    log(`contract notification ${n} → ${n + 1} days`);
    const box = page.locator('textarea:visible:enabled').last();
    if ((await box.count()) && !(await box.inputValue()).trim()) await box.fill('Notification setting: contract notification + 1 day (QA automation)');
    msgs.push(...(await pressAndConfirm(page, 'Submit', log)));
    log(`NT submit: ${msgs.join(' | ') || 'no message'}`);
  }
  let st = await waitLeave(page, ct, 'NT', before);
  if (st === 54850) {
    await openTask(page, ctx.baseURL, ct, log);
    await page.getByRole('button', { name: 'Submit', exact: true }).first().waitFor({ timeout: 60_000 });
    msgs.push(...(await pressAndConfirm(page, 'Submit', log)));
    st = await waitLeave(page, ct, 'NT', 54850);
  }
  if (st !== 54860) throw new Error(`NT submit: ${st ?? 'none'} (expected 54860): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} NT ${st}`].map(clean) };
}

/**
 * CT-241 (RA, Contract Administrator): Request Designation of Contract Administrator → Contract Administrator menu = the
 * first officer that is not the current administrator (Harun Din for the KAT-040 account) → remarks → Submit → 59150.
 * Path read 2026-11-29 from CT260000000002190 (RA 59150 → 59300, XA 59160 → 59311); screen probed on CT260000000002301.
 */
export async function requestContractAdmin(ctx: StageCtx, ct: string, current = 'Harun Din', action: 'Submit' | 'Save' = 'Submit', expect?: number): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'RA');
  if (before && [59100, 59150].includes(before)) throw new Error(`${ct} already has a designation request in progress (RA ${before})`);
  await openContractOption(page, ct, 'Request Designation of Contract Administrator', log);
  const menu = page.locator('select[id$="contAdminId_input"]');
  await menu.waitFor({ state: 'attached', timeout: 60_000 });
  const pick = await page.evaluate((cur) => {
    const s = document.querySelector('select[id$="contAdminId_input"]') as HTMLSelectElement;
    const o = [...s.options].find((x) => x.value && !/Select One/i.test(x.text) && x.text.trim() !== cur);
    return { id: s.id.replace(/_input$/, ''), name: o?.text.trim() ?? '' };
  }, current);
  if (!pick.name) throw new Error('no officer to designate in the Contract Administrator menu');
  await pfSelect(page, pick.id, pick.name);
  await pfIdle(page);
  log(`designate contract administrator: ${pick.name}`);
  await remark(page, `Designate ${pick.name} as contract administrator (QA automation)`);
  // action Save: the draft 59100 (UI backlog 2026-12-14, ct/drafts.ts)
  const msgs = await pressAndConfirm(page, action, log);
  log(`RA ${action}: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, 'RA', before);
  // the contract owner's own request skips the approval: 59301 completed (UI backlog 2026-12-14)
  const want = expect ?? (action === 'Save' ? 59100 : 59150);
  if (st !== want) throw new Error(`RA ${action}: ${st ?? 'none'} (expected ${want}): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} RA ${st} (${pick.name})`].map(clean) };
}

/**
 * CT-243 (XA, the DESIGNATED contract administrator): after an approved designation only the designated officer gets
 * "Remove Designation of Contract Administrator" (the original account sees View only, SIT 2026-11-29) → remarks →
 * Submit → 59160. Probed with 870926145529 (Adi Firdaus) on CT260000000002301.
 */
export async function removeContractAdmin(ctx: StageCtx, ct: string, expect = 59160): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'XA');
  if (before && [59110, 59160].includes(before)) throw new Error(`${ct} already has a removal in progress (XA ${before})`);
  await openContractOption(page, ct, 'Remove Designation of Contract Administrator', log);
  await page.locator('select[id$="contAdminId_input"]').waitFor({ state: 'attached', timeout: 60_000 });
  await remark(page, 'Remove the designation of the contract administrator (QA automation)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`XA submit: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, 'XA', before);
  if (st !== expect) throw new Error(`XA submit: ${st ?? 'none'} (expected ${expect}): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} XA ${st}`].map(clean) };
}

/** Pick the first open day `months` months after the current one in the date picker of `input`. */
async function pickMonthsAhead(page: Page, input: string, months: number) {
  const box = page.locator(input).first();
  await box.locator('xpath=following-sibling::button[contains(@class,"ui-datepicker-trigger")]').click();
  const picker = page.locator('#ui-datepicker-div');
  await picker.waitFor({ state: 'visible' });
  for (let i = 0; i < months; i++) {
    await picker.locator('a.ui-datepicker-next').click();
    await page.waitForTimeout(200);
  }
  await picker.locator('td:not(.ui-datepicker-other-month):not(.ui-datepicker-unselectable):not(.ui-state-disabled) a').first().click();
  await pfIdle(page);
}

/**
 * CT-251 (Create RF, supplier of the contract): Contract Maintenance → Option → Request Factoring → Factoring Company
 * (AmBank (M) Berhad, the company most used on SIT), bank account, Reference No. for Factoring Notification Letter,
 * effective date (today) and end date (one month on), Copy Of Factoring Agreement (attach dialog), "I here by Agree" →
 * remarks → Submit → 55050. Path read 2026-11-29 from CT260000000002326 (Create RF supplier → Ack RF contract
 * administrator, task keyed on the LA number → Endorse RF 580401035583 → 55150). Screen probed on CT260000000002315.
 */
export async function requestFactoring(ctx: StageCtx, ct: string, company = /^AmBank \(M\) Berhad/i): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'RF');
  if (before && [55000, 55050, 55100].includes(before)) throw new Error(`${ct} already has a factoring request in progress (RF ${before})`);
  await openContractOption(page, ct, 'Request Factoring', log);
  await page.locator('select[id$="factoringId_input"]').waitFor({ state: 'attached', timeout: 60_000 });
  const fc = await page.evaluate((re) => {
    const s = document.querySelector('select[id$="factoringId_input"]') as HTMLSelectElement;
    const o = [...s.options].find((x) => new RegExp(re, 'i').test(x.text.trim()));
    return { id: s.id.replace(/_input$/, ''), name: o?.text.trim() ?? '' };
  }, company.source);
  if (!fc.name) throw new Error(`factoring company ${company} not offered`);
  await pfSelect(page, fc.id, fc.name);
  await pfIdle(page);
  const bank = await page.evaluate(() => {
    const s = document.querySelector('select[id$="bankName_input"]') as HTMLSelectElement | null;
    if (!s) return null;
    const o = [...s.options].find((x) => x.value && !/Select One/i.test(x.text));
    return { id: s.id.replace(/_input$/, ''), name: o?.text.trim() ?? '', cur: s.selectedOptions[0]?.text.trim() ?? '' };
  });
  if (bank?.name && (!bank.cur || /Select One/i.test(bank.cur))) {
    await pfSelect(page, bank.id, bank.name);
    await pfIdle(page);
  }
  log(`factoring company: ${fc.name}; bank account: ${bank?.name || bank?.cur || '-'}`);
  const ref = page.locator('input[id$="authRefNo"]').first();
  if (!(await ref.inputValue()).trim()) await ref.fill(`QA/RF/${ct.slice(-6)}/${Date.now() % 100000}`);
  // effective date today, end date one month on (empty pickers in order: effective, end)
  const dates = await page.evaluate(() =>
    [...document.querySelectorAll('input[type=text]')].filter((e) => (e as HTMLElement).offsetParent && !(e as HTMLInputElement).value && (e.nextElementSibling as HTMLElement | null)?.classList.contains('ui-datepicker-trigger')).map((e) => e.id),
  );
  if (dates[0]) await pickToday(page, `[id="${dates[0]}"]`);
  if (dates[1]) await pickMonthsAhead(page, `[id="${dates[1]}"]`, 1);
  log(`factoring dates filled: ${dates.length}`);
  const attach = page.locator('xpath=//*[contains(normalize-space(text()),"Copy Of Factoring Agreement")]/following::button[1]').filter({ visible: true });
  await dialogUpload(page, '', DECISION_PDF, log, attach.first());
  const agree = page.locator('.ui-chkbox:visible').filter({ hasNot: page.locator('input:disabled') }).last();
  if (!(await agree.locator('input').isChecked())) {
    await agree.locator('.ui-chkbox-box').click();
    await pfIdle(page);
  }
  await remark(page, 'Factoring request (QA automation)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`RF submit: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, 'RF', before);
  if (st !== 55050) throw new Error(`RF submit: ${st ?? 'none'} (expected 55050): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} RF ${st}`].map(clean) };
}

/** The LA (letter of acceptance) number of a contract: factoring tasks are keyed on it. */
export function laOfContract(ct: string): string {
  return sitQuery(`select l.loa_no from ngep_sit.ct_contract c join ngep_sit.sc_loa l on l.loa_id = c.loa_id where c.contract_no = '${ct.replace(/'/g, '')}'`)[0]?.[0] ?? '';
}

/** Move `approver` into Selected Approver of the visible picklist (click item → Add; double-click as fallback). */
async function chooseApprover(page: Page, approver: string, log: (m: string) => void) {
  const selected = page.locator('ul.ui-picklist-target li.ui-picklist-item');
  if (await selected.filter({ hasText: approver }).count()) return;
  const item = page.locator(`xpath=//ul[contains(@class,"ui-picklist-source")]/li[contains(@class,"ui-picklist-item") and normalize-space()="${approver}"]`).filter({ visible: true }).first();
  // diagnosis (2026-11-29, ERR-750010 with the approver shown as selected): count the server requests of the transfer
  let requests = 0;
  const count = () => requests++;
  page.on('request', count);
  // double-click is PrimeFaces' own transfer gesture (item click + Add looked the same but the server kept an empty list)
  await item.dblclick();
  await pfIdle(page);
  if (!(await selected.filter({ hasText: approver }).first().waitFor({ timeout: 5_000 }).then(() => true).catch(() => false))) {
    await item.click();
    await page.locator('button.ui-picklist-button-add[title="Add"]').filter({ visible: true }).first().click();
    await pfIdle(page);
  }
  await page.waitForTimeout(1000);
  page.off('request', count);
  log(`selected approver: ${(await selected.allInnerTexts()).join(', ')} (server requests during the transfer: ${requests})`);
}

/**
 * CT-252 / CT-256 (Ack RF, Contract Administrator; task keyed on the LA number): choose the endorsing approver
 * (Hashmuddin Bin Mohammad = 580401035583, who endorsed CT260000000002326's RF) → remarks → Acknowledge → 55100, or
 * Reject → 55060. Screen probed 2026-11-29 (LA260000000004240): Acknowledge / Reject, approver picklist empty.
 */
/** Status after the supplier's submit (= pending acknowledgement) per factoring workflow. */
export const FACTORING_SUBMITTED: Record<'RF' | 'UF' | 'XF', number> = { RF: 55050, UF: 55850, XF: 55250 };

export async function ackFactoring(ctx: StageCtx, ct: string, button: 'Acknowledge' | 'Reject', wf: 'RF' | 'UF' | 'XF' = 'RF', approver = 'Hashmuddin Bin Mohammad'): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const from = FACTORING_SUBMITTED[wf];
  if (ctWfStatus(ct, wf) !== from) throw new Error(`${ct} ${wf} is at ${ctWfStatus(ct, wf) ?? 'none'}, not ${from}`);
  const la = laOfContract(ct);
  await openTask(page, ctx.baseURL, la, log);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
  await remark(page, `${button} factoring (QA automation)`);
  // the approver must be moved with a double-click (chooseApprover); click + Add left the server list empty (ERR-750010)
  if (button === 'Acknowledge') await chooseApprover(page, approver, log);
  const msgs = await pressAndConfirm(page, button, log);
  log(`Ack ${wf} ${button}: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, wf, from);
  if (st === from) throw new Error(`Ack ${wf} ${button}: still ${from} (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${ct} ${wf} ${st}`].map(clean) };
}

/**
 * CT-261 (UF, supplier): Factoring Update → the form comes back filled; new Reference No. for the notification letter,
 * "I here by Agree" → remarks → Submit → 55850. CT-271 (XF, supplier): Remove Factoring → Copy for Letter of
 * Confirmation for Removal of Factoring (attach dialog) → remarks → Submit → 55250. Screens probed 2026-11-29 on
 * CT260000000002315 after RF 55150.
 */
export async function changeFactoring(ctx: StageCtx, ct: string, wf: 'UF' | 'XF'): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, wf);
  if (before === FACTORING_SUBMITTED[wf] || (wf === 'UF' && before === 55900) || (wf === 'XF' && before === 55300)) throw new Error(`${ct} already has a ${wf} in progress (${before})`);
  await openContractOption(page, ct, wf === 'UF' ? 'Factoring Update' : 'Remove Factoring', log);
  await page.getByRole('button', { name: 'Submit', exact: true }).first().waitFor({ timeout: 60_000 });
  if (wf === 'UF') {
    const ref = page.locator('input[id$="authRefNo"]').first();
    await ref.fill(`QA/UF/${ct.slice(-6)}/${Date.now() % 100000}`);
    await ref.blur();
    await pfIdle(page);
    const agree = page.locator('.ui-chkbox:visible').filter({ hasNot: page.locator('input:disabled') }).last();
    if (!(await agree.locator('input').isChecked())) {
      await agree.locator('.ui-chkbox-box').click();
      await pfIdle(page);
    }
  } else {
    const attach = page.locator('xpath=//*[contains(normalize-space(text()),"Removal of Factoring") or contains(normalize-space(text()),"Letter of Confirmation for Removal")]/following::button[1]').filter({ visible: true });
    await dialogUpload(page, '', DECISION_PDF, log, attach.first());
  }
  await remark(page, `${wf === 'UF' ? 'Factoring update' : 'Remove factoring'} (QA automation)`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`${wf} submit: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, wf, before);
  if (st !== FACTORING_SUBMITTED[wf]) throw new Error(`${wf} submit: ${st ?? 'none'} (expected ${FACTORING_SUBMITTED[wf]}): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} ${wf} ${st}`].map(clean) };
}

/**
 * CT-253 / CT-257 (Endorse RF, the approver chosen at Ack RF; task keyed on the LA number): remarks → tick the factoring
 * clause ("you must agree with the Factoring Clause", ERR-750001 on SIT 2026-11-29) → Approve (→ 55150) or Reject
 * (→ 55110). Also used for the endorse step of UF / XF with their own statuses.
 */
export async function endorseFactoring(ctx: StageCtx, ct: string, wf: 'RF' | 'UF' | 'XF', button: 'Approve' | 'Reject', from: number): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  if (ctWfStatus(ct, wf) !== from) throw new Error(`${ct} ${wf} is at ${ctWfStatus(ct, wf) ?? 'none'}, not ${from}`);
  await openTask(page, ctx.baseURL, laOfContract(ct), log);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
  await remark(page, `${button} factoring (QA automation)`);
  const boxes = page.locator('.ui-chkbox:visible').filter({ hasNot: page.locator('input:disabled') });
  let ticked = 0;
  for (let i = 0; i < (await boxes.count()); i++) {
    if (await boxes.nth(i).locator('input').isChecked()) continue;
    await boxes.nth(i).locator('.ui-chkbox-box').click();
    await pfIdle(page);
    ticked++;
  }
  log(`factoring clause ticked: ${ticked}`);
  const msgs = await pressAndConfirm(page, button, log);
  log(`${wf} ${button}: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, wf, from);
  if (st === from) throw new Error(`${wf} ${button}: still ${from} (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${ct} ${wf} ${st}`].map(clean) };
}

/**
 * CT-281 (CB, supplier of the contract): Request Change Bank Account → the other bank account of the company (each run
 * switches, so a second run puts the first account back) → remarks → Submit → 55550 Pending Confirmation. CB path read
 * 2026-11-29 from SIT (55550 → 55600); screen probed on CT260000000002315 (firstallied1234: two accounts).
 */
export async function requestBankChange(ctx: StageCtx, ct: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'CB');
  if (before && [55500, 55550].includes(before)) throw new Error(`${ct} already has a bank account change in progress (CB ${before})`);
  await openContractOption(page, ct, 'Request Change Bank Account', log);
  await page.locator('select[id$="accountId_input"]').waitFor({ state: 'attached', timeout: 60_000 });
  const pick = await page.evaluate(() => {
    const s = document.querySelector('select[id$="accountId_input"]') as HTMLSelectElement;
    const cur = s.selectedOptions[0]?.text.trim() ?? '';
    const o = [...s.options].find((x) => x.value && !/Select One/i.test(x.text) && x.text.trim() !== cur);
    return { id: s.id.replace(/_input$/, ''), cur, next: o?.text.trim() ?? '' };
  });
  if (!pick.next) throw new Error(`${ct}: the supplier has no other bank account to switch to (current ${pick.cur})`);
  await pfSelect(page, pick.id, pick.next);
  await pfIdle(page);
  log(`bank account ${pick.cur} → ${pick.next}`);
  await remark(page, 'Change of bank account (QA automation)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`CB submit: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, 'CB', before);
  if (st !== 55550) throw new Error(`CB submit: ${st ?? 'none'} (expected 55550): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} CB ${st}`].map(clean) };
}

/**
 * CT-291 (COM, contract owner officer e.g. 580401035583): Contract Owner Management → New Contract Owner Details: PTJ
 * from the search pop-up = the contract's OWN PTJ (keeps the contract with our contract administrator; a real move to
 * another PTJ would hand the sandbox to that PTJ) → remarks → Submit → 59200 (path read 2026-11-29 from
 * CT260000000002190: Create COM → 59200). Screen probed on CT260000000002301.
 */
export async function contractOwner(ctx: StageCtx, ct: string, ptj = '24010101', action: 'Submit' | 'Save' = 'Submit'): Promise<{ messages: string[] }> {
  // `ptj` = PTJ code: the "Add Agencies" pop-up searches by PTJ Code (24010101 = BAHAGIAN PENTADBIRAN - CAWANGAN
  // KEWANGAN, the PTJ of our contracts) and rows are picked with their checkbox (SIT 2026-11-29)
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'COM');
  await openContractOption(page, ct, 'Contract Owner Management', log);
  await page.getByText(/new contract owner details/i).first().waitFor({ timeout: 60_000 });
  // the PTJ search icon after the PTJ box opens a list dialog: search → row → Select
  const icon = page.locator('xpath=//label[normalize-space()="PTJ"]/following::a[1] | //label[normalize-space()="PTJ"]/following::button[1]').filter({ visible: true }).first();
  await icon.click();
  await pfIdle(page);
  const dlg = page.locator('.ui-dialog').filter({ visible: true }).filter({ has: page.locator('tr[data-ri], input[type=text]') }).last();
  await dlg.waitFor({ timeout: 20_000 });
  // the PTJ Code box (not the hidden *_focus inputs of the menus beside it)
  const search = dlg.locator('input[type=text]:visible:not([id$="_focus"]):not([readonly])').last();
  if (await search.count()) {
    await search.fill(ptj);
    const btn = dlg.getByRole('button', { name: 'Search', exact: true });
    if (await btn.count()) {
      await btn.click();
      await pfIdle(page);
    }
  }
  const row = dlg.locator('tr[data-ri]').filter({ hasText: ptj }).first();
  await row.waitFor({ timeout: 20_000 });
  log(`new contract owner PTJ: ${(await row.innerText()).replace(/\s+/g, ' ').slice(0, 120)}`);
  const box = row.locator('.ui-chkbox-box, .ui-radiobutton-box').first();
  if (await box.count()) await box.click();
  else await row.locator('td').first().click();
  await pfIdle(page);
  const select = dlg.getByRole('button', { name: 'Select', exact: true });
  if (await select.count()) {
    await select.click();
    await pfIdle(page);
  }
  await remark(page, `Contract owner management: move to PTJ ${ptj} (QA automation)`);
  // action Save: the draft 59000 (UI backlog 2026-12-14, ct/drafts.ts)
  const msgs = await pressAndConfirm(page, action, log);
  log(`COM ${action}: ${msgs.join(' | ') || 'no message'}`);
  const st = await waitLeave(page, ct, 'COM', before);
  const want = action === 'Save' ? 59000 : 59200;
  if (st !== want) throw new Error(`COM ${action}: ${st ?? 'none'} (expected ${want}): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} COM ${st}`].map(clean) };
}

/**
 * CT-241 / CT-247 (Fulfilment Details Update = FU, Contract Administrator): after an extension FA on a contract with a
 * performance bond, Option → Fulfilment Details Update → Performance Bond: the "Supplemental Contract Performance Bond"
 * row is prefilled (reference, institution, amount, dates to the new end date) → attach the bond document → Approver
 * Settings (Shamsul Azri preselected) → remarks → Submit (54050) or Save (draft 54000). A draft (54000) is submitted from
 * its task. Screen probed 2026-12-02 on CT260000000002301 (FA extension CT-112). SIT transitions: Save → 54000 → Submit
 * 54050 | Cancel 54300; 54050 → Approve 54200 | Revise 54100 | Reject 54250; 54100 → Submit 54150.
 */
export async function updateFulfilmentBond(ctx: StageCtx, ct: string, saveOnly = false): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'FU');
  if (before && [54050, 54100, 54150].includes(before)) throw new Error(`${ct} already has a fulfilment details update in progress (FU ${before})`);
  const msgs: string[] = [];
  if (before === 54000) {
    if (saveOnly) return { messages: [`${ct} FU 54000 (draft already there)`] };
    await openTask(page, ctx.baseURL, ct, log, 8, /Fulfilment Details/i);
  } else {
    await openContractOption(page, ct, 'Fulfilment Details Update', log);
  }
  await page.locator('li.ui-tabmenuitem:visible').first().waitFor({ timeout: 60_000 });
  await sideMenu(page, 'Performance Bond', /performance bond details/i);
  // the supplemental bond row: its attachment button (paperclip) opens the upload dialog; skip when a file is listed
  const sup = page.locator('xpath=//*[translate(normalize-space(text()),"abcdefghijklmnopqrstuvwxyz","ABCDEFGHIJKLMNOPQRSTUVWXYZ")="SUPPLEMENTAL CONTRACT PERFORMANCE BOND"]/following::tbody[1]/tr[1]');
  await sup.waitFor({ timeout: 30_000 });
  log(`supplemental bond row: ${clean(await sup.innerText())}`);
  if (!(await sup.locator('a:not(.ui-commandlink):not([class*="ui-selectonemenu"])', { hasText: /\.\w{2,4}|file/i }).count())) {
    await dialogUpload(page, '', DECISION_PDF, log, sup.locator('button:visible').last());
  }
  await sideMenu(page, 'Approver Settings', /approver list/i);
  await remark(page, 'Fulfilment details update: supplemental performance bond for the contract extension (QA automation)');
  if (saveOnly) {
    await clickButton(page, 'Save');
    msgs.push(...(await pageMessages(page)));
  } else {
    msgs.push(...(await pressAndConfirm(page, 'Submit', log)));
  }
  log(`FU ${saveOnly ? 'save' : 'submit'}: ${msgs.join(' | ') || 'no message'}`);
  const target = saveOnly ? 54000 : 54050;
  let st = ctWfStatus(ct, 'FU');
  for (let i = 0; i < 24 && st !== target; i++) {
    await page.waitForTimeout(5000);
    st = ctWfStatus(ct, 'FU');
  }
  if (st !== target) throw new Error(`FU ${saveOnly ? 'save' : 'submit'}: ${st ?? 'none'} (expected ${target}): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} FU ${st}`].map(clean) };
}

/** CT-248 (FU draft 54000 → Cancel 54300, Contract Administrator): open the draft's task and press Cancel. */
export async function cancelFulfilmentDraft(ctx: StageCtx, ct: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, 'FU');
  if (before !== 54000) throw new Error(`${ct} FU is at ${before ?? 'none'}, not the draft 54000`);
  await openTask(page, ctx.baseURL, ct, log, 8, /Fulfilment Details/i);
  await page.locator('li.ui-tabmenuitem:visible').first().waitFor({ timeout: 60_000 });
  const cancel = page.getByRole('button', { name: /^Cancel/ }).filter({ visible: true }).first();
  if (!(await cancel.count())) {
    const offered = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
    throw new Error(`FU draft: no Cancel button; buttons: ${offered.join(' | ')}`);
  }
  await sideMenu(page, 'Approver Settings', /approver list/i).catch(() => {});
  await remark(page, 'Cancel the fulfilment details update draft (QA automation)');
  const msgs = await pressAndConfirm(page, (await cancel.innerText()).trim(), log);
  const st = await waitLeave(page, ct, 'FU', 54000);
  if (st !== 54300) throw new Error(`FU cancel: ${st ?? 'none'} (expected 54300): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} FU ${st}`].map(clean) };
}
