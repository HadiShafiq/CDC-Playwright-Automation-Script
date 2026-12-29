// WIP Normal QT data prep (PP FULLBLOWN pack V4, 83 scenarios, SIT only; user 2026-12-17).
//   node scripts/wip-qt.mjs --lane w1 --only 37,73       work on these scenarios (the same list may be given to two lanes:
//                                                        a scenario is claimed by one lane)
//   node scripts/wip-qt.mjs --list                       what is mapped, done, failed, not built
// Two lanes may run at once: each lane is its own QA_TESTER (own run folder, lock and transactions.json).
// "Do not wait idle" (user 2026-12-17): SIT opens the evaluation exactly 5 minutes after a committee is approved. The lane
// parks that QT (readyAt) and works on another scenario meanwhile; at most --open <3> scenarios are in progress per lane.
// Values come from the pack (.data/SIT/wip-qt-v4/pack-v4.json, no passwords). A scenario continues from the flows already
// completed (results file). A failed flow is continued once per call, never started again; two failures in a row stop the lane.
// The 7 QTs of pack V2 (.data/SIT/wip-qt/backup-v2) are backup: never used here.
// "Boleh sambung selepas" (user 2026-12-19): a scenario that must wait for a date (e.g. 016: BPK Approve only gives 60031
// after the notice publish date) carries notBefore in its results file. A lane skips it until then (not a failure) and
// continues it afterwards. Set by the runner when a step refuses with "publish date … has not come yet" (that refusal
// changed nothing, so the step is allowed once more at once); by hand:
//   node scripts/wip-qt.mjs --not-before 16=2026-12-18T12:05     (several: 16=…,43=…; "16=" clears it)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
// --set v4 (default): pack V4 on PTJ 24010101. --set 52010700 (user 2026-12-28): the same 83 targets on PTJ 52010700, mostly
// 1 tier, proposals by AINHALIM ENTERPRISE (first = the winner) + FIRST ALLIED, Kod Bidang 010201 (decisions in pack.json)
const SET = arg('set') ?? 'v4';
const SETS = {
  v4: { dir: 'wip-qt-v4', pack: 'pack-v4.json', prefix: 'QT-WIP', ptj: '24010101', title: 'V4', central: [82, 83], env: {} },
  52010700: { dir: 'wip-qt-52010700', pack: 'pack.json', prefix: 'NQT-WIP', ptj: '52010700', title: 'P52010700', central: [83],
    env: { QA_QT_SUPPLIERS: 'nurulainmof,firstallied1234', QA_QT_CATEGORY_CODE: '010201', QA_QT_PB_SECRETARY: 'A' } },
};
const set = SETS[SET];
if (!set) throw new Error(`--set ${SET}: unknown (${Object.keys(SETS).join(', ')})`);
const dir = path.join(root, '.data', 'SIT', set.dir);
const pack = JSON.parse(fs.readFileSync(path.join(dir, set.pack), 'utf8'));
const P = 'qt-to-recommendation-no-bpk', B = 'qt-to-recommendation', SF = ['qt-supplier-finalization'];
const at = (id) => [`qt-wip-${id}`];
// a part = [flow, last step, first step, key]; after a CMT part SIT needs 5 minutes
const cmt = (c) => ['qt-wip-cmt', undefined, undefined, `cmt-${c}`];
const CLOSED = [P, 'QT-011'];
const OC = [CLOSED, cmt('OC')]; // also the 1 tier EC
const TEC = [...OC, [P, 'QT-013', 'QT-012', 'oc'], cmt('TEC')];
const FEC = [...TEC, [P, 'QT-014', 'QT-014', 'tec'], cmt('FEC')];
const REC = [...FEC, [P, 'QT-015', 'QT-015', 'fec']]; // QT 60023
// 1 tier (set 52010700): one Evaluation Committee, then the evaluation loop straight to QT 60023
const REC1 = [...OC, [P, 'QT-012', 'QT-012', 'open'], [P, 'QT-015', 'QT-015', 'ec']];
const to = (step) => [[P, step]];
// extra environment of a scenario's runs. SIT's date picker refuses today (23/12/2026), so the earliest bidding is
// tomorrow 00:00–01:00 (as QT260000000004937)
// 017/018/019/050 (user 2026-12-28): testing runs in January 2027, so the scheduler must not move them before mid-February:
// 017 publish 14/02; 018/019 closing about 15/02 (publish + 21-23 days, Technical Support publishes at once); 050 bidding 15/02 10:00
const ENV_OF = { 17: { QA_PUBLISH_DAYS: '48' }, 18: { QA_PUBLISH_DAYS: '28' }, 19: { QA_PUBLISH_DAYS: '25', QA_BRIEFING_DAYS: '27' }, 50: { QA_BID_DAYS: '49' }, 43: { QA_FC_SECRETARY: '173463978974' }, 70: { QA_LOA_APPROVAL: 'Yes' }, 71: { QA_LOA_APPROVAL: 'Yes' }, 72: { QA_LOA_APPROVAL: 'Yes' }, 51: { QA_BID_DAYS: '1', QA_BID_HOUR: '0' }, 52: { QA_BID_DAYS: '1', QA_BID_HOUR: '0' } };
// "after the bidding": the next day 01:15 local (the bidding of ENV_OF ends at 01:00); used as a part's notBefore
const AFTER_BID = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(1, 15, 0, 0); return d; };
// scenario → [status we stop at, flows]
const M = {
  1: ['QT 60002', to('QT-001')],
  2: ['QT 60024 / CMT 60201', to('QT-002')],
  3: ['CMT 60203', [[P, 'QT-002'], ['qt-wip-rv-cmt']]],
  4: ['CMT 60204', [[P, 'QT-002'], ['qt-wip-rv-cmt'], ['qt-wip-rs-cmt']]],
  5: ['QT 60003', to('QT-003')],
  6: ['QT 60025', to('QT-004')],
  7: ['QT 60027', [[P, 'QT-004'], ['qt-wip-rv-spec']]],
  8: ['QT 60026', to('QT-005')],
  9: ['QT 60004', to('QT-006')],
  10: ['QT 60024 / CMT 60201', to('QT-002')],
  11: ['QT 60005', to('QT-107')],
  12: ['SE 63551', [[P, 'QT-107'], ['qt-wip-spec-maintenance', 'QT-WIP-SE']]],
  13: ['SE 63552', [[P, 'QT-107'], ['qt-wip-spec-maintenance']]],
  14: ['QT 60006', [['qt-doc-revision']]],
  15: ['QT 60030', [[B, 'QT-007']]],
  // Open For All inside RM50,000.01-100,000 → BPK approval (60030), then BPK decides Re-Schedule (60031)
  16: ['QT 60031', [[B, 'QT-007'], ['qt-wip-resched']]],
  17: ['QT 60007', to('QT-009')],
  18: ['QT 60009', to('QT-010')],
  // Site Visit = Yes: the documents get a Briefing / Site Visit, then publishing gives 60008
  19: ['QT 60008', [[P, 'QT-009'], ['qt-wip-bsv']]],
  20: ['QT 60022', to('QT-011')],
  21: ['CMT 60200', to('QT-011')],
  22: ['EC 62050', [...OC, at(62050)]],
  23: ['EC 62051', [...OC, at(62051)]],
  24: ['EC 62053', [...OC, at(62053)]],
  25: ['EC 62054', [...OC, ['qt-wip-ec-signoff']]],
  26: ['OC 62000', [...OC, at(62000)]],
  27: ['OC 62001', [...OC, at(62001)]],
  28: ['OC 62008', [...OC, at(62002), ['qt-wip-rv-oc']]],
  29: ['OC 62002', [...OC, at(62002)]],
  30: ['OC 62003', [...OC, at(62003)]],
  31: ['TEC 62100', [...TEC, at(62100)]],
  32: ['TEC 62101', [...TEC, at(62101)]],
  33: ['TEC 62109', [...TEC, at(62103), ['qt-wip-rv-tec']]],
  34: ['TEC 62103', [...TEC, at(62103)]],
  35: ['TEC 62104', [...TEC, at(62104)]],
  36: ['FEC 62150', [...FEC, at(62150)]],
  37: ['FEC 62151', [...FEC, ['qt-wip-fec']]],
  38: ['FEC 62158', [...FEC, at(62152), ['qt-wip-rv-fec']]],
  39: ['FEC 62152', [...FEC, at(62152)]],
  40: ['FEC 62153', [...FEC, at(62153)]],
  41: ['QC 63450', [CLOSED, ['qt-wip-cancel']]],
  42: ['QT 60023', REC],
  // 043 (2026-12-24): a Tender FC is the Procurement Board. A secretary who already has a standing board (Amry, Safida) gets it
  // copied → CMT 60205 → 60202. A Desk Officer of PTJ 3 who was never a PB secretary gives "Assign FC Member" (60206): Carla
  // Anderson 173463978974 (user OK 24/12; 881112090909 of QT…4811 is no longer offered). Each secretary works only once.
  43: ['CMT 60206', [...REC, at(60205), at(60206)]],
  44: ['SF 62200', [...REC, at(62200)]],
  45: ['SF 62201', [...REC, ['qt-wip-sf-decision']]],
  46: ['SF 62229', [...REC, at(62210), ['qt-wip-rv-fc']]],
  47: ['SF 62210', [...REC, at(62210)]],
  48: ['SF 62211', [...REC, at(62211)]],
  49: ['SF 62204', [...REC, ['qt-wip-sf-decision'], ['qt-wip-bidding']]],
  // 050 (user 2026-12-20): to SF 62204 like 049, then task "Create Bidding Details" (FC secretary) with the bidding start
  // 7 days ahead (live date) → SF 62205 + bid schedule 63350 Pending Online Bidding (stays there until the start)
  50: ['BD 63350', [...REC, ['qt-wip-sf-decision'], ['qt-wip-bidding'], ['qt-wip-bid-schedule']]],
  // 051/052 (2026-12-22/23): the bidding runs tomorrow 00:00–01:00 (ENV_OF); the scenario then waits until 01:15 (part[4] =
  // a notBefore date); SIT's scheduler gives SF 62207 at the end (QT260000000004937). 052: Coordinate FC Meeting → 62208
  51: ['SF 62207', [...REC, ['qt-wip-sf-decision'], ['qt-wip-bidding'], ['qt-wip-bid-schedule', undefined, undefined, undefined, AFTER_BID], at(62207)]],
  52: ['SF 62208', [...REC, ['qt-wip-sf-decision'], ['qt-wip-bidding'], ['qt-wip-bid-schedule', undefined, undefined, undefined, AFTER_BID], at(62207), at(62208)]],
  // 060 (2026-12-22): FC decision method "Multiple Loi" (every qualified supplier, SIT QT260000000005003) → SF 62213; then
  // the LOIs to each supplier and "Recommend MA Supplier" give 62209 (those steps: next, after seeing 62213 on our QT)
  60: ['SF 62209', [...REC, ['qt-wip-sf-decision'], ['qt-wip-mloi'], ['qt-wip-mloi-loi']]],
  // 075 (2026-12-22): Re-Finalization = the online bidding cancelled while it runs (BD 63354, SIT QT260000000004496); the
  // cancel screen is still being found: to SF 62204 first, the bidding schedule is created only when the cancel is ready
  75: ['QT 60017', [...REC, ['qt-wip-sf-decision'], ['qt-wip-bidding'], ['qt-wip-bid-schedule'], ['qt-wip-bid-cancel']]],
  53: ['LI 62400', [...REC, SF, ['qt-wip-loi-draft']]],
  54: ['QT 60012', [...REC, SF]],
  55: ['LI 62401', [...REC, SF, ['qt-loi', 'QT-017']]],
  56: ['LI 62403', [...REC, SF, ['qt-loi', 'QT-018']]],
  57: ['LI 62402', [...REC, SF, ['qt-loi', 'QT-017'], ['qt-wip-rv-loi']]],
  58: ['LI 62407', [...REC, SF, ['qt-loi', 'QT-017'], ['qt-wip-rv-loi'], ['qt-wip-rs-loi']]],
  59: ['SF 62213', [...REC, SF]],
  61: ['LI 62400', [...REC, SF, ['qt-wip-loi-draft']]],
  62: ['QT 60012', [...REC, SF]],
  63: ['LI 62401', [...REC, SF, ['qt-loi', 'QT-017']]],
  64: ['LI 62403', [...REC, SF, ['qt-loi', 'QT-018']]],
  65: ['LI 62402', [...REC, SF, ['qt-loi', 'QT-017'], ['qt-wip-rv-loi']]],
  66: ['LI 62407', [...REC, SF, ['qt-loi', 'QT-017'], ['qt-wip-rv-loi'], ['qt-wip-rs-loi']]],
  67: ['SF 62213', [...REC, SF]],
  68: ['QT 60013', [...REC, SF, ['qt-loa-no-loi', 'QT-024']]],
  69: ['LA 62500', [...REC, SF, ['qt-loa-no-loi', 'QT-024'], ['qt-wip-loa-save']]],
  // Tender LOA: SIT asks for approval (62501) — checked against the DB at the end (62504 = approval not required)
  70: ['LA 62501', [...REC, SF, ['qt-loa-no-loi', 'QT-021']]],
  71: ['LA 62502', [...REC, SF, ['qt-loa-no-loi', 'QT-021'], ['qt-wip-rv-loa']]],
  72: ['LA 62508', [...REC, SF, ['qt-loa-no-loi', 'QT-021'], ['qt-wip-rv-loa'], ['qt-wip-rs-loa']]],
  73: ['LA 62504', [...REC, SF, ['qt-loa-no-loi', 'QT-021']]],
  74: ['LA 62505', [...REC, SF, ['qt-loa-no-loi', 'QT-022']]],
  // 076 (user 2026-12-20): the validity-expiry cancel is a scheduler status. UI to QT 60011 / SF 62201 (as the real SIT case
  // QT260000000003175, 03/08/2026), then simulated like that case: QT 60045 + SF 62216 (qa simulate --run, audited)
  76: ['QT 60045 / SF 62216', [...REC, ['qt-wip-sf-decision']], 'UI at QT 60011 / SF 62201: simulate QT 60045 + SF 62216 next (qa simulate --run, --type SF)'],
  77: ['QT 60014', [...REC, SF, ['qt-loa-no-loi']]],
  // Closed (QC) = a Quotation closed, (PB) = a Tender closed; 080 / 081 the same on the Sabah / Sarawak PTJ
  78: ['QT 60022', to('QT-011')],
  79: ['QT 60022', to('QT-011')],
  80: ['QT 60022', to('QT-011')],
  81: ['QT 60022', to('QT-011')],
  82: ['QT 60002', [['qt-central-to-recommendation', 'QT-001C']]],
  // 083 (user 2026-12-20): QT260000000004995's documents went to 60005 (no BPK) instead of 60030, so after QT-007 it
  // continues on the no-BPK path (QT-009 Approve Publication onwards), then the central award steps from QT-016C
  83: ['QT 60014', [['qt-central-full', 'QT-007', undefined, 'central-docs'], [P, 'QT-011', 'QT-009', 'publish-close'], cmt('OC'),
    [P, 'QT-013', 'QT-012', 'oc'], cmt('TEC'), [P, 'QT-014', 'QT-014', 'tec'], cmt('FEC'), [P, 'QT-015', 'QT-015', 'fec'],
    ['qt-central-full', undefined, 'QT-016C', 'central-award']]],
};
// a scenario's plan in the chosen set: set 52010700 runs its 1-tier rows through REC1 (one EC) instead of OC/TEC/FEC
const sameStart = (parts, pre) => pre.every((p, k) => parts[k] && (parts[k][3] ?? parts[k][0]) === (p[3] ?? p[0]) && parts[k][1] === p[1]);
const days = (iso) => String(Math.max(1, Math.round((Date.parse(`${iso}T12:00:00+08:00`) - Date.now()) / 86_400_000)));
const planOf = (no) => {
  const m = M[no];
  if (!m || SET === 'v4') return m;
  const s = pack.find((x) => x.no === no);
  if (no === 82) return ['QT 60002', to('QT-001')]; // user 2026-12-28: Ministry + Before Publish, a draft at 60002 like 001
  if (no === 83 && s.tier.startsWith('1')) return ['QT 60014', [['qt-central-to-recommendation', 'QT-001C', undefined, 'central-draft'], [P, 'QT-011', 'QT-002', 'publish-close'], cmt('OC'), // IS_BPK = 1 until QT-002 has submitted (user 2026-12-29)
    [P, 'QT-012', 'QT-012', 'open'], [P, 'QT-015', 'QT-015', 'ec'], ['qt-central-full', undefined, 'QT-016C', 'central-award']]];
  if (s.tier.startsWith('1') && sameStart(m[1], REC)) return [m[0], [...REC1, ...m[1].slice(REC.length)], m[2]];
  return m;
};
// set 52010700 extra environment (user 2026-12-28): scheduler rows dated mid-February 2027 (testing in January), 043 FC
// secretary = DO Procurement Board A 520107000012 (never a PB secretary → Assign FC Member, CMT 60206)
const ENV_OF2 = {
  17: { QA_PUBLISH_DAYS: days('2027-02-14') }, 18: { QA_PUBLISH_DAYS: days('2027-01-25') },
  19: { QA_PUBLISH_DAYS: days('2027-01-22'), QA_BRIEFING_DAYS: String(Number(days('2027-01-22')) + 2) }, 50: { QA_BID_DAYS: days('2027-02-15') },
  43: { QA_FC_SECRETARY: '520107000012' }, 70: { QA_LOA_APPROVAL: 'Yes' }, 71: { QA_LOA_APPROVAL: 'Yes' }, 72: { QA_LOA_APPROVAL: 'Yes' },
  51: { QA_BID_DAYS: '1', QA_BID_HOUR: '0' }, 52: { QA_BID_DAYS: '1', QA_BID_HOUR: '0' }, 83: { QA_QT_CONTRACT_TYPE: 'Central', QA_MOF_OFFICER: '870807564785', QA_LOA_AGENCY: '57040100' },
};
const idOf = (no) => `${set.prefix}-${String(no).padStart(3, '0')}`;
const fileOf = (no) => path.join(dir, `${idOf(no)}.json`);
const read = (no) => (fs.existsSync(fileOf(no)) ? JSON.parse(fs.readFileSync(fileOf(no), 'utf8')) : null);
const waiting = (r) => !!r?.notBefore && Date.parse(r.notBefore) > Date.now();
const fmt = (iso) => new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
if (arg('not-before')) {
  for (const kv of arg('not-before').split(',')) {
    const [no, when] = kv.split('=');
    const r = read(Number(no));
    if (!r) throw new Error(`${idOf(Number(no))}: no results file`);
    if (when && Number.isNaN(Date.parse(when))) throw new Error(`${kv}: not a date (use 2026-12-20T12:05)`);
    if (when) r.notBefore = new Date(when).toISOString(); else delete r.notBefore;
    fs.writeFileSync(fileOf(Number(no)), JSON.stringify(r, null, 2) + '\n');
    console.log(`${r.id}: ${when ? `continues after ${fmt(r.notBefore)}` : 'no wait date'}`);
  }
  process.exit(0);
}
// --plan: every scenario's parts (keys) in the chosen set, nothing run
if (process.argv.includes('--plan')) {
  for (const x of pack) { const p = planOf(x.no); console.log(`${idOf(x.no)} ${x.tier} ${p ? `${p[0]}: ${p[1].map((q) => q[3] ?? (q[1] ? `${q[0]}→${q[1]}` : q[0])).join(' | ')}` : 'NOT BUILT'}`); }
  process.exit(0);
}
if (process.argv.includes('--list')) {
  const by = {};
  for (const s of pack) {
    const r = read(s.no);
    const k = !planOf(s.no) ? 'NOT_BUILT' : waiting(r) ? 'WAITING_DATE' : r?.failed ? 'FAILED' : r?.done?.length === planOf(s.no)[1].length ? (planOf(s.no)[2] ? 'WAITING_FOR_SIT' : 'AT_TARGET') : r ? 'IN_PROGRESS' : 'NOT_RUN';
    (by[k] ??= []).push((r?.qt && k !== 'NOT_RUN' ? `${s.no}:${r.qt.slice(-4)}` : s.no) + (k === 'WAITING_DATE' ? `(after ${fmt(r.notBefore)})` : ''));
  }
  for (const [k, v] of Object.entries(by)) console.log(`${k} ${v.length}: ${v.join(' ')}`);
  process.exit(0);
}
const lane = arg('lane');
if (!lane) throw new Error('--lane <w1|w2> is required');

const FULFIL = { 'One-Off': 'One-off', 'Periodic (Schedule)': 'Periodic (Schedule)', 'Periodic (As & When)': 'Periodic (As And When)' };
// our price inside the pack's band; Open For per the BPK rule (Bumiputera only for RM50,000.01-100,000, otherwise All)
const PRICE = { '<200K (Quo)': 100000, '>200K - <=500K (Quo)': 300000, '>500K': 600000 };
const keyOf = (p) => p[3] ?? p[0];
const claims = path.join(root, '.data', 'SIT', 'locks');
fs.mkdirSync(claims, { recursive: true });
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const claimOf = (no) => path.join(claims, `scenario-${idOf(no)}.lock`);
const claim = (no) => {
  try { fs.writeFileSync(claimOf(no), String(process.pid), { flag: 'wx' }); return true; } catch { /* someone has it */ }
  const pid = Number(fs.readFileSync(claimOf(no), 'utf8'));
  if (pid === process.pid) return true;
  if (pid && alive(pid)) return false;
  fs.writeFileSync(claimOf(no), String(process.pid));
  return true;
};
const release = (no) => fs.rmSync(claimOf(no), { force: true });
const nowHm = () => new Date().toLocaleTimeString('en-GB');
const say = (m) => console.log(`${nowHm()} [${lane}] ${m}`);

/** Run the next part of a scenario. → 'done' (at target) | 'more' | 'failed' */
const step = (no) => {
  const s = pack.find((x) => x.no === no);
  const [target, parts] = planOf(no);
  const price = PRICE[s.band], fulfil = FULFIL[s.fulfilment];
  if ((s.contract === 'Central') !== set.central.includes(no) || s.type !== 'Open' || (s.ptj !== set.ptj) !== [80, 81].includes(no) || (s.siteVisit === 'Yes') !== (no === 19) || !price || !fulfil) throw new Error(`${idOf(no)}: a pack value is not supported by this runner: ${JSON.stringify(s)}`);
  const id = idOf(no);
  const r = read(no) ?? { id, target, done: [] };
  const save = () => fs.writeFileSync(fileOf(no), JSON.stringify(r, null, 2) + '\n');
  const i = r.done.length;
  if (i >= parts.length) return 'done';
  if (waiting(r)) { say(`${id}: waits for its date, continues after ${fmt(r.notBefore)} (${r.qt ?? 'no QT'})`); return 'wait'; }
  if (r.notBefore) { delete r.notBefore; save(); }
  if (r.done.some((d, k) => (d.key ?? d.flow) !== keyOf(parts[k]))) throw new Error(`${id}: the parts done do not match the plan`);
  const [flow, stop, from] = parts[i];
  r.lane = lane;
  const env = {
    ...process.env, QA_LOGIN_LOCK: '1', QA_QT_OWN_PTJ: '1', QA_TESTER: `hadishafiq-${lane}`, QA_QT_TITLE: `${id} ${set.title}`, QA_QT_CATEGORY: s.category === 'Services' ? 'Services' : 'Supply of Goods',
    QA_QT_FULFIL: fulfil, QA_QT_PRICE: String(price), QA_QT_DURATION: String(s.months), QA_QT_TIER: s.tier[0],
    ...(s.ptj !== '24010101' ? { QA_QT_PTJ: s.ptj } : {}),
    ...(s.siteVisit === 'Yes' ? { QA_QT_BRIEFING: '1' } : {}),
    QA_QT_OPENFOR: no === 15 || (price <= 100000 && no !== 16) ? 'Bumi' : 'All', // 015: Bumiputera above RM100,000 → BPK approval (60030)
    ...set.env,
    ...((SET === 'v4' ? ENV_OF : ENV_OF2)[no] ?? {}),
  };
  const resume = r.failed?.run && r.failed.key === keyOf(parts[i]);
  // a run lives in the folder of the lane (QA_TESTER) that started it: resume it there
  const runLane = resume ? (r.failed.runLane ?? r.failed.lane) : lane;
  env.QA_TESTER = `hadishafiq-${runLane}`;
  // the run's own lane is busy with another run (one run at a time per tester): park it, try again in 2 minutes
  if (resume && runLane !== lane) {
    let busy = 0;
    try { busy = JSON.parse(fs.readFileSync(path.join(root, '.data', 'SIT', `hadishafiq-${runLane}`, 'active-run.json'), 'utf8')).pid; } catch { /* no active run */ }
    if (busy && alive(busy)) { r.readyAt = Date.now() + 120_000; save(); say(`${id}: its run is in lane ${runLane}, which is busy; parked 2 min`); return 'more'; }
  }
  const a = resume ? ['cli/qa.mjs', 'resume', '--env', 'sit', '--run', r.failed.run, '--yes'] : ['cli/qa.mjs', 'run', '--env', 'sit', '--flow', flow, '--yes', ...(from ? ['--from', from] : []), ...(stop ? ['--to', stop] : []), ...(r.qt ? ['--input', `QT=${r.qt}`] : [])];
  if (i > 0 && !r.qt) throw new Error(`${id}: no QT number recorded`);
  const t0 = Date.now();
  say(`${id} ${keyOf(parts[i])}${stop ? ` to ${stop}` : ''} ${r.qt ?? ''}${resume ? ' (resume)' : ''}`);
  const p = spawnSync(process.execPath, a, { cwd: root, env, encoding: 'utf8', maxBuffer: 1 << 28 });
  const out = p.stdout + p.stderr;
  for (const l of out.split('\n')) if (/✖|BLOCKED|error|retry/i.test(l)) console.log(`   [${lane}] ${l.trim().slice(0, 260)}`);
  r.qt ??= out.match(/\bQT\d{15}\b/)?.[0];
  const run = out.match(/runs[\\/]([\w.-]+)[\\/]report/)?.[1];
  const ok = [...out.matchAll(/Result ([A-Z]+)/g)].at(-1)?.[1] === 'COMPLETED';
  const minutes = +((Date.now() - t0) / 60000).toFixed(1);
  if (!ok) {
    r.failed = { key: keyOf(parts[i]), flow, run: run ?? r.failed?.run, runLane, lane, minutes, at: new Date().toISOString() };
    // a date guard refused before doing anything: wait for the date (5 min past it), allow that step once more, not a failure
    const due = out.match(/publish date (\d\d)\/(\d\d)\/(\d{4})(?: (\d\d):(\d\d))? has not come yet/);
    const failedStep = [...out.matchAll(/✖ FAILED (\S+)/g)].at(-1)?.[1];
    if (due && failedStep && r.failed.run) {
      const [, d, m, y, hh = '00', mm = '00'] = due;
      r.notBefore = new Date(Date.parse(`${y}-${m}-${d}T${hh}:${mm}:00+08:00`) + 5 * 60_000).toISOString();
      const g = spawnSync(process.execPath, ['cli/qa.mjs', 'retry', '--env', 'sit', '--run', r.failed.run, '--step', failedStep], { cwd: root, env, encoding: 'utf8' });
      r.failed.note = `date guard: ${failedStep} refused, nothing done; retry ${g.status === 0 ? 'granted' : 'NOT granted (grant it by hand)'}`;
      save();
      say(`${id}: ${failedStep} must wait for the publish date; continues after ${fmt(r.notBefore)} (${r.qt}, run ${r.failed.run})`);
      return 'wait';
    }
    save(); say(`${id}: STOPPED in ${keyOf(parts[i])} (${r.qt ?? 'no QT'}, run ${run})`); return 'failed';
  }
  delete r.failed;
  r.done.push({ key: keyOf(parts[i]), flow, run, minutes, at: new Date().toISOString() });
  // park: after a CMT part SIT needs 5 minutes; a part may name its own wait in minutes (part[4], e.g. a running bidding)
  // or a function giving a date: the scenario then waits for that date (notBefore: the lane skips it, a later call continues)
  const park = flow === 'qt-wip-cmt' ? 5 : parts[i][4];
  delete r.readyAt;
  if (typeof park === 'function') { r.notBefore = park().toISOString(); say(`${id}: continues after ${fmt(r.notBefore)}`); }
  else if (park) { r.readyAt = Date.now() + park * 60_000; say(`${id}: parked ${park} min`); }
  save();
  if (r.done.length < parts.length) return 'more';
  say(`${id}: ${r.qt} ${planOf(no)[2] ? `STOPPED ON PURPOSE, ${planOf(no)[2]}` : `AT TARGET ${target}`} (${r.done.reduce((n, d) => n + d.minutes, 0).toFixed(1)} min of work)`);
  return 'done';
};

const queue = arg('only').split(',').map(Number).filter((no) => {
  if (!planOf(no)) { say(`${idOf(no)}: not built yet, skipped`); return false; }
  // set 52010700: 015/016 need PTJ IS_BPK = 1, switched on (sitExecute, audited) only for their window (user 2026-12-28)
  if (SET !== 'v4' && [15, 16].includes(no) && process.env.QA_BPK_WINDOW !== '1') { say(`${idOf(no)}: needs the BPK window (QA_BPK_WINDOW=1 after IS_BPK = 1), skipped`); return false; }
  const r = read(no);
  if (r?.done.length === planOf(no)[1].length) { say(`${idOf(no)}: already at target`); return false; }
    return true;
});
const maxOpen = Number(arg('open') ?? 3);
const open = [];
let bad = 0;
while (queue.length || open.length) {
  const ready = (no) => (read(no)?.readyAt ?? 0) <= Date.now();
  // a parked QT that is ready again goes first, then a new scenario; wait only when there is nothing else to do
  let no = open.find(ready);
  while (no === undefined && open.length < maxOpen && queue.length) {
    const next = queue.shift();
    const r = read(next);
    if (r?.done.length === planOf(next)[1].length) continue;
    if (claim(next)) { open.push(next); if (ready(next)) no = next; } else say(`${idOf(next)}: taken by the other lane`);
  }
  if (no === undefined) {
    if (!open.length) continue;
    await new Promise((r) => setTimeout(r, 5000));
    continue;
  }
  const res = step(no);
  if (res !== 'more') { open.splice(open.indexOf(no), 1); release(no); }
  if (res === 'wait') continue; // waits for a date: neither a failure nor a success
  bad = res === 'failed' ? bad + 1 : 0;
  if (bad === 2) { say(`two failures in a row: lane stopped (open: ${open.join(', ') || 'none'})`); open.forEach(release); process.exit(1); }
}
say('lane finished');
