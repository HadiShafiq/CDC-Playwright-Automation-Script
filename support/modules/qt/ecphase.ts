import path from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { getEnv } from '../../../config/environments';
import { openTasks } from '../../core/bpm-tasks';
import { currentStatus } from '../../core/doc-status';
import { sitQuery } from '../../core/sit-db';
import { clickButton, openTab, pageMessages, pfIdle, pfSelect, pressAndConfirm, settledEval } from './pf';
import { addCommitteeMember, QT_SIT, type StageCtx } from './stages';
import { ssoLogout } from '../../mof/sso';
import { openTask } from './tasklist';

const clean = (t: string) => t.replace(/\s+/g, ' ').trim();
const ENDORSEMENT_PDF = path.resolve(__dirname, '..', '..', '..', 'fixtures', 'files', 'File_pdf_for_testing.pdf');

/**
 * QT-012..015 (60022 → 60010 → OC/TEC/FEC → 60023): driven by the open BPM tasks, not the QT status, because several
 * tasks run under one status. Ported from ngep-runner stages/ecphase.mjs, evaluation.mjs and ecmeeting.mjs.
 * Each task is done by its BPM assignee (shared SIT officer password); the loop stops when the SIT DB shows the target.
 */
export interface EcCtx extends StageCtx {
  as: (user: string) => Promise<void>;
}

const back = async (page: Page) => {
  await clickButton(page, '<< Back');
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
};
const next = async (page: Page) => {
  await clickButton(page, 'Next');
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  return pageMessages(page);
};
const atEnd = (page: Page) => page.getByRole('button', { name: 'Next', exact: true }).isVisible().then((v) => !v).catch(() => true);
const onTab = (page: Page, label: string) => page.getByText(label, { exact: true }).first().isVisible().catch(() => false);

async function walk(page: Page, act: (p: Page) => Promise<void>) {
  for (let i = 0; i < 12 && !(await atEnd(page)); i++) {
    await act(page);
    const msgs = await next(page);
    if (msgs.length) throw new Error(msgs.join(' | '));
  }
}

async function markComply(page: Page, remark: string) {
  if (!(await page.getByRole('button', { name: 'Save', exact: true }).count())) return null;
  const sels = await settledEval(page, () => [...document.querySelectorAll('select')].filter((s) => !s.disabled && [...s.options].some((o) => o.text.trim() === 'Comply') && s.selectedOptions[0]?.text.trim() !== 'Comply').map((s) => s.id.replace(/_input$/, '')), undefined);
  for (const id of sels) await pfSelect(page, id, 'Comply');
  const tas = page.locator('textarea:visible:enabled');
  for (let i = 0; i < (await tas.count()); i++) if (!(await tas.nth(i).inputValue()).trim()) await tas.nth(i).fill(remark);
  await clickButton(page, 'Save');
  return (await pageMessages(page)).join(' ') || 'saved';
}

async function toWizard(page: Page, remark: string) {
  for (let k = 0; k < 4 && !(await page.getByRole('button', { name: 'Next', exact: true }).count()); k++) {
    await markComply(page, remark);
    if (!(await page.getByRole('button', { name: '<< Back' }).count())) break;
    await back(page);
  }
}

async function checkCompliance(page: Page, remark = 'Comply (QA automation)') {
  const out: (string | null)[] = [];
  await toWizard(page, remark);
  const actions = () => page.locator('button:visible').filter({ hasText: /^\s*(Check|View)\s*$/ });
  const n = await actions().count();
  for (let i = 0; i < n; i++) {
    const btn = actions().nth(i);
    if ((await btn.innerText()).trim() !== 'Check') continue;
    await btn.click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    const sup = () => page.locator('button:visible').filter({ hasText: /^\s*(Check|View)\s*$/ });
    const m = await sup().count();
    if (!m) out.push(await markComply(page, remark));
    for (let j = 0; j < m; j++) {
      await sup().nth(j).click();
      await page.waitForLoadState('networkidle').catch(() => {});
      await pfIdle(page);
      out.push(await markComply(page, remark));
      await back(page);
    }
    await back(page);
  }
  return out;
}

async function markAttendance(page: Page) {
  await page.getByText(/^\s*(Evaluation|Opening|Technical( Evaluation)?|Financial( Evaluation)?) Committee\s*$/).first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  const boxes = page.locator('tr:visible .ui-chkbox-box:not(.ui-state-active)');
  for (let n = await boxes.count(); n > 0; n--) {
    await boxes.first().click();
    await pfIdle(page);
  }
  await clickButton(page, 'Save');
  return pageMessages(page);
}

async function meetingDone(page: Page) {
  await page.getByText('Meeting Details', { exact: true }).first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  const ids = await page.evaluate(() => [...document.querySelectorAll('select')].filter((s) => [...s.options].some((o) => o.text.trim() === 'Done') && (s.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent).map((s) => s.id.replace(/_input$/, '')));
  for (const id of ids) await pfSelect(page, id, 'Done');
  await clickButton(page, 'Save');
  return pageMessages(page);
}

async function saveSpecScores(page: Page, remark = 'ok (QA automation)') {
  const out: string[] = [];
  const views = () => page.locator('button:visible').filter({ hasText: /^\s*(View|Check|Evaluate)\s*$/ });
  const pending = page.locator('button:visible').filter({ hasText: /^\s*(Check|Evaluate)\s*$/ });
  await ((await pending.count()) ? pending : views()).first().click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  const m = await views().count();
  for (let j = 0; j < m; j++) {
    await views().nth(j).click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    const save = page.getByRole('button', { name: 'Save', exact: true });
    if ((await save.count()) && (await save.isEnabled())) {
      const boxes = page.locator('input[type=text][id*="core"]:visible:enabled');
      for (let k = 0; k < (await boxes.count()); k++) if (!(await boxes.nth(k).inputValue()).trim()) await boxes.nth(k).fill('10');
      const ta = page.locator('textarea:visible:enabled, input[type=text]:visible:enabled').last();
      if ((await ta.count()) && !(await ta.inputValue()).trim()) await ta.fill(remark);
      await clickButton(page, 'Save');
      out.push((await pageMessages(page)).join(' ') || 'saved');
    }
    await back(page);
  }
  await back(page);
  return out;
}

const supplierCounts = (page: Page) =>
  settledEval(page, () => {
    const tables = [...document.querySelectorAll('table')].filter((t) => (t as HTMLElement).offsetWidth && t.tHead && /Supplier Code/.test(t.tHead.innerText));
    const n = (t?: HTMLTableElement) => (t ? [...t.tBodies[0].rows].filter((r) => !/No records found/.test((r as HTMLElement).innerText)).length : 0);
    return { passed: n(tables[0]), failed: n(tables[1]) };
  }, undefined);

async function assertSummary(page: Page, tab: string, expected: number, financial: boolean) {
  await openTab(page, tab);
  await pfIdle(page);
  const check = async (where: string) => {
    const c = await supplierCounts(page);
    if (financial && !c.passed && !c.failed) return `${where} empty (no financial-by-item result)`;
    if (c.passed !== expected || c.failed) throw new Error(`${where}: ${c.passed}/${expected} suppliers passed, ${c.failed} failed`);
    return `${where} ${c.passed}/${expected}`;
  };
  const id = await page.evaluate(() => [...document.querySelectorAll('select')].find((s) => [...s.options].some((o) => o.text.trim() === 'Item') && (s.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent)?.id.replace(/_input$/, '') ?? null);
  if (!id) return [await check('summary')];
  await pfSelect(page, id, 'Item');
  const items = async () => {
    await settledEval(page, () => {
      document.querySelectorAll('[data-pw-items]').forEach((e) => e.removeAttribute('data-pw-items'));
      [...document.querySelectorAll('table')].find((t) => (t as HTMLElement).offsetWidth && t.tHead && t.tHead.innerText.trim() === 'Item')?.setAttribute('data-pw-items', '1');
    }, undefined);
    return page.locator('table[data-pw-items="1"] > tbody > tr');
  };
  const out: string[] = [];
  for (let i = 0; i < (await (await items()).count()); i++) {
    const row = (await items()).nth(i);
    const name = (await row.innerText()).trim();
    await row.click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    out.push(await check(name.slice(0, 25)));
  }
  if (!out.length) throw new Error('summary lists no item');
  return out;
}

const submittedCount = (qt: string) =>
  Number(sitQuery(`select count(*) from ngep_sit.sc_qt_proposal p join ngep_sit.sc_qt_supplier s on s.qt_supplier_id = p.qt_supplier_id join ngep_sit.sc_qt q on q.qt_id = s.qt_id where q.qt_no = '${qt}' and p.is_submitted = 1`)[0]?.[0] ?? 0);
const pendingScores = (qt: string, category: number) =>
  Number(sitQuery(`select count(*) from ngep_sit.sc_qt_proposal_checklist pc join ngep_sit.sc_qt_checklist c on c.qt_checklist_id = pc.qt_checklist_id join ngep_sit.sc_qt_proposal p on p.qt_proposal_id = pc.qt_proposal_id join ngep_sit.sc_qt_supplier s on s.qt_supplier_id = p.qt_supplier_id join ngep_sit.sc_qt q on q.qt_id = s.qt_id where q.qt_no = '${qt}' and p.is_submitted = 1 and c.is_scoring_req = 1 and c.doc_category = ${category} and pc.eval_status_id <> 61601`)[0]?.[0] ?? 0);

async function finalizeEvaluation(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  log(`attendance: ${(await markAttendance(page)).join(' ')}`);
  log(`meeting: ${(await meetingDone(page)).join(' ')}`);
  const stage = async (p: Page) => ((await onTab(p, 'Technical (Item)')) ? 'technical' : (await onTab(p, 'Financial (Item)')) ? 'financial' : (await onTab(p, 'Technical')) && (await onTab(p, 'Financial')) ? 'compliance' : null);
  let seen = new Set<string>();
  await walk(page, async (p) => {
    const s = await stage(p);
    if (!s || seen.has(s)) return;
    seen.add(s);
    if (s === 'compliance') {
      for (const tab of ['Technical', 'Financial']) {
        await openTab(p, tab);
        log(`${tab.toLowerCase()} compliance: ${(await checkCompliance(p)).length} saved`);
      }
    } else if (pendingScores(qt, s === 'technical' ? 1 : 2)) log(`${s} scores: ${(await saveSpecScores(p)).join('; ')}`);
    else log(`${s} scores: all already saved (DB), skipped`);
  });
  const stages = seen;
  await openTask(page, ctx.baseURL, qt, log);
  const n = submittedCount(qt);
  const SUMMARY: Record<string, string> = { compliance: 'Summary', technical: 'Summary', financial: 'Financial Summary' };
  seen = new Set();
  await walk(page, async (p) => {
    const s = await stage(p);
    if (!s) return;
    const tab = s === 'financial' && !(await onTab(p, SUMMARY[s])) ? 'Summary' : SUMMARY[s];
    if (seen.has(s) || !(await onTab(p, tab))) return;
    seen.add(s);
    log(`${s} summary: ${(await assertSummary(p, tab, n, s === 'financial')).join('; ')}`);
  });
  if (!seen.size || seen.size < stages.size) throw new Error(`Summaries checked for ${[...seen].join(', ') || 'no stage'} of ${[...stages].join(', ') || 'none'}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Finalize not confirmed: ${msgs.join(' | ')}`);
}

async function endorseEvaluation(ctx: EcCtx, qt: string, button = 'Endorsement') {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  for (let i = 0; i < 12 && (await page.getByRole('button', { name: 'Next', exact: true }).isVisible().catch(() => false)); i++) {
    const msgs = await next(page);
    if (msgs.length) throw new Error(msgs.join(' | '));
  }
  const msgs = await pressAndConfirm(page, button, log);
  if (!msgs.some((m) => /success|endorsed|signed off|submitted/i.test(m))) throw new Error(`${button} not confirmed: ${msgs.join(' | ') || 'no message'}`);
}

async function coordinateMeeting(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  if (!(await settledEval(page, () => !!document.querySelector('[id$="meetingDatesb:calDate_input"]'), undefined))) await clickButton(page, 'Add');
  // A meeting sent by an earlier attempt stays as a read-only row and can be in the past now: SIT then refuses Submit with
  // ERR-760291 "At least 1 meeting need to be scheduled" (QT…5033 2026-12-24). Then Add a new row and fill that one.
  const dates = page.locator('[id$="meetingDatesb:calDate_input"]');
  const saved = (await dates.last().inputValue()).trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  const now = new Date();
  const past = !!saved && new Date(+saved[3], +saved[2] - 1, +saved[1]) < new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (past) {
    log(`meeting date ${saved![0]} is in the past: adding a new meeting row`);
    const n = await dates.count();
    await clickButton(page, 'Add');
    await page.waitForFunction((n) => document.querySelectorAll('[id$="meetingDatesb:calDate_input"]').length > n, n);
  }
  const date = dates.last();
  if (!(await date.inputValue()).trim()) {
    await date.locator('xpath=following-sibling::button[contains(@class, "ui-datepicker-trigger")]').click();
    const picker = page.locator('#ui-datepicker-div');
    await picker.waitFor({ state: 'visible' });
    const today = new Date().getDate();
    const days = picker.locator('td:not(.ui-datepicker-other-month):not(.ui-datepicker-unselectable):not(.ui-state-disabled) a');
    for (let i = 0; i < (await days.count()); i++) {
      if (Number((await days.nth(i).innerText()).trim()) >= today) {
        await days.nth(i).click();
        await pfIdle(page);
        break;
      }
    }
  }
  const lastId = (sel: string) => [...document.querySelectorAll(sel)].pop()?.id ?? '';
  const hr = await settledEval(page, lastId, 'select[id$="meetingDatesb:calHour"]');
  const mi = await settledEval(page, lastId, 'select[id$="meetingDatesb:calMin"]');
  await pfSelect(page, hr, '23');
  await pfSelect(page, mi, '30');
  // EC/OC/TEC meetings: input :0:locationId; the FC (Supplier Finalization) meeting has a Venue textarea (SIT 2026-11-25)
  // The Venue textarea of the SAME row as the date (a page-wide "last textarea" hits the Remarks box, QT…5033 2026-12-24)
  const v = (await page.locator('[id$=":0:locationId"]').count())
    ? page.locator('[id$=":0:locationId"]').first()
    : date.locator('xpath=ancestor::tr[.//textarea][1]//textarea').last();
  await v.waitFor({ timeout: 30_000 });
  if (!(await v.inputValue()).trim()) {
    await v.fill('Bilik Mesyuarat (QA automation)');
    await v.press('Tab');
    await pfIdle(page);
  }
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Meeting submit: ${msgs.join(' | ') || 'no message'}`);
}

const IC = /\b\d{12}\b/g;
async function deleteCommitteeMember(page: Page, ic: string, tab: string, log: (m: string) => void) {
  await openTab(page, tab);
  const cb = await page.evaluate((ic) => {
    const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && !x.closest('.ui-dialog') && /Identification No/.test(x.tHead?.innerText || ''));
    const r = t && [...t.tBodies[0].rows].find((x) => (x as HTMLElement).innerText.includes(ic));
    return r ? (r.querySelector('input[type=checkbox]') as HTMLElement).id.replace(/_input$/, '') : null;
  }, ic);
  if (!cb) return `${ic} not in committee`;
  await page.locator(`[id="${cb}"] .ui-chkbox-box`).click({ force: true });
  await pfIdle(page);
  log(`delete ${ic}: ${(await pressAndConfirm(page, 'Delete', log)).join(' ')}`);
  return `${ic} removed`;
}

async function assignCommittee(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  const ROLES = [/^Chair/i, /^Secret/i, /^Member/i, /^Member/i];
  for (const [tab, key] of [['Technical Evaluation Committee', 'TEC'], ['Financial Evaluation Committee', 'FEC'], ['Opening Committee', 'OC'], ['Evaluation Committee', 'EC'], ['Quotation Committee', 'QC'], ['Procurement Board', 'PB']] as const) {
    if (!(await onTab(page, tab))) continue;
    if (!QT_SIT.committees[key]) { log(`${tab}: no member list configured, left as SIT shows it`); continue; }
    await openTab(page, tab);
    if (!(await page.getByRole('button', { name: 'Delete', exact: true }).isVisible().catch(() => false))) continue; // approved: read-only
    let shown = '';
    for (let i = 0; i < 10 && !IC.test(shown); i++) {
      if (i) await page.waitForTimeout(1000);
      IC.lastIndex = 0;
      shown = await page.evaluate(() => [...document.querySelectorAll('table')].filter((t) => (t as HTMLElement).offsetWidth && !t.closest('.ui-dialog') && /Identification No/.test(t.tHead?.innerText || '')).map((t) => (t as HTMLElement).innerText).join(' '));
    }
    IC.lastIndex = 0;
    const want = QT_SIT.committees[key];
    for (const ic of new Set(shown.match(IC) || [])) if (!want.includes(ic)) log(`${tab}: ${await deleteCommitteeMember(page, ic, tab, log)}`);
    for (const [i, ic] of want.entries()) log(`${tab}: ${await addCommitteeMember(page, ic, ROLES[i], tab)}`);
  }
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Committee submit not confirmed: ${msgs.join(' | ') || 'no message'}`);
}

/**
 * The supplier that must win: the first login of QA_QT_SUPPLIERS (set 52010700, user 2026-12-28: AINHALIM ENTERPRISE). The
 * evaluation screens hide the names and show a Supplier Code = SC_QT_PROPOSAL.SUPPLIER_NO (first cell of a row).
 * undefined when no suppliers are named: ranks then follow the table order, as before.
 */
export function winnerOf(qt: string): { code: string; name: string } | undefined {
  const login = process.env.QA_QT_SUPPLIERS?.split(',')[0]?.trim() ?? '';
  if (!/^[\w.@-]+$/.test(login) || !/^QT\d{12,15}$/.test(qt)) return undefined;
  const r = sitQuery(`select p.supplier_no, p.supplier_name from ngep_sit.sc_qt_proposal p join ngep_sit.sc_qt_supplier s on s.qt_supplier_id = p.qt_supplier_id join ngep_sit.sc_qt q on q.qt_id = s.qt_id join ngep_sit.pm_user_org o on o.org_profile_id = s.supplier_id and o.record_status = 1 join ngep_sit.pm_user u on u.user_id = o.user_id where q.qt_no = '${qt}' and p.is_submitted = 1 and upper(u.login_id) = '${login.toUpperCase()}'`)[0];
  if (!r?.[0]) throw new Error(`${qt}: ${login} has no submitted proposal, so it cannot win (nothing done)`);
  return { code: r[0].trim(), name: (r[1] ?? login).trim() };
}

/** The rank of every rank field: the named winner's row gets 1, the others follow in table order. */
export async function rankOrder(fields: Locator, winner: ReturnType<typeof winnerOf>, log: (m: string) => void): Promise<string[]> {
  const n = await fields.count();
  const codes: string[] = [];
  for (let i = 0; i < n; i++) codes.push((await fields.nth(i).locator('xpath=ancestor::tr[1]/td[1]').innerText()).trim());
  const w = winner ? codes.indexOf(winner.code) : 0;
  if (n && w < 0) throw new Error(`Consolidation Of Report: ${winner?.name} (Supplier Code ${winner?.code}) is not among the ranked suppliers (codes ${codes.join(', ')}); not submitted`);
  if (winner && n) log(`rank 1 = ${winner.name} (Supplier Code ${winner.code}, row ${w + 1} of ${n})`);
  let next = 2;
  return codes.map((_, i) => String(i === w ? 1 : next++));
}

/** The winner's row on the Award list (Meeting Decision). */
export const awardRow = (page: Page, code: string) =>
  page.locator('[id$="supplierListTblSingle"] tbody tr').filter({ has: page.locator(`xpath=self::tr/td[1][normalize-space()="${code.replace(/\D/g, '')}"]`) });

/**
 * "Consolidate Report" (Desk Officer, at 60023): Consolidation Of Report. Package Wise has a rank + remarks per supplier
 * (deskOfficerRankInput / deskOfficerRemarks) and an overall remark; Save, then Submit. Ranks: rankOrder.
 * Read on SIT 2026-11-25 (QT260000000004539, read-only); first real run pending.
 */
async function consolidateReport(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  await openTab(page, 'Package Wise');
  await pfIdle(page);
  const ranks = page.locator('input[id$="deskOfficerRankInput"]:visible:enabled');
  const remarks = page.locator('input[id$="deskOfficerRemarks"]:visible:enabled');
  const n = await ranks.count();
  if (!n) throw new Error('Consolidation Of Report: no supplier rank fields on Package Wise');
  const winner = winnerOf(qt);
  const order = await rankOrder(ranks, winner, log);
  for (let i = 0; i < n; i++) {
    await ranks.nth(i).fill(order[i]);
    await ranks.nth(i).blur();
    await pfIdle(page);
    if (i < (await remarks.count())) await remarks.nth(i).fill('QA automation ranking');
  }
  await clickButton(page, 'Save');
  // Itemized: SIT also wants a rank per ITEM (ERR-760384 "Please give ranking to at least 1 suppliers - Item : …",
  // 2026-11-25): select each item of itemListTbl, rank its qualified suppliers, Save.
  await openTab(page, 'Itemized');
  await pfIdle(page);
  const items = page.locator('tbody[id$="itemListTbl_data"] > tr[data-ri]');
  const m = await items.count();
  for (let k = 0; k < m; k++) {
    const name = (await items.nth(k).locator('td').first().innerText()).trim();
    await items.nth(k).locator('td').first().click();
    await pfIdle(page);
    const r = page.locator('input[id*="qualifiedSuppliers"][id$="deskOfficerRankInput"]:visible:enabled');
    const rm = page.locator('input[id*="qualifiedSuppliers"][id$="deskOfficerRemarks"]:visible:enabled');
    const c = await r.count();
    const itemOrder = await rankOrder(r, winner, log);
    for (let i = 0; i < c; i++) {
      await r.nth(i).fill(itemOrder[i]);
      await r.nth(i).blur();
      await pfIdle(page);
      if (i < (await rm.count())) await rm.nth(i).fill('QA automation ranking');
    }
    await clickButton(page, 'Save');
    log(`item "${name.slice(0, 40)}": ${c} supplier(s) ranked; save: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  }
  await settledEval(page, (r: string) => document.querySelectorAll('textarea').forEach((t) => {
    const ta = t as HTMLTextAreaElement;
    if (ta.offsetWidth && !ta.disabled && !ta.readOnly && !ta.value && !ta.closest('.ui-dialog')) { ta.value = r; ta.dispatchEvent(new Event('change', { bubbles: true })); }
  }), 'Consolidated by QA automation');
  await clickButton(page, 'Save');
  log(`consolidation: ${n} supplier(s) ranked; save: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  await fillBriefing(page, log);
  await clickButton(page, 'Save');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Consolidation submit: ${msgs.join(' | ') || 'no message'}`);
}

/**
 * "Assign FC Secretary" (Desk Officer, 60011 Pending Supplier Finalization): tab "Quotation Committee Secretary" →
 * Finalization Committee (only option on SIT: "Quotation Committee") → Secretary Name (filled by AJAX, first one) →
 * Save → Submit. Read on SIT 2026-11-25 (QT260000000004539).
 */
async function assignFcSecretary(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  // Quotation: tab "Quotation Committee Secretary"; Tender (SIT 2026-12-04, QT260000000004703): "Procurement Board Secretary"
  const tab = (await page.locator('li.ui-tabmenuitem:visible, a:visible, span:visible', { hasText: /^\s*Procurement Board Secretary\s*$/ }).count())
    ? 'Procurement Board Secretary' : 'Quotation Committee Secretary';
  log(`finalization tab: ${tab}`);
  await openTab(page, tab);
  await pfIdle(page);
  const pick = async (end: string, prefer?: string) => {
    for (let i = 0; i < 20; i++) {
      const sel = await page.evaluate(({ e, prefer }) => {
        const el = document.querySelector(`select[id$="${e}_input"]`) as HTMLSelectElement | null;
        const real = el ? [...el.options].filter((x) => x.value && !/Select One/i.test(x.text)) : [];
        const o = (prefer && real.find((x) => x.text.trim().toUpperCase().includes(prefer.toUpperCase()))) || real[0];
        return el && o ? { id: el.id.replace(/_input$/, ''), text: o.text.trim(), all: real.map((x) => x.text.trim()) } : null;
      }, { e: end, prefer });
      // every officer must belong to the QT's PTJ (user 2026-12-17): never take somebody else's secretary
      if (sel && process.env.QA_QT_OWN_PTJ === '1' && end === 'secretaryId' && !(prefer && sel.text.toUpperCase().includes(prefer.toUpperCase()))) throw new Error(`Assign FC Secretary: "${prefer ?? '?'}" not offered (nothing submitted); offered: ${sel.all.join(' | ')}`);
      if (sel && prefer && !sel.text.toUpperCase().includes(prefer.toUpperCase())) log(`${end}: "${prefer}" not offered (${sel.all.join(' | ')}); using ${sel.text}`);
      if (sel) { await pfSelect(page, sel.id, sel.text); await pfIdle(page); return sel.text; }
      await page.waitForTimeout(500);
    }
    throw new Error(`Assign FC Secretary: no option in ${end}`);
  };
  // a second form of this tab (SIT 2026-12-22, QT260000000005033, Quotation 2 tier): no committee / secretary menus but a
  // member table with Add, as the other committee tabs: add the PTJ's FC secretary (Desk Officer QC / PB) with role Secretary
  for (let i = 0; i < 20 && !(await page.locator('select[id$="finalizationCommittesId_input"]').count()); i++) await page.waitForTimeout(500);
  if (!(await page.locator('select[id$="finalizationCommittesId_input"]').count())) {
    const key = tab === 'Procurement Board Secretary' ? 'PB' : 'QC';
    // QA_FC_SECRETARY (WIP 043, 2026-12-23): another secretary of the PTJ. SIT QT260000000005008 with 680218065272 got
    // the task "Assign FC Member" (CMT 60206); with 841016115379 / 180220145443 CMT goes 60205 → 60202 directly
    const secretary = process.env.QA_FC_SECRETARY || QT_SIT.committees[key]?.[1];
    if (!secretary) throw new Error(`Assign FC Secretary: no ${key} secretary configured for this PTJ (nothing submitted)`);
    log(`finalization secretary (member table): ${await addFcSecretary(page, secretary, log)}`);
    await clickButton(page, 'Save');
    log(`save: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
    const m = await pressAndConfirm(page, 'Submit', log);
    if (!m.some((x) => /success|submitted/i.test(x))) throw new Error(`Assign FC Secretary submit: ${m.join(' | ') || 'no message'}`);
    return;
  }
  // QA_FC_COMMITTEE (user 2026-12-04): e.g. "Procurement Board" to appoint the PB members; default = first option
  const committee = await pick('finalizationCommittesId', process.env.QA_FC_COMMITTEE);
  log(`finalization committee options: ${await page.evaluate(() => [...((document.querySelector('select[id$="finalizationCommittesId_input"]') as HTMLSelectElement | null)?.options ?? [])].map((x) => x.text.trim()).join(' | '))}`);
  const key = /Procurement Board/i.test(committee) ? 'PB' : 'QC';
  log(`finalization committee: ${committee}, secretary: ${await pick('secretaryId', QT_SIT.fcSecretaryNames[key])}`);
  await clickButton(page, 'Save');
  log(`save: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Assign FC Secretary submit: ${msgs.join(' | ') || 'no message'}`);
}

/**
 * Dialog "Add Quotation Committee Secretary" / "Add Procurement Board Secretary" (SIT 2026-12-22, QT260000000005033):
 * Finalization Committee (radio), Ministry / PTJ Group / PTJ (preset), Name, Identification Type, Identification No.,
 * Search → result rows (Name, Identification No., …, Role) → tick the row → OK.
 */
async function addFcSecretary(page: Page, ic: string, log: (m: string) => void): Promise<string> {
  // the member table shows the name, not the identification number (SIT 2026-12-22)
  const name = sitQuery(`select user_name from ngep_sit.pm_user where login_id = '${ic.replace(/\D/g, '')}'`)[0]?.[0] ?? ic;
  const has = (t: string) => t.includes(ic) || t.toUpperCase().includes(name.toUpperCase());
  if (has(await committeeRowsText(page))) return `${ic} (${name}) already in the table`;
  await clickButton(page, 'Add');
  const dlg = page.locator('.ui-dialog:visible').filter({ hasText: /Add .*Secretary/ }).first();
  await dlg.waitFor({ timeout: 20_000 });
  const dlgId = (await dlg.getAttribute('id'))!;
  const radio = dlg.locator('.ui-radiobutton-box').first();
  if ((await radio.count()) && !/ui-state-active/.test((await radio.getAttribute('class')) ?? '')) { await radio.click(); await pfIdle(page); }
  const idType = await page.evaluate((d) => {
    const s = [...document.getElementById(d)!.querySelectorAll('select')].find((x) => [...x.options].some((o) => o.text.trim() === 'Identification Card'));
    return s ? s.id.replace(/_input$/, '') : '';
  }, dlgId);
  if (!idType) throw new Error('Add Secretary dialog: no Identification Type menu (nothing added)');
  await pfSelect(page, idType, 'Identification Card');
  await dlg.locator('xpath=.//*[starts-with(normalize-space(text()),"Identification No")]/following::input[@type="text"][1]').first().fill(ic);
  if (name !== ic) await dlg.locator('xpath=.//*[normalize-space(text())="Name"]/following::input[@type="text"][1]').first().fill(name.split(' ').slice(0, 2).join(' '));
  await clickButton(page, 'Search', { inDialog: dlgId });
  const row = dlg.locator('tbody tr').filter({ hasText: ic }).first();
  await row.waitFor({ timeout: 30_000 }).catch(() => { throw new Error(`Add Secretary dialog: ${ic} not found by the search (nothing added)`); });
  const pick = row.locator('.ui-chkbox-box, .ui-radiobutton-box').first();
  if (await pick.count()) await pick.click(); else await row.click();
  await pfIdle(page);
  const role = await row.evaluate((r) => {
    const s = r.querySelector('select');
    return s ? { id: s.id.replace(/_input$/, ''), opts: [...s.options].map((o) => o.text.trim()) } : null;
  });
  if (role) {
    const want = role.opts.find((o) => /^Secretary/i.test(o));
    if (want) await pfSelect(page, role.id, want);
  }
  await clickButton(page, 'OK', { inDialog: dlgId });
  const after = await committeeRowsText(page);
  if (!has(after)) throw new Error(`Add Secretary: ${ic} not in the table after OK (${(await pageMessages(page)).join(' | ') || 'no message'})`);
  log(`secretary ${ic} (${name}) added`);
  return `${ic} added as secretary`;
}

const committeeRowsText = (page: Page) =>
  page.evaluate(() => [...document.querySelectorAll('table')].filter((t) => (t as HTMLElement).offsetWidth && !t.closest('.ui-dialog') && /Role/.test(t.tHead?.innerText || '')).map((t) => (t as HTMLElement).innerText).join(' '));

/**
 * "Finalize FC Selection" (FC secretary/Desk Officer, SF 62201 Pending Supplier Finalization Decision): Meeting Decision
 * screen. Meeting Details status → Done; Quotation Committee → tick every member's attendance; tab Meeting Decision →
 * Meeting Decision "Supplier Finalization", Packaged Wise, method "Award", LOI/LOA by Desk Officer, the rank-1 supplier;
 * Save → Submit. Mapped read-only on SIT 2026-11-25 (QT260000000004539).
 */
async function finalizeFcSelection(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  // Supplier Finalization Method: Award (default) | Bidding (→ SF 62204). Bidding read on SIT 2026-12-16 (QT260000000004878):
  // a confirmation resets the selection, then every qualified supplier is ticked and locked by SIT
  const bidding = process.env.QA_FC_METHOD === 'Bidding';
  // "Multiple Loi" (WIP 060, 2026-12-22; offered next to Award / Bidding on QT260000000004951): every qualified supplier
  // gets an LOI; SIT QT260000000005003 then went 62213 → 62209 Pending Multiple LOI Recommendation (Recommend MA Supplier)
  const multiLoi = process.env.QA_FC_METHOD === 'Multiple Loi';
  await openTask(page, ctx.baseURL, qt, log);
  const selectWith = async (option: string) => {
    const id = await page.evaluate((o) => {
      const el = [...document.querySelectorAll('select')].find((x) => [...(x as HTMLSelectElement).options].some((y) => y.text.trim() === o) && ((x.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent));
      return el ? el.id.replace(/_input$/, '') : '';
    }, option);
    if (!id) throw new Error(`Finalize FC Selection: no menu offering "${option}"`);
    await pfSelect(page, id, option);
    await pfIdle(page);
  };
  await selectWith('Done');
  // the attendance menu is "Quotation Committee" on a quotation, "Procurement Board" on a tender (SIT QT260000000004708, 2026-12-07)
  await page.locator('a, span').filter({ hasText: /^\s*(Quotation Committee|Procurement Board)\s*$/ }).first().click();
  await pfIdle(page);
  const boxes = page.locator('table:visible').filter({ has: page.locator('th', { hasText: 'Attendance' }) }).last().locator('tbody .ui-chkbox-box');
  const nb = await boxes.count();
  for (let i = 0; i < nb; i++) if (!/ui-state-active/.test((await boxes.nth(i).getAttribute('class')) ?? '')) { await boxes.nth(i).click(); await pfIdle(page); }
  await clickButton(page, 'Save');
  log(`meeting Done, attendance ${nb} member(s); save: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  await openTab(page, 'Meeting Decision');
  await pfIdle(page);
  await selectWith('Supplier Finalization');
  if (bidding) {
    await selectWith('Bidding');
    const yes = page.locator('.ui-dialog:visible, .ui-confirm-dialog:visible').filter({ hasText: 'previous Supplier Finalization Method' }).getByRole('button', { name: 'Yes', exact: true });
    if (await yes.isVisible().catch(() => false)) await yes.click();
    await pfIdle(page);
    const ticked = page.locator('[id*="supplierListTblMultiple"] .ui-chkbox-box.ui-state-active');
    await ticked.first().waitFor({ timeout: 20_000 });
    if ((await ticked.count()) < 2) throw new Error('Bidding: fewer than two suppliers are selected (nothing saved)');
  } else if (multiLoi) {
    await selectWith('Multiple Loi');
    const yes = page.locator('.ui-dialog:visible, .ui-confirm-dialog:visible').filter({ hasText: /previous Supplier Finalization Method/i }).getByRole('button', { name: 'Yes', exact: true });
    if (await yes.isVisible().catch(() => false)) await yes.click();
    await pfIdle(page);
    // tick every supplier of the multiple-selection list that SIT has not ticked (and locked) itself
    const boxes = page.locator('[id*="supplierListTblMultiple"] tbody .ui-chkbox-box');
    await boxes.first().waitFor({ timeout: 20_000 }).catch(() => {});
    const n = await boxes.count();
    for (let i = 0; i < n; i++) {
      const cls = (await boxes.nth(i).getAttribute('class')) ?? '';
      if (!/ui-state-active|ui-state-disabled/.test(cls)) { await boxes.nth(i).click(); await pfIdle(page); }
    }
    const ticked = await page.locator('[id*="supplierListTblMultiple"] tbody .ui-chkbox-box.ui-state-active').count();
    if (ticked < 2) throw new Error(`Multiple Loi: ${ticked} supplier(s) selected, two or more needed (nothing saved)`);
    log(`Multiple Loi: ${ticked} suppliers selected`);
  } else {
    await selectWith('Award');
    const winner = winnerOf(qt);
    const award = winner
      ? awardRow(page, winner.code)
      : page.locator('[id$="supplierListTblSingle"] tbody tr, table:visible').filter({ has: page.locator('input[name$="supplierListTblSingle_radio"]') });
    if (winner && !(await award.count())) throw new Error(`Finalize FC Selection: ${winner.name} (Supplier Code ${winner.code}) is not on the award list (nothing decided)`);
    if (winner) log(`award to ${winner.name} (Supplier Code ${winner.code})`);
    const radio = award.locator('.ui-radiobutton-box').first();
    await radio.click();
    await pfIdle(page);
  }
  await settledEval(page, (r: string) => document.querySelectorAll('textarea').forEach((t) => {
    const ta = t as HTMLTextAreaElement;
    if (ta.offsetWidth && !ta.disabled && !ta.readOnly && !ta.value && !ta.closest('.ui-dialog')) { ta.value = r; ta.dispatchEvent(new Event('change', { bubbles: true })); }
  }), 'Keputusan mesyuarat: ujian automasi QA');
  await clickButton(page, 'Save');
  log(`decision Supplier Finalization / ${bidding ? 'Bidding / every qualified supplier' : multiLoi ? 'Multiple Loi / every qualified supplier' : 'Award / rank-1 supplier'}; save: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  await fillBriefing(page, log);
  await clickButton(page, 'Save');
  // Endorsement Report tab (ERR-770271 "Please upload the endorsement report signed by the committee members"):
  // With Conditions stays No (default), Supplier Selection Justification, upload the signed Kertas Keputusan (PDF)
  // through endorseReportUploadBtnId → "Choose Files" dialog (file input) → Close. SIT 2026-11-25.
  await openTab(page, 'Endorsement Report');
  await pfIdle(page);
  if (bidding || multiLoi) await selectWith('Lowest offered price').catch(() => log(`endorsement report: no justification menu for ${bidding ? 'Bidding' : 'Multiple Loi'}`));
  else await selectWith('Lowest offered price');
  // a Tender (Procurement Board) has no upload button on this tab (SIT QT260000000004708, 2026-12-07): the members
  // endorse in "Supplier Finalization Report Endorsement Status" instead
  if (!(await page.locator('[id$="endorseReportUploadBtnIdBtn"]').count())) {
    log('endorsement report: justification "Lowest offered price"; no upload on this QT (Procurement Board)');
    await clickButton(page, 'Save');
    const m = await pressAndConfirm(page, 'Submit', log);
    if (!m.some((x) => /success|submitted/i.test(x))) throw new Error(`Finalize FC Selection submit: ${m.join(' | ') || 'no message'}`);
    return;
  }
  await page.locator('[id$="endorseReportUploadBtnIdBtn"]').click();
  await pfIdle(page).catch(() => {});
  const up = page.locator('.ui-dialog:visible').filter({ has: page.locator('input[type=file]') }).last();
  await up.waitFor({ timeout: 20_000 });
  await up.locator('input[type=file]').setInputFiles(ENDORSEMENT_PDF);
  // the file is only listed (name, size, start + cancel icons); the start icon uploads it (as the PM "Pilih Fail" dialog)
  const start = up.locator('td.start button, button.start, .ui-fileupload-upload').or(up.locator('table.files button').first()).first();
  await start.waitFor({ timeout: 15_000 });
  await start.click();
  await pfIdle(page).catch(() => {});
  for (let i = 0; i < 30 && (await up.isVisible().catch(() => false)) && (await up.locator('td.start button').count()); i++) await page.waitForTimeout(500);
  await page.waitForTimeout(2000);
  if (await up.isVisible().catch(() => false)) await up.getByRole('button', { name: 'Close', exact: true }).click().catch(() => {});
  await pfIdle(page).catch(() => {});
  log(`endorsement report: justification "Lowest offered price", signed report uploaded; ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  await clickButton(page, 'Save');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Finalize FC Selection submit: ${msgs.join(' | ') || 'no message'}`);
}

/**
 * Briefing Paper Preparation tab: every "*" paragraph is mandatory (ERR-775149): pencil → dialog textarea → Save.
 * Consolidation Of Report has 4 (LATAR BELAKANG, TUJUAN, METODOLOGI PENILAIAN, ULASAN DAN PENGESYORAN URUSETIA
 * PEROLEHAN); the FC Meeting Decision adds ULASAN DAN PERAKUAN URUSETIA PIHAK BERKUASA MELULUS (SIT 2026-11-25).
 * Paragraphs that already have text are filled again harmlessly.
 */
export async function fillBriefing(page: Page, log: (m: string) => void) {
  await openTab(page, 'Briefing Paper Preparation');
  await pfIdle(page);
  const sections = page.locator('tr:visible').filter({ has: page.locator('img[src*="edit.png"]') }).filter({ hasText: '*' });
  const ns = await sections.count();
  for (let i = 0; i < ns; i++) {
    const title = clean(await sections.nth(i).locator('td').first().innerText());
    await sections.nth(i).locator('a').filter({ has: page.locator('img[src*="edit.png"]') }).first().click();
    await pfIdle(page).catch(() => {});
    const dlg = page.locator('.ui-dialog:visible').filter({ has: page.locator('textarea') }).last();
    await dlg.waitFor({ timeout: 20_000 });
    await dlg.locator('textarea').first().fill(`${title.replace(/\*/g, '').trim()}: disediakan oleh ujian automasi QA (SIT).`);
    await dlg.getByRole('button', { name: 'Save', exact: true }).click();
    await pfIdle(page).catch(() => {});
    if (await dlg.isVisible().catch(() => false)) await dlg.getByRole('button', { name: 'Close', exact: true }).click().catch(() => {});
    await pfIdle(page).catch(() => {});
    log(`briefing "${title.slice(0, 40)}": filled`);
  }
}

/**
 * "Assign FC Member" (FC secretary, SF at 60011; screen "Appoint FC Committee", seen on SIT 2026-12-04 QT260000000004686):
 * the secretary is listed already; Add the chair and members (QA_QT_PTJ: the Excel QC / PB staff), Save, Submit.
 * SIT gives them QQC_* / PPB_* when the formation completes.
 */
async function assignFcMember(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  const body = await page.locator('body').innerText();
  const key = /PROCUREMENT BOARD/i.test(body) ? 'PB' : 'QC';
  const want = QT_SIT.committees[key];
  if (!want) throw new Error(`Assign FC Member: no ${key} member list (run with QA_QT_PTJ=<PTJ>)`);
  const ROLES = [/^Chair/i, /^Secret/i, /^Member/i, /^Member/i];
  const listed = await page.locator('body').innerText();
  for (const [i, ic] of want.entries()) {
    // a retry reopens the task with the members saved before (SIT 2026-12-04): add only the missing ones
    if (listed.includes(ic)) { log(`${key}: ${ic} already listed`); continue; }
    log(`${key}: ${await addCommitteeMember(page, ic, ROLES[i], '')}`);
  }
  // "Please select representative types is mandatory" (SIT 2026-12-04): each added member's Agency Representative
  // select gets its first real option; the options are logged
  const reps = await page.evaluate(() => {
    const t = [...document.querySelectorAll('table')].find((x) => /Agency Representative/.test(x.tHead?.innerText || ''));
    if (!t) return [];
    return [...t.tBodies[0].rows].flatMap((r) =>
      [...r.querySelectorAll('select')].map((s) => ({ id: s.id.replace(/_input$/, ''), who: (r as HTMLElement).innerText.match(/\d{12}/)?.[0] ?? '?', value: s.value, opts: [...s.options].filter((o) => o.value && !/Select One/i.test(o.text)).map((o) => o.text.trim()) })),
    );
  });
  // Procurement Board (ERR-760280 "At least 1 member to represent JKR have to attend committee meeting", 2026-12-28 on
  // QT260000000005083): the members get Jkr and Treasury Secretary General / Representative, like the PB board of PTJ
  // 24010101 that passes (SC_COMMITTEE_MEMBER.REPRESENTATIVE_TYPE_ID 1126 / 1127); everyone else "Others" (accepted for
  // the Quotation Committee 2026-12-04)
  const memberIcs = want.slice(2);
  for (const r of reps) {
    log(`${r.who} agency representative options: ${r.opts.join(' | ') || 'none'}`);
    const m = key === 'PB' ? memberIcs.indexOf(r.who) : -1;
    const wantRep = m === 0 ? /^Jkr$/i : m === 1 ? /Treasury/i : /^Others$/i;
    const pickRep = r.opts.find((o) => wantRep.test(o)) ?? r.opts.find((o) => /^Others$/i.test(o)) ?? r.opts[0];
    if (m >= 0 && !wantRep.test(pickRep ?? '')) throw new Error(`Assign FC Member: ${r.who} has no "${wantRep.source}" representative option (${r.opts.join(' | ')}); nothing saved`);
    const cur = await page.locator(`[id="${r.id}_label"]`).innerText().catch(() => '');
    if (pickRep && cur.trim() !== pickRep) {
      await pfSelect(page, r.id, pickRep);
      await pfIdle(page);
      log(`${r.who} agency representative: ${pickRep} (was "${cur.trim()}")`);
    }
  }
  await clickButton(page, 'Save');
  await pfIdle(page);
  log(`save: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Assign FC Member submit: ${msgs.join(' | ') || 'no message'}`);
}

async function approveCommittee(ctx: EcCtx, qt: string) {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  const msgs = await pressAndConfirm(page, 'Approve', log);
  if (!msgs.some((m) => /success|is approved|approved/i.test(m))) throw new Error(`Approve not confirmed: ${msgs.join(' | ') || 'no message'}`);
}

const HANDLERS: [RegExp, (ctx: EcCtx, qt: string) => Promise<void>][] = [
  [/Assign (EC\/OC|TEC|FEC) Committee|Committee Formation Submission/i, assignCommittee],
  [/Approve Committee/i, approveCommittee],
  [/Consolidate Report/i, consolidateReport],
  [/Assign FC Secretary/i, assignFcSecretary],
  [/Assign FC Member/i, assignFcMember],
  // FC = Finalization Committee (Supplier Finalization, SF 622xx, after 60023): same task shapes, "Selection" instead of
  // "Evaluation" (SIT QT260000000003654, read 2026-11-25). Not run on SIT yet: the forms may differ.
  [/Coordinate (EC|OC|TEC|FEC|FC) Meeting/i, coordinateMeeting],
  [/Finalize FC Selection/i, finalizeFcSelection],
  [/Finalize (EC|OC|TEC|FEC) Evaluation/i, finalizeEvaluation],
  [/Endorse (EC|OC|TEC|FEC) Evaluation|Endorse FC Selection/i, (c, q) => endorseEvaluation(c, q, 'Endorsement')],
  [/SignOff (EC|OC|TEC|FEC) Evaluation|SignOff FC Selection/i, (c, q) => endorseEvaluation(c, q, 'Sign Off')],
];
// members' Update/View tasks are withdrawn once the secretary finalizes; Handle Error is a parked BPM fault
const SKIP = /Update (EC|OC|TEC|FEC) Evaluation|Update FC Selection|View Evaluation|Update Scoring|View Scoring|Handle Error/i;

/** Act on the QT's open evaluation tasks until the SIT DB shows `target` (kind 'QT' or 'QT:OC' …). */
/** Tasks that come only after a stop status: seeing one means SIT skipped the stop (WIP 043, 2026-12-23). */
const PAST_TARGET: Record<string, RegExp> = {
  'QT:CMT 60205': /^(Coordinate FC Meeting|Assign FC Member|Finalize FC Selection)$/,
  'QT:CMT 60206': /^(Coordinate FC Meeting|Finalize FC Selection)$/,
};

export async function ecPhase(ctx: EcCtx, qt: string, target: { kind: string; statusId: number }, maxMinutes = 90): Promise<{ messages: string[] }> {
  const done = new Set<string>();
  const messages: string[] = [];
  let current = '';
  for (let m = 0; m < maxMinutes; m++) {
    const st = currentStatus(target.kind, qt);
    if (st?.statusId === target.statusId) return { messages: [...messages, `${qt} at ${st.statusId} ${st.en}`] };
    let acted = false;
    for (const t of openTasks(qt).filter((x) => !SKIP.test(x.activity))) {
      const h = HANDLERS.find(([re]) => re.test(t.activity));
      if (!h) throw new Error(`Evaluation task "${t.activity}" is not mapped yet`);
      if (done.has(t.taskId)) continue;
      // a stop that SIT skipped: never drive the QT past it (QT260000000004974 and 5051 ran on to the FC sign-off)
      const past = PAST_TARGET[`${target.kind} ${target.statusId}`];
      if (past?.test(t.activity)) throw new Error(`${qt} passed ${target.kind} ${target.statusId}: SIT opened "${t.activity}" (now ${st?.statusId ?? '?'}); stopped before doing it`);
      const user = t.claimedBy || t.assignees[0];
      // BPM sometimes creates the task before naming its assignees: look again next round (ngep-runner skips these too)
      if (!user) {
        ctx.log(`${t.activity}: no user assignee yet (${t.groupAssignees.join(', ') || 'none'}), waiting`);
        continue;
      }
      ctx.log(`${t.activity} -> ${user}`);
      if (user !== current) {
        await ctx.as(user);
        current = user;
      }
      await h[1](ctx, qt);
      messages.push(`${t.activity} done by ${user}`);
      done.add(t.taskId);
      acted = true;
    }
    if (!acted) {
      // two workers: free the login while only waiting for BPM, so the other worker can use it
      if (process.env.QA_LOGIN_LOCK === '1' && current) {
        await ssoLogout(ctx.page, getEnv()).catch(() => {});
        current = '';
      }
      await ctx.page.waitForTimeout(60_000); // BPM spawns the next task ~1-5 min later
    }
  }
  throw new Error(`${qt} did not reach ${target.kind} ${target.statusId} in ${maxMinutes} min`);
}
