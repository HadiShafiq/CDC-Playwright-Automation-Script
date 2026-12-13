import type { ModuleCtx } from '../index';
import { taskAction } from '../la/actions';

/**
 * Request Note approver / requisitioner actions (UI backlog SC/RN, 2026-12-13). Approver task "Review Direct Purchase"
 * (/web/epapp/review-directpurchase) shows Save | Approve | Revise | Reject; "Remark is mandatory for Request Note
 * rejection or revision" (probe RN260000000005118). SIT history: 60701 > 60702 (Revise) > 60707 (resubmitted) > 60703,
 * 60701 > 60705 (Reject).
 */
export const rnRevise = (ctx: ModuleCtx, rn: string) =>
  taskAction(ctx, rn, ['Revise'], /success|revis|returned|sent/i, 'Please revise (QA automation, UI backlog 60702)');

export const rnReject = (ctx: ModuleCtx, rn: string) =>
  taskAction(ctx, rn, ['Reject'], /success|reject/i, 'Rejected (QA automation, UI backlog 60705)');

/** 60702 > 60707: the requisitioner submits the revised Request Note again. */
export const rnResubmit = (ctx: ModuleCtx, rn: string) =>
  taskAction(ctx, rn, ['Submit', 'Re-Submit', 'Resubmit'], /success|submitted/i, 'Revised (QA automation, UI backlog 60707)');

/** 60700 > 60704: the requisitioner cancels the saved draft (task "Create Direct Purchase": << Item Search | Save | Submit | Cancel, RN…5120). */
export const rnCancel = (ctx: ModuleCtx, rn: string) =>
  taskAction(ctx, rn, ['Cancel'], /success|cancel/i, 'Cancelled (QA automation, UI backlog 60704)');

/** 60850 > 60854: the creator cancels the saved Simple Quote draft (task "Submit Simple Quote": << Item Search | Save | Submit | Cancel, SQ…2415). */
export const sqCancel = (ctx: ModuleCtx, sq: string) =>
  taskAction(ctx, sq, ['Cancel'], /success|cancel/i, 'Cancelled (QA automation, UI backlog 60854)');

/** 60750 > 60754: the creator cancels the saved Item Inquiry draft (task "Start Purchase Inquiry": Cancel | Submit | Save, PI…884). */
export const piCancel = (ctx: ModuleCtx, pi: string) =>
  taskAction(ctx, pi, ['Cancel'], /success|cancel/i, 'Cancelled (QA automation, UI backlog 60754)');
