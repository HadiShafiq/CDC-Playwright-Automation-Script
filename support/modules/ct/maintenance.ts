import type { Page } from '@playwright/test';
import { currentStatus } from '../../core/doc-status';
import { pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../qt/pf';
import type { StageCtx } from '../qt/stages';
import { openTask } from '../qt/tasklist';
import { DECISION_PDF, dialogUpload, openContractOption, pickToday } from './amendment';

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
  const box = page.locator('textarea[id$="textAreaId"]:visible').first();
  if ((await box.count()) && !(await box.inputValue()).trim()) await box.fill(text);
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
export async function ctTaskAction(ctx: StageCtx, ct: string, wf: string, button: string, from: number): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = ctWfStatus(ct, wf);
  if (before !== from) throw new Error(`${ct} ${wf} is at ${before ?? 'none'}, not ${from}: nothing to ${button}`);
  await openTask(page, ctx.baseURL, ct, log);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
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
