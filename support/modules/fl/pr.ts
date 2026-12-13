import type { ModuleCtx, ModuleResult } from '../index';
import { taskAction } from '../la/actions';
import { pfIdle } from '../qt/pf';

/**
 * Purchase Request actions (UI backlog FL/PR, 2026-12-14). SIT history (last year): 40000 > 40400 (cancel before submit) 15x,
 * 40010 > 40015 (approver Revise) 75x > 40020 (resubmitted) 54x > 40100, 40010 > 40310 (Reject) 2x.
 * Requisitioner task "Submit PR" is keyed by the Request Note number (Save | Submit | Cancel | Attach File(s), RN…5118).
 */
const prFrom = (ctx: ModuleCtx, msgs: string[]) => msgs.join(' ').match(/PR\d{10,}/)?.[0] ?? ctx.inputs.PR;

/** 40000 > 40400: the requisitioner cancels the PR before submitting it (task Submit PR of the RN). */
export async function prCancel(ctx: ModuleCtx, rn: string): Promise<ModuleResult> {
  const r = await taskAction(ctx, rn, ['Cancel'], /success|cancel/i, 'Cancelled (QA automation, UI backlog 40400)');
  const pr = prFrom(ctx, r.messages);
  return { messages: r.messages, outputs: pr ? { PR: pr } : {} };
}

/** 40010 > 40015: the approver sends the PR back for revision. */
export const prRevise = (ctx: ModuleCtx, pr: string) =>
  taskAction(ctx, pr, ['Revise'], /success|revis|returned|sent/i, 'Please revise (QA automation, UI backlog 40015)');

/**
 * 40015 > 40020: the requisitioner submits the revised PR again (task "Revise PR"). Without the "I declare" box SIT
 * answers ERR-745071 "Please declare the submission of Purchase Request/ Contract Request for approval." (PR…5469).
 */
export const prResubmit = (ctx: ModuleCtx, pr: string) =>
  taskAction(ctx, pr, ['Submit', 'Re-Submit', 'Resubmit'], /success|submitted/i, 'Revised (QA automation, UI backlog 40020)', tickDeclaration(ctx));

/** Ticks the "I declare …" box of the PR form (same locator as KAT-046) if it is not ticked yet. */
const tickDeclaration = (ctx: ModuleCtx) => async (page: ModuleCtx['page']) => {
  const box = page.locator("xpath=//span[contains(.,'I declare')]/ancestor::tr[1]/td[1]//div[contains(@class,'ui-chkbox-box')]").first();
  if (!(await box.count())) { ctx.log('PR form: no "I declare" box found'); return; }
  if (!(await box.getAttribute('class'))?.includes('ui-state-active')) { await box.click(); await pfIdle(page); }
  ctx.log('PR form: "I declare" ticked');
};

/** 40010 > 40310: the approver rejects the PR. */
export const prReject = (ctx: ModuleCtx, pr: string) =>
  taskAction(ctx, pr, ['Reject'], /success|reject/i, 'Rejected (QA automation, UI backlog 40310)');

/** 40500 > 40900: the requisitioner cancels the saved Contract Request draft (task "Submit CR": Save | Submit | Cancel | Attach File(s), CR…6651). */
export const crCancel = (ctx: ModuleCtx, cr: string) =>
  taskAction(ctx, cr, ['Cancel'], /success|cancel/i, 'Cancelled (QA automation, UI backlog 40900)');
