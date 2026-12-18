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
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
const dir = path.join(root, '.data', 'SIT', 'wip-qt-v4');
const pack = JSON.parse(fs.readFileSync(path.join(dir, 'pack-v4.json'), 'utf8'));
const P = 'qt-to-recommendation-no-bpk', B = 'qt-to-recommendation', SF = ['qt-supplier-finalization'];
const at = (id) => [`qt-wip-${id}`];
// a part = [flow, last step, first step, key]; after a CMT part SIT needs 5 minutes
const cmt = (c) => ['qt-wip-cmt', undefined, undefined, `cmt-${c}`];
const CLOSED = [P, 'QT-011'];
const OC = [CLOSED, cmt('OC')]; // also the 1 tier EC
const TEC = [...OC, [P, 'QT-013', 'QT-012', 'oc'], cmt('TEC')];
const FEC = [...TEC, [P, 'QT-014', 'QT-014', 'tec'], cmt('FEC')];
const REC = [...FEC, [P, 'QT-015', 'QT-015', 'fec']]; // QT 60023
const to = (step) => [[P, step]];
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
  43: ['CMT 60206', [...REC, at(60206)]],
  44: ['SF 62200', [...REC, at(62200)]],
  45: ['SF 62201', [...REC, ['qt-wip-sf-decision']]],
  46: ['SF 62229', [...REC, at(62210), ['qt-wip-rv-fc']]],
  47: ['SF 62210', [...REC, at(62210)]],
  48: ['SF 62211', [...REC, at(62211)]],
  49: ['SF 62204', [...REC, ['qt-wip-sf-decision'], ['qt-wip-bidding']]],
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
  77: ['QT 60014', [...REC, SF, ['qt-loa-no-loi']]],
  // Closed (QC) = a Quotation closed, (PB) = a Tender closed; 080 / 081 the same on the Sabah / Sarawak PTJ
  78: ['QT 60022', to('QT-011')],
  79: ['QT 60022', to('QT-011')],
  80: ['QT 60022', to('QT-011')],
  81: ['QT 60022', to('QT-011')],
  82: ['QT 60002', [['qt-central-to-recommendation', 'QT-001C']]],
  83: ['QT 60014', [['qt-central-full']]],
};
const idOf = (no) => `QT-WIP-${String(no).padStart(3, '0')}`;
const fileOf = (no) => path.join(dir, `${idOf(no)}.json`);
const read = (no) => (fs.existsSync(fileOf(no)) ? JSON.parse(fs.readFileSync(fileOf(no), 'utf8')) : null);
if (process.argv.includes('--list')) {
  const by = {};
  for (const s of pack) {
    const r = read(s.no);
    const k = !M[s.no] ? 'NOT_BUILT' : r?.failed ? 'FAILED' : r?.done?.length === M[s.no][1].length ? (M[s.no][2] ? 'WAITING_FOR_SIT' : 'AT_TARGET') : r ? 'IN_PROGRESS' : 'NOT_RUN';
    (by[k] ??= []).push(r?.qt && k !== 'NOT_RUN' ? `${s.no}:${r.qt.slice(-4)}` : s.no);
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
  const [target, parts] = M[no];
  const price = PRICE[s.band], fulfil = FULFIL[s.fulfilment];
  if ((s.contract === 'Central') !== [82, 83].includes(no) || s.type !== 'Open' || (s.ptj !== '24010101') !== [80, 81].includes(no) || (s.siteVisit === 'Yes') !== (no === 19) || !price || !fulfil) throw new Error(`${idOf(no)}: a pack value is not supported by this runner: ${JSON.stringify(s)}`);
  const id = idOf(no);
  const r = read(no) ?? { id, target, done: [] };
  const save = () => fs.writeFileSync(fileOf(no), JSON.stringify(r, null, 2) + '\n');
  const i = r.done.length;
  if (i >= parts.length) return 'done';
  if (r.done.some((d, k) => (d.key ?? d.flow) !== keyOf(parts[k]))) throw new Error(`${id}: the parts done do not match the plan`);
  const [flow, stop, from] = parts[i];
  r.lane = lane;
  const env = {
    ...process.env, QA_LOGIN_LOCK: '1', QA_QT_OWN_PTJ: '1', QA_TESTER: `hadishafiq-${lane}`, QA_QT_TITLE: `${id} V4`, QA_QT_CATEGORY: s.category === 'Services' ? 'Services' : 'Supply of Goods',
    QA_QT_FULFIL: fulfil, QA_QT_PRICE: String(price), QA_QT_DURATION: String(s.months), QA_QT_TIER: s.tier[0],
    ...(s.ptj !== '24010101' ? { QA_QT_PTJ: s.ptj } : {}),
    ...(s.siteVisit === 'Yes' ? { QA_QT_BRIEFING: '1' } : {}),
    QA_QT_OPENFOR: no === 15 || (price <= 100000 && no !== 16) ? 'Bumi' : 'All', // 015: Bumiputera above RM100,000 → BPK approval (60030)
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
  if (!ok) { r.failed = { key: keyOf(parts[i]), flow, run: run ?? r.failed?.run, runLane, lane, minutes, at: new Date().toISOString() }; save(); say(`${id}: STOPPED in ${keyOf(parts[i])} (${r.qt ?? 'no QT'}, run ${run})`); return 'failed'; }
  delete r.failed;
  r.done.push({ key: keyOf(parts[i]), flow, run, minutes, at: new Date().toISOString() });
  if (flow === 'qt-wip-cmt') r.readyAt = Date.now() + 5 * 60_000; else delete r.readyAt;
  save();
  if (r.done.length < parts.length) return 'more';
  say(`${id}: ${r.qt} ${M[no][2] ? `STOPPED ON PURPOSE, ${M[no][2]}` : `AT TARGET ${target}`} (${r.done.reduce((n, d) => n + d.minutes, 0).toFixed(1)} min of work)`);
  return 'done';
};

const queue = arg('only').split(',').map(Number).filter((no) => {
  if (!M[no]) { say(`${idOf(no)}: not built yet, skipped`); return false; }
  const r = read(no);
  if (r?.done.length === M[no][1].length) { say(`${idOf(no)}: already at target`); return false; }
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
    if (r?.done.length === M[next][1].length) continue;
    if (claim(next)) { open.push(next); if (ready(next)) no = next; } else say(`${idOf(next)}: taken by the other lane`);
  }
  if (no === undefined) {
    if (!open.length) continue;
    await new Promise((r) => setTimeout(r, 5000));
    continue;
  }
  const res = step(no);
  if (res !== 'more') { open.splice(open.indexOf(no), 1); release(no); }
  bad = res === 'failed' ? bad + 1 : 0;
  if (bad === 2) { say(`two failures in a row: lane stopped (open: ${open.join(', ') || 'none'})`); open.forEach(release); process.exit(1); }
}
say('lane finished');
