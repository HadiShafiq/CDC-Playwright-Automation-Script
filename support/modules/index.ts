import { sitQuery } from '../core/sit-db';
import { currentStatus } from '../core/doc-status';
import { ackNotification, createTemporaryCode, extensionTask, probeCatalogue, probeReview, requestExtensionCode, requestItemCode, reviewItemCode } from './cm/code-request';
import type { Page } from '@playwright/test';
import type { DocType } from '../core/documents';
import type { EnvConfig } from '../../config/environments';
import type { Evidence } from '../../fixtures/test';
import { reg001, reg002, reg003, reg004 } from './sm/registration';
import { cancelMof, createRenewalDraft, createUpdateDraft, declareAppl, supplierOfAppl } from './sm/application';
import { loadAccounts } from '../mof/accounts';
import { activateAccess, decideAccess, submitAccessApplication } from './pm/access';
import { approveTask, completeAndSubmit, createDraft, QT_SIT, reviseTask } from './qt/stages';
import { prepareSpec } from './qt/spec';
import { bpkApprove, prepareDocuments } from './qt/docprep';
import { submitProposal, techAction } from './qt/supplier';
import { submitSpecMaintenance } from './qt/spec-maint';
import { ecPhase } from './qt/ecphase';
import { mofFinalization } from './qt/mof';
import { acceptLoi, approveLoi, loiNotRequired, loiOf, multipleLoi, negotiateLoi, prepareLoi } from './qt/loi';
import { requestCancellation, taskOn } from './qt/wip-actions';
import { cancelBidding, createBiddingDetails } from './qt/bidding';
import { acceptLoa, loaOf, prepareLoa, verifyLoa } from './qt/loa';
import { loadPasswordFor } from '../credentials';
import { laCancel, laResubmit, laReturnToSupplier, laRevise, laSupplierReject, laSupplierResubmit, laCancelApprove, laCancelReject } from './la/actions';
import { laMaintenanceCancel } from './la/cancel';
import { ctCancelDraft, ctSaveDraft } from './ct/drafts';
import { piCancel, rnCancel, rnReject, rnResubmit, rnRevise, sqCancel } from './dp/rn';
import { crCancel, prCancel, prReject, prResubmit, prRevise } from './fl/pr';
import { doFrnSave, doReject } from './fl/frn';
import { sdCancel, sdCreate, sdReject } from './fl/stop';
import { approveMaintenance, maintain, paymentMatchWith } from './fl/maintenance';
import { cancelCircular, cancelRequestNo, circularMaintenance, circularTask, createCircular, createPanelCircular } from './ct/circular';
import { ackFaSupplier, approveSa, confirmFaMeeting, createFa, createSa, faTaskAction, prepareSupplementalLetter, signOffFa, updateFaResult } from './ct/amendment';
import { ackFactoring, cancelFulfilmentDraft, changeFactoring, contractOwner, ctTaskAction, endorseFactoring, recordTerminationNotice, removeContractAdmin, requestBankChange, requestContractAdmin, requestFactoring, suspendContract, terminateContract, updateFulfilmentBond, updateFulfilmentDetails, updateNotificationSetting } from './ct/maintenance';

/**
 * Typed step functions for steps that have no Katalon script ("automation": "module" in registry/workflows/*.json).
 * The flow runner logs in (as the BPM assignee or `loginAs` below, with the shared SIT officer password), calls the
 * function, signs out, then checks the outcome (messages / documents) and the SIT DB status like any other step.
 */
export interface ModuleCtx {
  page: Page;
  baseURL: string;
  inputs: Partial<Record<DocType, string>>;
  runId: string;
  log: (m: string) => void;
  /** Sign out and log in as another user (same shared SIT officer password), e.g. each committee member. */
  as: (user: string) => Promise<void>;
  env: EnvConfig;
  evidence: Evidence;
}
export interface ModuleResult {
  outputs?: Partial<Record<DocType, string>>;
  messages: string[];
}
export interface ModuleStep {
  /** Who logs in when the step is not assigned to an officer by BPM: a login ID. */
  loginAs?: string;
  /** The step logs in and out by itself (SM registration stages: supplier account + officers from Task Status Search). */
  selfLogin?: boolean;
  run: (ctx: ModuleCtx) => Promise<ModuleResult>;
}

/** SM officer stage on the flow's application: new registrations (KN/JN) belong to our latest supplier, others to the update supplier. */
const smOfficer = async (ctx: ModuleCtx) => {
  const ap = ctx.inputs.AP;
  const supplier = ap && !/^[KJ]N-/.test(ap) ? await supplierOfAppl(ctx.env, ap) : undefined;
  return { messages: await reg003({ page: ctx.page, env: ctx.env, evidence: ctx.evidence }, { once: true, docNo: ap, supplier }) };
};

const need = (ctx: ModuleCtx, d: DocType) => {
  const v = ctx.inputs[d];
  if (!v) throw new Error(`needs a ${d} number`);
  return v;
};

/**
 * Treasury Circular (PP) steps: created by the contract administrator (KAT-040 account), reviewed by 000011112222 (Dahlia
 * Omar). CQ (central contract) = CT-301..320 at 58000..58090; PQ (central panel, no contract) = CT-401..420 at
 * 58100..58190 (same screens, status + 100).
 */
function circularSteps(wf: 'CQ' | 'PQ', base: 300 | 400): Record<string, ModuleStep> {
  const s = (n: number) => (wf === 'CQ' ? 58000 : 58100) + n; // n: CQ offset (0, 5, 10 … 90)
  const id = (n: number) => `CT-${base + n}`;
  const tc = (ctx: ModuleCtx) => need(ctx, 'TC');
  const cx = (ctx: ModuleCtx) => cancelRequestNo(tc(ctx));
  const create = (ctx: ModuleCtx, saveOnly = false) => (wf === 'CQ' ? createCircular(ctx, 'CQ', 'Dahlia Omar', saveOnly) : createPanelCircular(ctx, 'Dahlia Omar', saveOnly));
  const REV = '000011112222';
  const ADM = '000011113333';
  return {
    [id(1)]: { run: async (ctx) => create(ctx) },
    [id(2)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Approve', s(5)) },
    [id(3)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Revise', s(5)) },
    [id(4)]: { loginAs: ADM, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Submit', s(10)) },
    [id(5)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Reject', s(15)) },
    [id(6)]: { loginAs: ADM, run: async (ctx) => circularMaintenance(ctx, tc(ctx), wf, 'Update') },
    [id(7)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Revise', s(40)) },
    [id(8)]: { loginAs: ADM, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Submit', s(45)) },
    [id(9)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Reject', s(50)) },
    [id(10)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Approve', s(40)) },
    [id(11)]: { loginAs: ADM, run: async (ctx) => circularMaintenance(ctx, tc(ctx), wf, 'Update', true) },
    [id(12)]: { loginAs: ADM, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Submit', s(35)) },
    [id(13)]: { loginAs: ADM, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Cancel', s(35)) },
    [id(14)]: { loginAs: ADM, run: async (ctx) => cancelCircular(ctx, tc(ctx), wf) },
    [id(15)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Revise', s(70), cx(ctx)) },
    [id(16)]: { loginAs: ADM, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Submit', s(75), cx(ctx)) },
    [id(17)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Reject', s(80), cx(ctx)) },
    [id(18)]: { loginAs: REV, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Approve', s(70), cx(ctx)) },
    [id(19)]: { run: async (ctx) => create(ctx, true) },
    [id(20)]: { loginAs: ADM, run: async (ctx) => circularTask(ctx, tc(ctx), wf, 'Cancel', s(0)) },
  };
}

/** Every Specification Committee member endorses, each as themselves (QT-005, and the maintenance QT-WIP-SE2). */
async function endorseSpec(ctx: ModuleCtx): Promise<ModuleResult> {
  const messages: string[] = [];
  for (const [i, user] of [QT_SIT.users.SC_MEMBER1, QT_SIT.users.SC_MEMBER2].entries()) {
    if (i > 0) await ctx.as(user);
    try {
      messages.push(...(await approveTask(ctx, need(ctx, 'QT'), { button: 'Endorsement', remark: 'Endorsed (QA automation)' })).messages);
    } catch (e) {
      if (!/is not in this account's My Task/.test(String((e as Error).message))) throw e;
      ctx.log(`${user}: no endorsement task (already endorsed?)`);
    }
  }
  return { messages };
}

// Open For: QA_QT_OPENFOR = "Bumi" (Bumiputera) | an exact label ("All"); otherwise the step's own default
const RV = /success|revis|returned|sent back|submitted/i;
const RS = /success|submitted/i;
const qtOpenFor = (def: string | RegExp) => (process.env.QA_QT_OPENFOR === 'Bumi' ? /Bumi/i : process.env.QA_QT_OPENFOR || def);

// WIP pack V4 (2026-12-17): stop a QT exactly at one of these evaluation / finalization statuses (steps QT-WIP-<id>)
const WIP_STOPS: [string, number][] = [
  ...[62000, 62001, 62002, 62003].map((id): [string, number] => ['OC', id]),
  ...[62050, 62051, 62053].map((id): [string, number] => ['EC', id]),
  ...[62100, 62101, 62103, 62104].map((id): [string, number] => ['TEC', id]),
  ...[62150, 62152, 62153].map((id): [string, number] => ['FEC', id]),
  // 62207 = after the bidding end (SIT scheduler), 62208 = Coordinate FC Meeting after the bidding (WIP 051/052)
  ...[62200, 62207, 62208, 62210, 62211].map((id): [string, number] => ['SF', id]),
  ['CMT', 60205], // FC secretary not assigned yet (WIP 043: the Assign FC Secretary form is probed here, 2026-12-23)
  ['CMT', 60206], // Tender: FC secretary assigned, Finalization Committee not formed yet
];

export const MODULE_STEPS: Record<string, ModuleStep> = {
  // Direct LOA approval (62501) when SIT asks for it — generic approve by the BPM assignee
  'LA-APPROVE': { run: async (ctx) => approveTask(ctx, need(ctx, 'LA')) },
  // WIP DLOA data prep (CR #28370, 2026-12-09): revision, supplier rejection and cancel of a Direct LOA
  'LA-REVISE': { run: async (ctx) => laRevise(ctx, need(ctx, 'LA')) },
  'LA-RESUBMIT': { run: async (ctx) => laResubmit(ctx, need(ctx, 'LA')) },
  'LA-SUPPLIER-REJECT': { run: async (ctx) => laSupplierReject(ctx, need(ctx, 'LA')) },
  'LA-CANCEL': { run: async (ctx) => laCancel(ctx, need(ctx, 'LA')) },
  // UI backlog 2026-12-13: PR LOA (dloa-from-dp-rn) at 62505, Verify LOA > Supplier Action > 62520
  'LA-RETURN-SUPPLIER': { run: async (ctx) => laReturnToSupplier(ctx, need(ctx, 'LA')) },
  'LA-SUPPLIER-RESUBMIT': { run: async (ctx) => laSupplierResubmit(ctx, need(ctx, 'LA')) },
  'LA-CANCEL-REQUEST': { run: async (ctx) => laMaintenanceCancel(ctx, need(ctx, 'LA')) },
  'LA-CANCEL-REJECT': { run: async (ctx) => laCancelReject(ctx, need(ctx, 'LA')) },
  'LA-CANCEL-APPROVE': { run: async (ctx) => laCancelApprove(ctx, need(ctx, 'LA')) },
  // UI backlog SC/RN 2026-12-13: Request Note revision (60702 > 60707) and rejection (60705)
  'RN-REVISE': { run: async (ctx) => rnRevise(ctx, need(ctx, 'RN')) },
  'RN-RESUBMIT': { run: async (ctx) => rnResubmit(ctx, need(ctx, 'RN')) },
  'RN-REJECT': { run: async (ctx) => rnReject(ctx, need(ctx, 'RN')) },
  'RN-CANCEL': { run: async (ctx) => rnCancel(ctx, need(ctx, 'RN')) },
  'SQ-CANCEL': { run: async (ctx) => sqCancel(ctx, need(ctx, 'SQ')) },
  'PI-CANCEL': { run: async (ctx) => piCancel(ctx, need(ctx, 'PI')) },
  // UI backlog FL/PR 2026-12-14: PR cancel before submit (40400), revision (40015 > 40020), rejection (40310)
  'PR-CANCEL': { run: async (ctx) => prCancel(ctx, need(ctx, 'RN')) },
  'PR-REVISE': { run: async (ctx) => prRevise(ctx, need(ctx, 'PR')) },
  'PR-RESUBMIT': { run: async (ctx) => prResubmit(ctx, need(ctx, 'PR')) },
  'PR-REJECT': { run: async (ctx) => prReject(ctx, need(ctx, 'PR')) },
  // same screens for the Contract Request (UI backlog FL/CR 40515/40520/40810)
  'CR-REVISE': { run: async (ctx) => prRevise(ctx, need(ctx, 'CR')) },
  'CR-RESUBMIT': { run: async (ctx) => prResubmit(ctx, need(ctx, 'CR')) },
  'CR-REJECT': { run: async (ctx) => prReject(ctx, need(ctx, 'CR')) },
  'CR-CANCEL': { run: async (ctx) => crCancel(ctx, need(ctx, 'CR')) },
  // FRN approver Revise / Reject and the receiving officer's resubmit (UI backlog FL/FN 43004/43006/43810)
  'FN-REVISE': { run: async (ctx) => prRevise(ctx, need(ctx, 'FN')) },
  'FN-RESUBMIT': { run: async (ctx) => prResubmit(ctx, need(ctx, 'FN')) },
  'FN-REJECT': { run: async (ctx) => prReject(ctx, need(ctx, 'FN')) },
  // Receiving Officer on the DO task Create FRN: Save (FN 43000) / Reject (DO 42810) (UI backlog FL/FN, FL/DO)
  'DO-FRN-SAVE': { run: async (ctx) => doFrnSave(ctx, need(ctx, 'DO')) },
  'DO-REJECT': { run: async (ctx) => doReject(ctx, need(ctx, 'DO')) },
  // Stop Delivery Instruction by the supplier of an order at Pending Partial Fulfilment (UI backlog FL/SD)
  'SD-PROBE': { run: async (ctx) => sdCreate(ctx, ctx.inputs.CO ?? need(ctx, 'PO'), 'Probe') },
  'SD-SAVE': { run: async (ctx) => sdCreate(ctx, ctx.inputs.CO ?? need(ctx, 'PO'), 'Save') },
  'SD-SUBMIT': { run: async (ctx) => sdCreate(ctx, ctx.inputs.CO ?? need(ctx, 'PO'), 'Submit') },
  'SD-CANCEL': { run: async (ctx) => sdCancel(ctx, need(ctx, 'SD')) },
  'SD-REJECT': { run: async (ctx) => sdReject(ctx, need(ctx, 'SD')) },
  // FL Fulfilment Maintenance (fl-data steps.py, DEV-verified): supplier update/cancel, FL Approver approves
  'FL-101': { run: async (ctx) => maintain(ctx, 'DO', need(ctx, 'DO'), !!ctx.inputs.CO, 'Update') },
  'FL-102': { run: async (ctx) => approveMaintenance(ctx, 'DO', need(ctx, 'DO')) },
  'FL-103': { run: async (ctx) => maintain(ctx, 'DO', need(ctx, 'DO'), !!ctx.inputs.CO, 'Cancel') },
  'FL-104': { run: async (ctx) => approveMaintenance(ctx, 'DO', need(ctx, 'DO')) },
  'FL-111': { run: async (ctx) => maintain(ctx, 'IN', need(ctx, 'IN'), !!ctx.inputs.CO, 'Update') },
  'FL-112': { run: async (ctx) => approveMaintenance(ctx, 'IN', need(ctx, 'IN')) },
  'FL-113': { run: async (ctx) => maintain(ctx, 'IN', need(ctx, 'IN'), !!ctx.inputs.CO, 'Cancel') },
  'FL-114': { run: async (ctx) => approveMaintenance(ctx, 'IN', need(ctx, 'IN')) },
  // payment match with the iGFMAS stub's failure suffix (fl-data fl.py presets pay_query / pay_idd_fail)
  'FL-121': { run: async (ctx) => paymentMatchWith(ctx, ctx.inputs.CO ?? need(ctx, 'PO'), 'Test Payment MM516FAIL') },
  'FL-122': { run: async (ctx) => paymentMatchWith(ctx, ctx.inputs.CO ?? need(ctx, 'PO'), 'Test Payment MM506FAIL') },
  // SM new MOF registration: the REG chain stages (support/modules/sm/registration.ts, passed SIT 2026-11-18)
  'SM-001': {
    selfLogin: true,
    run: async (ctx) => {
      const c = { page: ctx.page, env: ctx.env, evidence: ctx.evidence };
      // A rerun continues the latest account when it is registered but its application is not declared yet
      // (2026-11-24: a rerun of SM-001 must not register a second supplier while KN-24112026-0035 is half done)
      const last = loadAccounts().filter((x) => x.env === ctx.env.name).at(-1);
      const has = (w: string) => !!last?.notes?.some((n) => n.includes(w));
      if (last && has('first login OK') && !has('declared')) ctx.log(`continuing account ${last.username} (${last.companyName}${last.applicationNo ? `, draft ${last.applicationNo}` : ''}): already registered and logged in`);
      else await reg001(c);
      const ap = await reg002(c, { stopBeforeDeclare: true });
      return { outputs: { AP: ap }, messages: [`Application ${ap} saved (draft)`] };
    },
  },
  'SM-002': {
    selfLogin: true,
    run: async (ctx) => {
      const c = { page: ctx.page, env: ctx.env, evidence: ctx.evidence };
      // A renewal (KR/JR) declares its own draft and pays the processing fee; a new registration runs REG-002
      if (ctx.inputs.AP && /^[KJ]R-/.test(ctx.inputs.AP)) return { messages: [await declareAppl(c, ctx.inputs.AP, { payFee: true })] };
      return { messages: [`Application ${await reg002(c)} declared, processing fee paid`] };
    },
  },
  'SM-005': { selfLogin: true, run: smOfficer },
  'SM-006': { selfLogin: true, run: smOfficer },
  'SM-011': { selfLogin: true, run: smOfficer },
  'SM-013': { selfLogin: true, run: smOfficer },
  // Update MOF Profile of our registered supplier (support/modules/sm/application.ts)
  'SM-022': { selfLogin: true, run: async (ctx) => { const c = { page: ctx.page, env: ctx.env, evidence: ctx.evidence }; const ap = await createUpdateDraft(c); return { outputs: { AP: ap }, messages: [`Update MOF Profile ${ap} drafted`] }; } },
  'SM-004': { selfLogin: true, run: async (ctx) => ({ messages: [await declareAppl({ page: ctx.page, env: ctx.env, evidence: ctx.evidence }, need(ctx, 'AP'))] }) },
  'SM-031': { selfLogin: true, run: async (ctx) => { const kc = await cancelMof({ page: ctx.page, env: ctx.env, evidence: ctx.evidence }); return { outputs: { AP: kc }, messages: [`Cancel MOF Account ${kc} submitted`] }; } },
  'SM-032': { selfLogin: true, run: smOfficer },
  'SM-024': { selfLogin: true, run: async (ctx) => { const ap = await createRenewalDraft({ page: ctx.page, env: ctx.env, evidence: ctx.evidence }); return { outputs: { AP: ap }, messages: [`Renewal ${ap} drafted`] }; } },
  'SM-012': {
    selfLogin: true,
    run: async (ctx) => {
      const ap = ctx.inputs.AP;
      const supplier = ap && !/^[KJ]N-/.test(ap) ? await supplierOfAppl(ctx.env, ap) : undefined;
      return { messages: [`Virtual certificate ${(await reg004({ page: ctx.page, env: ctx.env, evidence: ctx.evidence }, { docNo: ap, supplier })) || 'shown'}`] };
    },
  },
  // PM Access Application (public form, BPM approver pool, e-mail activation) — built from the SIT screens 2026-11-24
  'PM-001': { selfLogin: true, run: async (ctx) => { const r = await submitAccessApplication(ctx.page, ctx.baseURL, { companyProfile: true, marketResearch: false }, ctx.log); return { outputs: { AA: r.appl }, messages: r.messages }; } },
  'PM-002': { selfLogin: true, run: async (ctx) => { const r = await submitAccessApplication(ctx.page, ctx.baseURL, { companyProfile: false, marketResearch: true }, ctx.log); return { outputs: { AA: r.appl }, messages: r.messages }; } },
  'PM-011': { selfLogin: true, run: async (ctx) => decideAccess(ctx, need(ctx, 'AA'), 'CP', 'approve') },
  'PM-012': { selfLogin: true, run: async (ctx) => decideAccess(ctx, need(ctx, 'AA'), 'MR', 'approve') },
  'PM-031': { selfLogin: true, run: async (ctx) => decideAccess(ctx, need(ctx, 'AA'), 'CP', 'reject') },
  'PM-032': { selfLogin: true, run: async (ctx) => decideAccess(ctx, need(ctx, 'AA'), 'MR', 'reject') },
  'PM-021': { selfLogin: true, run: async (ctx) => activateAccess(ctx.page, need(ctx, 'AA'), ctx.log) },
  'PM-022': { selfLogin: true, run: async (ctx) => activateAccess(ctx.page, need(ctx, 'AA'), ctx.log) },
  'QT-001': {
    loginAs: QT_SIT.users.DESK_OFFICER,
    run: async (ctx) => {
      const title = `${process.env.QA_QT_TITLE ?? 'QA AUTO QT'} ${new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 16).replace('T', ' ')}`;
      const r = await createDraft(ctx, title);
      return { outputs: { QT: r.QT }, messages: r.messages };
    },
  },
  // QT for a CENTRAL contract (contract type Central): needed for Treasury Circular (PP) CQ/PQ, whose Contract List
  // offers central contracts only (2026-11-30)
  'QT-001C': {
    loginAs: QT_SIT.users.DESK_OFFICER,
    run: async (ctx) => {
      const title = `${process.env.QA_QT_TITLE ?? 'QA AUTO QT CENTRAL'} ${new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 16).replace('T', ' ')}`;
      const r = await createDraft(ctx, title, { contractType: 'Central' });
      return { outputs: { QT: r.QT }, messages: r.messages };
    },
  },
  'QT-002': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => completeAndSubmit(ctx, need(ctx, 'QT')) },
  'QT-003': { loginAs: QT_SIT.users.COMMITTEE_APPROVER, run: async (ctx) => approveTask(ctx, need(ctx, 'QT')) },
  'QT-004': { loginAs: QT_SIT.users.SC_SECRETARY, run: async (ctx) => prepareSpec(ctx, need(ctx, 'QT')) },
  // 60025: every Specification Committee member endorses, each as themselves (ngep-runner endorseAll)
  'QT-005': { loginAs: QT_SIT.users.SC_MEMBER1, run: async (ctx) => endorseSpec(ctx) },
  'QT-007': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => prepareDocuments(ctx, need(ctx, 'QT'), { openFor: qtOpenFor('All') }) },
  // No BPK: Open For = Bumiputera (SC_QT.OPEN_FOR = B, as QT260000000004373) instead of All (A → BPK approval 60030)
  'QT-107': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => prepareDocuments(ctx, need(ctx, 'QT'), { openFor: qtOpenFor(/Bumi/i) }) },
  'QT-008': { loginAs: QT_SIT.users.BPK_APPROVER, run: async (ctx) => bpkApprove(ctx, need(ctx, 'QT')) },
  'QT-009': { loginAs: QT_SIT.users.PUBLICATION_APPROVER, run: async (ctx) => approveTask(ctx, need(ctx, 'QT')) },
  // 60030 → 60031: BPK Approves AFTER the notice publish date has come (SIT: QT260000000004614 published 30/11, approved
  // 30/11 15:14 → 60031; QT260000000004707 published 5/12, approved 6/12 → 60031; approved before the date → 60005).
  // Refused before anything is done while the publish date is still ahead. The BPK decisions are Approved | Rejected | Revised.
  'QT-WIP-RESCHED': {
    loginAs: QT_SIT.users.BPK_APPROVER,
    run: async (ctx) => {
      const qt = need(ctx, 'QT');
      const due = sitQuery(`select case when publish_date <= sysdate then 'due' else to_char(publish_date, 'DD/MM/YYYY HH24:MI') end from ngep_sit.sc_qt where qt_no = '${qt}'`)[0]?.[0];
      if (due !== 'due') throw new Error(`${qt}: publish date ${due ?? '?'} has not come yet; BPK approval now would give 60005, not 60031 (nothing done)`);
      return bpkApprove(ctx, qt);
    },
  },
  'QT-108': { loginAs: QT_SIT.users.BPK_APPROVER, run: async (ctx) => bpkApprove(ctx, need(ctx, 'QT'), /Revis|Kaji Semula|Return/i) },
  'QT-109': { loginAs: QT_SIT.users.PUBLICATION_APPROVER, run: async (ctx) => reviseTask(ctx, need(ctx, 'QT')) },
  // 60007 → 60009: Technical Support publishes the notice now (instead of waiting for the publish date)
  'QT-010': { loginAs: QT_SIT.users.TECH_SUPPORT, run: async (ctx) => techAction(ctx, need(ctx, 'QT'), 'Publish') },
  // 60009 → 60022: the QT suppliers submit proposals, then Technical Support closes the QT
  'QT-011': {
    loginAs: QT_SIT.suppliers[0],
    run: async (ctx) => {
      const qt = need(ctx, 'QT');
      const messages: string[] = [];
      let submitted = 0;
      for (const [i, user] of QT_SIT.suppliers.entries()) {
        // resume safety: a supplier whose proposal is already submitted (SIT DB) is not asked to submit again
        if (/^QT\d{12,15}$/.test(qt) && /^[\w.@-]+$/.test(String(user)) && Number(sitQuery(`select count(*) from ngep_sit.sc_qt_proposal p
            join ngep_sit.sc_qt_supplier s on s.qt_supplier_id = p.qt_supplier_id join ngep_sit.sc_qt q on q.qt_id = s.qt_id
            join ngep_sit.pm_user_org o on o.org_profile_id = s.supplier_id and o.record_status = 1 join ngep_sit.pm_user u on u.user_id = o.user_id
            where q.qt_no = '${qt}' and p.is_submitted = 1 and upper(u.login_id) = '${String(user).toUpperCase()}'`)[0]?.[0] ?? 0) > 0) {
          submitted++;
          ctx.log(`supplier ${user} already submitted (SIT DB): skipped`);
          continue;
        }
        if (i > 0) await ctx.as(user);
        try {
          messages.push(...(await submitProposal(ctx, qt)));
          submitted++;
          ctx.log(`supplier ${user} submitted`);
        } catch (e) {
          ctx.log(`supplier ${user} skipped: ${String((e as Error).message).slice(0, 160)}`);
        }
      }
      if (!submitted) throw new Error(`No supplier could submit a proposal for ${qt}; not closing`);
      // suppliers named for the set (QA_QT_SUPPLIERS, user 2026-12-28: every QT gets both proposals): closing cannot be undone
      if (process.env.QA_QT_SUPPLIERS && submitted < QT_SIT.suppliers.length) throw new Error(`${qt}: only ${submitted} of ${QT_SIT.suppliers.length} named suppliers submitted a proposal; not closing`);
      await ctx.as(QT_SIT.users.TECH_SUPPORT);
      messages.push(...(await techAction(ctx, qt, 'Close')).messages);
      return { messages };
    },
  },
  // 60022 → 60023: evaluation tasks (committees, meetings, OC/TEC/FEC evaluation) by their BPM assignees, each step up to its checkpoint
  'QT-012': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT', statusId: 60010 }) },
  'QT-013': { loginAs: QT_SIT.users.OC_SECRETARY, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:OC', statusId: 62004 }) },
  'QT-014': { loginAs: QT_SIT.users.TEC_CHAIR, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:TEC', statusId: 62105 }) },
  'QT-015': { loginAs: QT_SIT.users.FEC_CHAIR, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT', statusId: 60023 }) },
  // Supplier Finalization (SF): Consolidate Report → FC meeting → finalize → endorse ×n → sign off → 62213 Pending LOI Preparation
  'QT-016': { loginAs: QT_SIT.users.FEC_CHAIR, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:SF', statusId: 62213 }) },
  'QT-016C': { loginAs: QT_SIT.users.FEC_CHAIR, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:SF', statusId: 62228 }) },
  // central-contract QT: MOF Finalization (730205016543 on the reference QT260000000004535), exploration first
  // the BPM group depends on the PTJ: 52010700 goes to the MOF Desk Officers of Bahagian Perolehan Kerajaan (SIT 2026-12-29): QA_MOF_OFFICER
  'QT-016M': { loginAs: process.env.QA_MOF_OFFICER || '730205016543', run: async (ctx) => mofFinalization(ctx, need(ctx, 'QT')) },
  // WIP data prep (pack of 2026-12-16): stop exactly at a status inside the evaluation / finalization / LOI stages
  // 1 tier only (EC instead of OC/TEC/FEC): committee formation → evaluation → endorsements, stop before the chair signs off
  'QT-WIP-EC': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:EC', statusId: 62054 }) },
  ...Object.fromEntries(WIP_STOPS.map(([wf, id]) => [`QT-WIP-${id}`, { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx: ModuleCtx) => ecPhase(ctx, need(ctx, 'QT'), { kind: `QT:${wf}`, statusId: id }) }])),
  // the next evaluation committee (OC / EC / TEC / FEC) is formed and approved; SIT opens its evaluation 5 minutes later
  'QT-WIP-CMT': {
    loginAs: QT_SIT.users.DESK_OFFICER,
    run: async (ctx) => {
      const qt = need(ctx, 'QT');
      // the previous committee is also at 60202: wait for the new formation (60200) to open before looking for "approved"
      for (let i = 0; i < 24 && currentStatus('QT:CMT', qt)?.statusId === 60202; i++) await ctx.page.waitForTimeout(5000);
      if (currentStatus('QT:CMT', qt)?.statusId === 60202) throw new Error(`${qt}: no new committee formation opened (CMT still 60202); nothing done`);
      return ecPhase(ctx, qt, { kind: 'QT:CMT', statusId: 60202 });
    },
  },
  // WIP pack V4: revisions (taskOn: the task's assignee presses the button; the button must be there, or nothing is pressed)
  'QT-RV-CMT': { selfLogin: true, run: async (ctx) => taskOn(ctx, need(ctx, 'QT'), /^Approve Committee$/, 'Revise', RV) },
  'QT-RS-CMT': { selfLogin: true, run: async (ctx) => taskOn(ctx, need(ctx, 'QT'), /^Revise Committee$/, 'Submit', RS, { remark: 'Revised (QA automation)' }) },
  'QT-RV-SPEC': { selfLogin: true, run: async (ctx) => taskOn(ctx, need(ctx, 'QT'), /Endorse|Scoring|Spec/i, 'Revise', RV, { tab: 'Specification Endorsement Status' }) },
  'QT-RV-OC': { selfLogin: true, run: async (ctx) => taskOn(ctx, need(ctx, 'QT'), /^Endorse OC Evaluation$/, 'Revise', RV, { next: true }) },
  'QT-RV-TEC': { selfLogin: true, run: async (ctx) => taskOn(ctx, need(ctx, 'QT'), /^Endorse TEC Evaluation$/, 'Revise', RV, { next: true }) },
  'QT-RV-FEC': { selfLogin: true, run: async (ctx) => taskOn(ctx, need(ctx, 'QT'), /^Endorse FEC Evaluation$/, 'Revise', RV, { next: true }) },
  'QT-RV-FC': { selfLogin: true, run: async (ctx) => taskOn(ctx, need(ctx, 'QT'), /^Endorse FC Selection$/, 'Revise', RV, { next: true, tab: 'Meeting Decision' }) },
  'QT-RV-LOI': { selfLogin: true, run: async (ctx) => taskOn(ctx, loiOf(need(ctx, 'QT')), /^Approve LOI$/, 'Revise', RV) },
  'QT-RS-LOI': { selfLogin: true, run: async (ctx) => taskOn(ctx, loiOf(need(ctx, 'QT')), /^Revise LOI$/, 'Submit', RS, { remark: 'Revised (QA automation)' }) },
  'QT-RV-LOA': { selfLogin: true, run: async (ctx) => taskOn(ctx, loaOf(need(ctx, 'QT')), /^Approve LOA$/, 'Revise', RV) },
  'QT-RS-LOA': { selfLogin: true, run: async (ctx) => taskOn(ctx, loaOf(need(ctx, 'QT')), /^Revise LOA$/, 'Submit', RS, { remark: 'Revised (QA automation)' }) },
  'QT-WIP-CANCEL': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => requestCancellation(ctx, need(ctx, 'QT')) },
  // a QT with a Briefing / Site Visit: publishing gives 60008 Pending Briefing / Site Visit Registration
  'QT-WIP-BSV': { loginAs: QT_SIT.users.TECH_SUPPORT, run: async (ctx) => techAction(ctx, need(ctx, 'QT'), 'Publish') },
  'QT-LOA-SAVE': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => prepareLoa(ctx, need(ctx, 'QT'), true) },
  'QT-WIP-FEC': { loginAs: QT_SIT.users.FEC_CHAIR, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:FEC', statusId: 62151 }) },
  'QT-WIP-SF': { loginAs: QT_SIT.users.FEC_CHAIR, run: async (ctx) => ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:SF', statusId: 62201 }) },
  // FC decision with Supplier Finalization Method "Bidding" → SF 62204 Pending Bidding Coordination
  'QT-WIP-BID': {
    loginAs: QT_SIT.users.FEC_CHAIR,
    run: async (ctx) => {
      process.env.QA_FC_METHOD = 'Bidding';
      try {
        return await ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:SF', statusId: 62204 });
      } finally {
        delete process.env.QA_FC_METHOD;
      }
    },
  },
  // FC decision with Supplier Finalization Method "Multiple Loi" → SF 62213 (LOIs to every qualified supplier; WIP 060)
  'QT-WIP-MLOI': {
    loginAs: QT_SIT.users.FEC_CHAIR,
    run: async (ctx) => {
      process.env.QA_FC_METHOD = 'Multiple Loi';
      try {
        return await ecPhase(ctx, need(ctx, 'QT'), { kind: 'QT:SF', statusId: 62213 });
      } finally {
        delete process.env.QA_FC_METHOD;
      }
    },
  },
  // SF 62213 after Multiple Loi → an LOI per supplier (prepare, approve if asked, accept, negotiate) → SF 62209 (WIP 060)
  'QT-WIP-MLOI2': {
    selfLogin: true,
    run: async (ctx) => multipleLoi(ctx, need(ctx, 'QT'), QT_SIT.users.DESK_OFFICER, async (u) => !!(await loadPasswordFor(ctx.env.name, u))),
  },
  // SF 62204 → task "Create Bidding Details" (FC secretary): bidding schedule → SF 62205, bid schedule 63350 (050, 2026-12-20)
  'QT-WIP-BIDSCHED': { selfLogin: true, run: async (ctx) => createBiddingDetails(ctx, need(ctx, 'QT')) },
  // SF 62205 + bid 63350 → Bidding Management → Cancel Bid (SC secretary of the PTJ) → BD 63354, QT 60017 (WIP 075, 2026-12-23)
  'QT-WIP-BIDCANCEL': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx: ModuleCtx) => cancelBidding(ctx, need(ctx, 'QT')) },
  // Specification Maintenance (SE): the secretary submits it → 63551; every member endorses → 63552 (SIT QT4712, 2026-12-07)
  'QT-WIP-SE': { loginAs: QT_SIT.users.SC_SECRETARY, run: async (ctx) => submitSpecMaintenance(ctx, need(ctx, 'QT')) },
  'QT-WIP-SE2': { loginAs: QT_SIT.users.SC_MEMBER1, run: async (ctx) => endorseSpec(ctx) },
  'QT-WIP-LOI': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => prepareLoi(ctx, need(ctx, 'QT'), true) },
  'QT-017': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => prepareLoi(ctx, need(ctx, 'QT')) },
  'QT-018': { selfLogin: true, run: async (ctx) => approveLoi(ctx, need(ctx, 'QT')) },
  'QT-019': { selfLogin: true, run: async (ctx) => acceptLoi(ctx, need(ctx, 'QT'), async (u) => !!(await loadPasswordFor(ctx.env.name, u))) },
  'QT-020': { selfLogin: true, run: async (ctx) => negotiateLoi(ctx, need(ctx, 'QT')) },
  'QT-021': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => prepareLoa(ctx, need(ctx, 'QT')) },
  // CT Amendment With Supplement (FA): Contract Administrator = account of KAT-040 (registry login)
  // CT maintenance: suspension (FS)
  'CT-201': { run: async (ctx) => suspendContract(ctx, need(ctx, 'CT')) },
  'CT-202': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FS', 'Approve', 53050) },
  'CT-203': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FS', 'Revise', 53050) },
  'CT-204': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FS', 'Submit', 53100) },
  'CT-205': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FS', 'Approve', 53150) },
  'CT-206': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FS', 'Reject', 53050) },
  // CT maintenance: termination (FT)
  'CT-211': { run: async (ctx) => terminateContract(ctx, need(ctx, 'CT')) },
  'CT-214': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FT', 'Revise', 52050) },
  'CT-215': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FT', 'Submit', 52100) },
  'CT-216': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FT', 'Approve', 52150) },
  'CT-213': { run: async (ctx) => recordTerminationNotice(ctx, need(ctx, 'CT')) },
  // CT maintenance: Amendment Without Supplement (FW)
  'CT-221': { run: async (ctx) => updateFulfilmentDetails(ctx, need(ctx, 'CT')) },
  'CT-222': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FW', 'Approve', 54550) },
  'CT-223': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FW', 'Revise', 54550) },
  'CT-224': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FW', 'Submit', 54600) },
  'CT-225': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FW', 'Approve', 54650) },
  'CT-226': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FW', 'Reject', 54550) },
  // CT maintenance: Notification Setting (NT)
  'CT-231': { run: async (ctx) => updateNotificationSetting(ctx, need(ctx, 'CT')) },
  'CT-232': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'NT', 'Approve', 54860, 'Notification Settings') },
  'CT-233': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'NT', 'Revise', 54860, 'Notification Settings') },
  'CT-234': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'NT', 'Submit', 54870, 'Notification Settings') },
  'CT-235': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'NT', 'Approve', 54880, 'Notification Settings') },
  'CT-236': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'NT', 'Reject', 54860, 'Notification Settings') },
  // CT maintenance: designation of contract administrator (RA) / removal (XA)
  'CT-241': { run: async (ctx) => requestContractAdmin(ctx, need(ctx, 'CT')) },
  'CT-242': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'RA', 'Approve', 59150) },
  'CT-246': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'RA', 'Reject', 59150) },
  // the designated administrator of CT-241 (870926145529 Adi Firdaus, the first officer offered after Harun Din)
  'CT-243': { loginAs: '870926145529', run: async (ctx) => removeContractAdmin(ctx, need(ctx, 'CT')) },
  'CT-244': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'XA', 'Approve', 59160) },
  'CT-247': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'XA', 'Reject', 59160) },
  // CT factoring (RF / UF / XF): requested by the supplier of the contract (FIRST ALLIED for the QT contract)
  'CT-251': { loginAs: 'firstallied1234', run: async (ctx) => requestFactoring(ctx, need(ctx, 'CT')) },
  'CT-252': { run: async (ctx) => ackFactoring(ctx, need(ctx, 'CT'), 'Acknowledge') },
  'CT-256': { run: async (ctx) => ackFactoring(ctx, need(ctx, 'CT'), 'Reject') },
  // Endorse RF: the approver chosen at Ack RF (Hashmuddin Bin Mohammad = 580401035583); task keyed on the LA number
  'CT-253': { loginAs: '580401035583', run: async (ctx) => endorseFactoring(ctx, need(ctx, 'CT'), 'RF', 'Approve', 55100) },
  'CT-257': { loginAs: '580401035583', run: async (ctx) => endorseFactoring(ctx, need(ctx, 'CT'), 'RF', 'Reject', 55100) },
  // bank account change (CB): requested by the supplier
  'CT-281': { loginAs: 'firstallied1234', run: async (ctx) => requestBankChange(ctx, need(ctx, 'CT')) },
  'CT-282': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'CB', 'Acknowledge', 55550) },
  // contract owner management (COM) by the contract owner officer of the PTJ (580401035583 offered the option). The
  // current PTJ is not offered, so COM moves the contract: run on a TERMINATED sandbox only (user 2026-11-29)
  'CT-291': { loginAs: '580401035583', run: async (ctx) => contractOwner(ctx, need(ctx, 'CT'), '24010103') },
  // Treasury Circular (PP): created by the contract administrator (KAT-040 account), reviewed by 000011112222 (Dahlia Omar)
  ...circularSteps('CQ', 300),
  // PQ (central panel, no contract): the same steps, statuses + 100 (58100..58190), ids CT-401..420 (2026-12-02)
  ...circularSteps('PQ', 400),
  // factoring UF
  'CT-261': { loginAs: 'firstallied1234', run: async (ctx) => changeFactoring(ctx, need(ctx, 'CT'), 'UF') },
  'CT-262': { run: async (ctx) => ackFactoring(ctx, need(ctx, 'CT'), 'Acknowledge', 'UF') },
  'CT-263': { loginAs: '580401035583', run: async (ctx) => endorseFactoring(ctx, need(ctx, 'CT'), 'UF', 'Approve', 55900) },
  'CT-266': { run: async (ctx) => ackFactoring(ctx, need(ctx, 'CT'), 'Reject', 'UF') },
  'CT-267': { loginAs: '580401035583', run: async (ctx) => endorseFactoring(ctx, need(ctx, 'CT'), 'UF', 'Reject', 55900) },
  // factoring XF
  'CT-271': { loginAs: 'firstallied1234', run: async (ctx) => changeFactoring(ctx, need(ctx, 'CT'), 'XF') },
  'CT-272': { run: async (ctx) => ackFactoring(ctx, need(ctx, 'CT'), 'Acknowledge', 'XF') },
  'CT-273': { loginAs: '580401035583', run: async (ctx) => endorseFactoring(ctx, need(ctx, 'CT'), 'XF', 'Approve', 55300) },
  'CT-276': { run: async (ctx) => ackFactoring(ctx, need(ctx, 'CT'), 'Reject', 'XF') },
  'CT-277': { loginAs: '580401035583', run: async (ctx) => endorseFactoring(ctx, need(ctx, 'CT'), 'XF', 'Reject', 55300) },
  'CT-101': { run: async (ctx) => createFa(ctx, need(ctx, 'CT'), process.env.QA_FA_TYPES ? { types: process.env.QA_FA_TYPES.split(',') } : {}) },
  // CM code requests (support/modules/cm/code-request.ts, 2026-12-02)
  'CM-001': { selfLogin: true, run: async (ctx) => (process.env.QA_CM_PROBE === '1' ? probeCatalogue(ctx) : requestItemCode(ctx)) },
  'CM-002': { selfLogin: true, run: async (ctx) => reviewItemCode(ctx, need(ctx, 'RC'), 'Reject', false) },
  'CM-003': { selfLogin: true, run: async (ctx) => reviewItemCode(ctx, need(ctx, 'RC'), 'Recommend To Supplier', true) },
  'CM-004': { selfLogin: true, run: async (ctx) => reviewItemCode(ctx, need(ctx, 'RC'), 'Submit', true) },
  'CM-005': { selfLogin: true, run: async (ctx) => reviewItemCode(ctx, need(ctx, 'RC'), 'Submit', false) },
  'CM-006': { selfLogin: true, run: async (ctx) => createTemporaryCode(ctx, need(ctx, 'RC')) },
  'CM-007': { selfLogin: true, run: async (ctx) => ackNotification(ctx, need(ctx, 'RC'), 'CU') },
  'CM-017': { selfLogin: true, run: async (ctx) => ackNotification(ctx, need(ctx, 'RC'), 'CE') },
  'CM-011': { selfLogin: true, run: async (ctx) => requestExtensionCode(ctx) },
  'CM-012': { selfLogin: true, run: async (ctx) => extensionTask(ctx, need(ctx, 'RC'), 'Reject', 15001) },
  'CM-013': { selfLogin: true, run: async (ctx) => extensionTask(ctx, need(ctx, 'RC'), 'Recommend To Supplier', 15001, true) },
  'CM-014': { selfLogin: true, run: async (ctx) => extensionTask(ctx, need(ctx, 'RC'), 'Submit', 15001) },
  'CM-015': { selfLogin: true, run: async (ctx) => extensionTask(ctx, need(ctx, 'RC'), 'Revise', 15004) },
  'CM-016': { selfLogin: true, run: async (ctx) => extensionTask(ctx, need(ctx, 'RC'), 'Reject', 15008) },
  'CM-018': { selfLogin: true, run: async (ctx) => extensionTask(ctx, need(ctx, 'RC'), 'Endorse and Publish', 15004) },
  'CM-099': { selfLogin: true, run: async (ctx) => probeReview(ctx, need(ctx, 'RC')) },
  'CT-112': { run: async (ctx) => createFa(ctx, need(ctx, 'CT'), { types: ['Change contract extension'] }) },
  // CT: Fulfilment Details Update (FU) after an extension FA on a bonded contract (2026-12-02)
  'CT-131': { run: async (ctx) => updateFulfilmentBond(ctx, need(ctx, 'CT')) },
  'CT-132': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FU', 'Approve', 54050, 'Approver Settings', undefined, /Fulfilment Details/i) },
  'CT-133': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FU', 'Revise', 54050, 'Approver Settings', undefined, /Fulfilment Details/i) },
  'CT-134': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FU', 'Submit', 54100, 'Approver Settings', undefined, /Fulfilment Details/i) },
  'CT-135': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FU', 'Approve', 54150, 'Approver Settings', undefined, /Fulfilment Details/i) },
  'CT-136': { run: async (ctx) => ctTaskAction(ctx, need(ctx, 'CT'), 'FU', 'Reject', 54050, 'Approver Settings', undefined, /Fulfilment Details/i) },
  'CT-137': { run: async (ctx) => updateFulfilmentBond(ctx, need(ctx, 'CT'), true) },
  'CT-138': { run: async (ctx) => cancelFulfilmentDraft(ctx, need(ctx, 'CT')) },
  // UI backlog CT drafts 2026-12-14: Save → "Pending … Submission", Cancel → "… Cancelled" (support/modules/ct/drafts.ts)
  'CT-DRAFT-FS': { run: async (ctx) => ctSaveDraft(ctx, need(ctx, 'CT'), 'FS') },
  'CT-DRAFT-FS-CANCEL': { run: async (ctx) => ctCancelDraft(ctx, need(ctx, 'CT'), 'FS') },
  'CT-DRAFT-FT': { run: async (ctx) => ctSaveDraft(ctx, need(ctx, 'CT'), 'FT') },
  'CT-DRAFT-FT-CANCEL': { run: async (ctx) => ctCancelDraft(ctx, need(ctx, 'CT'), 'FT') },
  'CT-DRAFT-FW': { run: async (ctx) => ctSaveDraft(ctx, need(ctx, 'CT'), 'FW') },
  'CT-DRAFT-FW-CANCEL': { run: async (ctx) => ctCancelDraft(ctx, need(ctx, 'CT'), 'FW') },
  'CT-DRAFT-NT': { run: async (ctx) => ctSaveDraft(ctx, need(ctx, 'CT'), 'NT') },
  'CT-DRAFT-NT-CANCEL': { run: async (ctx) => ctCancelDraft(ctx, need(ctx, 'CT'), 'NT') },
  // the contract owner removes / designates the administrator itself: no approval, straight to completed (UI backlog CT/XA 59310, CT/RA 59301)
  'CT-XA-OWNER': { loginAs: '580401035583', run: async (ctx) => removeContractAdmin(ctx, need(ctx, 'CT'), 59310) },
  'CT-RA-OWNER': { loginAs: '580401035583', run: async (ctx) => requestContractAdmin(ctx, need(ctx, 'CT'), '', 'Submit', 59301) },
  'CT-DRAFT-RA': { run: async (ctx) => ctSaveDraft(ctx, need(ctx, 'CT'), 'RA') },
  'CT-DRAFT-RA-CANCEL': { run: async (ctx) => ctCancelDraft(ctx, need(ctx, 'CT'), 'RA') },
  'CT-DRAFT-XA': { loginAs: '870926145529', run: async (ctx) => ctSaveDraft(ctx, need(ctx, 'CT'), 'XA') },
  'CT-DRAFT-XA-CANCEL': { loginAs: '870926145529', run: async (ctx) => ctCancelDraft(ctx, need(ctx, 'CT'), 'XA') },
  'CT-DRAFT-COM': { loginAs: '580401035583', run: async (ctx) => ctSaveDraft(ctx, need(ctx, 'CT'), 'COM') },
  'CT-DRAFT-COM-CANCEL': { loginAs: '580401035583', run: async (ctx) => ctCancelDraft(ctx, need(ctx, 'CT'), 'COM') },
  'CT-102': { run: async (ctx) => faTaskAction(ctx, need(ctx, 'CT'), 'Approve', 51050) },
  'CT-103': { run: async (ctx) => confirmFaMeeting(ctx, need(ctx, 'CT')) },
  'CT-104': { run: async (ctx) => updateFaResult(ctx, need(ctx, 'CT')) },
  'CT-105': { selfLogin: true, run: async (ctx) => signOffFa(ctx, need(ctx, 'CT')) },
  'CT-106': { run: async (ctx) => faTaskAction(ctx, need(ctx, 'CT'), 'Acknowledge', 51320) },
  'CT-107': { run: async (ctx) => prepareSupplementalLetter(ctx, need(ctx, 'CT')) },
  'CT-108': { selfLogin: true, run: async (ctx) => ackFaSupplier(ctx, need(ctx, 'CT')) },
  'CT-109': { run: async (ctx) => faTaskAction(ctx, need(ctx, 'CT'), 'Acknowledge', 51500) },
  'CT-110': { run: async (ctx) => createSa(ctx, need(ctx, 'CT')) },
  'CT-111': { run: async (ctx) => approveSa(ctx, need(ctx, 'CT')) },
  'QT-024': { loginAs: QT_SIT.users.DESK_OFFICER, run: async (ctx) => loiNotRequired(ctx, need(ctx, 'QT')) },
  // QT LOA that SIT routes to "Approve LOA" (62501), e.g. LA260000000004244 (2026-11-25); skipped at any other status
  'QT-025': { run: async (ctx) => approveTask(ctx, need(ctx, 'LA')) },
  'QT-022': { selfLogin: true, run: async (ctx) => acceptLoa(ctx, need(ctx, 'QT')) },
  'QT-023': { selfLogin: true, run: async (ctx) => verifyLoa(ctx, need(ctx, 'QT')) },
  'QT-006': { loginAs: QT_SIT.users.SC_CHAIR, run: async (ctx) => approveTask(ctx, need(ctx, 'QT'), { button: 'Sign Off', remark: 'Signed off (QA automation)' }) },
};
