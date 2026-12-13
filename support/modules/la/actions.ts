import type { ModuleCtx } from '../index';
import { openTask } from '../qt/tasklist';
import { openTab, pfIdle, pressAndConfirm } from '../qt/pf';

/**
 * Direct LOA task actions after creation (WIP DLOA data prep, CR #28370, 2026-12-09). Transitions taken from the SIT
 * history of other LOAs (read-only): 62501 > 62502 the approver sends it back (BPM "Approve Manual LOA" > "Revise
 * Manual LOA"), 62502 > 62508 the revision is submitted (new "Approve Manual LOA"), 62504 > 62507 the supplier rejects
 * ("Accept Manual LOA"), 62500 > 62509 the saved draft is cancelled.
 *
 * Button labels are not known from SIT yet: the first visible candidate is pressed; none → the step fails BEFORE any
 * click and lists the buttons of the form (safe probe). QA_LA_PROBE=1 opens the task, lists, and presses nothing.
 */
export async function taskAction(ctx: ModuleCtx, la: string, candidates: string[], ok: RegExp, remark: string, prepare?: (page: ModuleCtx["page"]) => Promise<void>): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, la, log);
  const visible = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  const tabs = (await page.locator('[role="tab"]:visible, .ui-tabs-nav a:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  log(`${la} task form: buttons [${visible.join(' | ')}] tabs [${tabs.join(' | ')}]`);
  const button = candidates.find((c) => visible.some((v) => v.toLowerCase() === c.toLowerCase()));
  if (process.env.QA_LA_PROBE === '1') throw new Error(`PROBE (QA_LA_PROBE=1): nothing pressed on ${la}; would press ${button ?? 'none'}`);
  if (!button) throw new Error(`None of [${candidates.join(', ')}] on the ${la} task (nothing pressed). Buttons: ${visible.join(' | ')}`);
  // the remark box is on the "Verification And Approval" tab (Revise without it: ERR-100022 Remark is mandatory, LA…4350)
  const vaTab = tabs.find((t) => /^Verification And Approval$|^Pengesahan Dan Kelulusan$/i.test(t));
  // the draft (62500) form lists the tab but does not open it (LA…4372 cancel): carry on without it
  const vaOpen = vaTab ? await openTab(page, vaTab).then(() => true, (e) => { log(`${la}: tab ${vaTab} not opened (${String(e).slice(0, 80)}), continuing`); return false; }) : false;
  // remark / reason boxes: fill every empty visible editable textarea outside dialogs
  const boxes = page.locator('textarea:visible:not([readonly]):not([disabled])');
  let filled = 0;
  for (let i = 0; i < (await boxes.count()); i++) {
    const ta = boxes.nth(i);
    if (await ta.evaluate((e) => !!e.closest('.ui-dialog'))) continue;
    if ((await ta.inputValue()).trim()) continue;
    await ta.fill(remark);
    await ta.blur();
    filled++;
  }
  await pfIdle(page);
  log(`${la}: remark filled in ${filled} box(es)${vaOpen ? ` on tab ${vaTab}` : ''}`);
  if (prepare) await prepare(page);
  // a reason dialog may open on the press: fill its textarea and confirm
  page.on('dialog', (d) => d.accept().catch(() => {}));
  const msgs = await pressAndConfirm(page, visible.find((v) => v.toLowerCase() === button.toLowerCase())!, log);
  const dlg = page.locator('.ui-dialog[aria-hidden="false"] textarea');
  if (await dlg.count()) {
    await dlg.first().fill(remark);
    const go = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*(Submit|OK|Yes|Ya|Confirm|Save|Hantar)\s*$/i });
    if (await go.count()) await go.first().click();
    await pfIdle(page);
    msgs.push(...(await page.locator('.ui-messages-info-detail, .ui-growl-message, .ui-messages-error-detail').allInnerTexts()));
  }
  if (!msgs.some((m) => ok.test(m))) throw new Error(`${button} on ${la} not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: msgs };
}

/** 62501 > 62502: the LOA approver sends the LOA back for revision. */
export const laRevise = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Revise', 'Send for Revision', 'Return for Revision', 'Request Revision', 'Return', 'Kaji Semula'], /success|revis|returned|sent back|submitted/i, 'Please revise (QA automation, WIP DLOA data prep)');

/** 62502 > 62508: the revision is submitted again (task "Revise Manual LOA"). */
export const laResubmit = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Submit', 'Resubmit', 'Hantar'], /success|submitted|is sent|dihantar/i, 'Revised (QA automation, WIP DLOA data prep)');

/** 62504 > 62507: the supplier rejects the LOA (task "Accept Manual LOA"). */
export const laSupplierReject = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Reject', 'Decline', 'Tolak'], /success|reject|declin|ditolak/i, 'Rejected (QA automation, WIP DLOA data prep)');

/**
 * 62505 > 62520: the Desk Officer (task "Verify LOA") sends the accepted LOA back to the supplier. Only a PR LOA
 * (SQ > RN > LOA, dloa-from-dp-rn) shows "Supplier Action" (LA260000000004377, 2026-12-13); a QT LOA shows Verify only.
 */
export const laReturnToSupplier = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Supplier Action'], /success|supplier|return|sent|submitted/i, 'Please acknowledge again (QA automation, UI backlog 62520)');

/** 62520 > 62505: the supplier re-submits the returned LOA (task "Accept LOA", buttons Save | Re-Submit, LA…4377). */
export const laSupplierResubmit = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Re-Submit'], /success|submitted|accepted|has been updated/i, 'Re-submitted (QA automation, UI backlog 62520)');

/** 62500 > 62509: the requisitioner cancels the saved draft. */
export const laCancel = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Cancel LOA', 'Cancel Letter of Acceptance', 'Cancel', 'Batal'], /success|cancel|dibatalkan/i, 'Cancelled (QA automation, WIP DLOA data prep)');

/** 62521 > 62523 > 62500: the LOA approver rejects the cancellation request (task "Approve Cancellation"). */
export const laCancelReject = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Reject', 'Tolak'], /success|reject|ditolak/i, 'Cancellation rejected (QA automation, UI backlog 62523)');

/** 62521 > 62522 > 62509: the LOA approver approves the cancellation request (task "Approve Cancellation"). */
export const laCancelApprove = (ctx: ModuleCtx, la: string) =>
  taskAction(ctx, la, ['Approve', 'Lulus'], /success|approv|cancel|diluluskan/i, 'Cancellation approved (QA automation, UI backlog 62522)');
