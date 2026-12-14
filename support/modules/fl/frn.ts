import type { ModuleCtx, ModuleResult } from '../index';
import { taskAction } from '../la/actions';

/**
 * Receiving Officer actions on a Delivery Order (UI backlog FL/FN, FL/DO, 2026-12-14). Task "Create FRN" (keyed by the DO
 * number): Save | Submit | Reject | Attach File(s) (DO 01400K003S2600005 of CO260000000007048). SIT history (all years):
 * FN created at 43000 585x; 43000 > 43900 19x; DO 42000 > 42810 107x.
 */
const fnFrom = (ctx: ModuleCtx, msgs: string[]) => msgs.join(' ').match(/FN\d{10,}/)?.[0] ?? ctx.inputs.FN;

/** DO 42000 > FN 43000: the Receiving Officer saves the FRN without submitting it. */
export async function doFrnSave(ctx: ModuleCtx, doNo: string): Promise<ModuleResult> {
  const r = await taskAction(ctx, doNo, ['Save'], /success|saved/i, 'Saved (QA automation, UI backlog 43000)');
  const fn = fnFrom(ctx, r.messages);
  return { messages: r.messages, outputs: fn ? { FN: fn } : {} };
}

/** DO 42000 > 42810: the Receiving Officer rejects the delivery. */
export const doReject = (ctx: ModuleCtx, doNo: string) =>
  taskAction(ctx, doNo, ['Reject'], /success|reject/i, 'Rejected (QA automation, UI backlog 42810)');
