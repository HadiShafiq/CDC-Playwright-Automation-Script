import { pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../qt/pf';
import type { StageCtx } from '../qt/stages';
import { openTask } from '../qt/tasklist';
import { openContractOption, pickToday } from './amendment';
import { contractOwner, ctWfStatus, requestContractAdmin } from './maintenance';

/**
 * Contract maintenance drafts (UI backlog CT "Pending … Submission" / "… Cancelled", 2026-12-14). SIT history (2 years,
 * CT_WORKFLOW_STATUS): every type starts at its draft status when the form is saved, and the draft is either submitted or
 * cancelled: FS 53000 > 53300 (3x), FT 52000 > 52350 (4x), FW 54500 > 54800 (5x), NT 54850 > 54990 (2x),
 * RA 59100 > 59400 (4x), XA 59110 > 59410 (2x), COM 59000 (6x, cancel 59250 not seen). Same pattern as FU (CT-248).
 */
export const CT_DRAFTS = {
  FS: { option: 'Suspend Contract', draft: 53000, cancelled: 53300, task: /Suspen/i },
  FT: { option: 'Termination', draft: 52000, cancelled: 52350, task: /Terminat/i },
  FW: { option: 'Amendment Without Supplement', draft: 54500, cancelled: 54800, task: /Amendment/i },
  NT: { option: 'Notification Setting', draft: 54850, cancelled: 54990, task: /Notification/i },
  RA: { option: 'Request Designation of Contract Administrator', draft: 59100, cancelled: 59400, task: /Designation|Administrator/i },
  XA: { option: 'Remove Designation of Contract Administrator', draft: 59110, cancelled: 59410, task: /Designation|Administrator/i },
  COM: { option: 'Contract Owner Management', draft: 59000, cancelled: 59250, task: /Owner/i },
} as const;
export type CtDraftType = keyof typeof CT_DRAFTS;

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

async function waitFor(ct: string, wf: string, target: number, page: StageCtx['page']): Promise<number | undefined> {
  let st = ctWfStatus(ct, wf);
  for (let i = 0; i < 24 && st !== target; i++) {
    await page.waitForTimeout(5000);
    st = ctWfStatus(ct, wf);
  }
  return st;
}

async function fillEmptyRemarks(page: StageCtx['page'], text: string) {
  const boxes = page.locator('textarea:visible:not([readonly]):not([disabled])');
  for (let i = 0; i < (await boxes.count()); i++) {
    const ta = boxes.nth(i);
    if (await ta.evaluate((e) => !!e.closest('.ui-dialog'))) continue;
    if ((await ta.inputValue()).trim()) continue;
    await ta.fill(text);
    await ta.blur();
  }
  await pfIdle(page);
}

/** Contract Maintenance → Option → <type> → Save (nothing submitted) → the type's draft status. */
export async function ctSaveDraft(ctx: StageCtx, ct: string, wf: CtDraftType): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const d = CT_DRAFTS[wf];
  const before = ctWfStatus(ct, wf);
  if (before === d.draft) return { messages: [`${ct} ${wf} ${before} (draft already there)`] };
  // RA needs an officer picked (ERR-750054 "Please select at least one contract administrator."), COM a new PTJ: reuse
  // their create forms with Save instead of Submit (SIT 2026-12-14, CT…2351)
  if (wf === 'RA') return requestContractAdmin(ctx, ct, undefined, 'Save');
  if (wf === 'COM') return contractOwner(ctx, ct, '24010103', 'Save'); // same PTJ and login as CT-291
  await openContractOption(page, ct, d.option, log);
  const save = page.getByRole('button', { name: 'Save', exact: true }).filter({ visible: true }).first();
  await save.waitFor({ timeout: 60_000 }).catch(() => {});
  if (!(await save.count())) {
    const offered = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
    throw new Error(`${ct} ${d.option}: no Save button (nothing pressed); buttons: ${offered.join(' | ')}`);
  }
  if (wf === 'FT') {
    // FT Save without a decision: "Termination Decision is mandatory." (SIT 2026-12-14, CT…2351); same menu as terminateContract
    const menu = await page.evaluate(() => (document.querySelector('select[id$="menuSelectionId_input"]') as HTMLSelectElement | null)?.id.replace(/_input$/, '') ?? '');
    if (!menu) throw new Error('Termination Decision menu not found (nothing saved)');
    await pfSelect(page, menu, 'Mutual Terminate');
    await pfIdle(page);
    // then ERR-100022 "Decision Date is mandatory.": the first empty date box with a picker = today (live date)
    const date = await page.evaluate(() =>
      [...document.querySelectorAll('input[type=text]')].find((e) => (e as HTMLElement).offsetParent && !(e as HTMLInputElement).value && (e.nextElementSibling as HTMLElement | null)?.classList.contains('ui-datepicker-trigger'))?.id ?? '',
    );
    if (date) await pickToday(page, `[id="${date}"]`);
  }
  await fillEmptyRemarks(page, `${d.option} draft (QA automation, UI backlog ${d.draft})`);
  const msgs = await pressAndConfirm(page, 'Save', log);
  msgs.push(...(await pageMessages(page)));
  const st = await waitFor(ct, wf, d.draft, page);
  log(`${ct} ${wf} save: ${msgs.join(' | ') || 'no message'} → ${st ?? 'none'}`);
  if (st !== d.draft) throw new Error(`${ct} ${wf} save: ${st ?? 'none'} (expected ${d.draft}): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...new Set(msgs), `${ct} ${wf} ${st}`].map(clean) };
}

/** The draft's task (My Task, keyed by the contract) → Cancel → the type's cancelled status. */
export async function ctCancelDraft(ctx: StageCtx, ct: string, wf: CtDraftType): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const d = CT_DRAFTS[wf];
  const before = ctWfStatus(ct, wf);
  if (before !== d.draft) throw new Error(`${ct} ${wf} is at ${before ?? 'none'}, not the draft ${d.draft}`);
  await openTask(page, ctx.baseURL, ct, log, 8, d.task);
  await pfIdle(page);
  const cancel = page.getByRole('button', { name: /^Cancel/ }).filter({ visible: true }).first();
  await cancel.waitFor({ timeout: 60_000 }).catch(() => {});
  if (!(await cancel.count())) {
    const offered = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
    throw new Error(`${ct} ${wf} draft: no Cancel button (nothing pressed); buttons: ${offered.join(' | ')}`);
  }
  await fillEmptyRemarks(page, `Cancel the ${d.option} draft (QA automation, UI backlog ${d.cancelled})`);
  const msgs = await pressAndConfirm(page, (await cancel.innerText()).trim(), log);
  const st = await waitFor(ct, wf, d.cancelled, page);
  if (st !== d.cancelled) throw new Error(`${ct} ${wf} cancel: ${st ?? 'none'} (expected ${d.cancelled}): ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${ct} ${wf} ${st}`].map(clean) };
}
