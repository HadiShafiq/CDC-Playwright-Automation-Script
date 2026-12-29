// WIP Normal QT pack V4: one Excel that maps every scenario (83) to its documents, from the QT to the last document it
// reached (LOI, LOA, bidding schedule, contract), with each document's current SIT status. READ-ONLY (SELECTs only).
//   TEST_ENV=SIT [QA_SET=52010700] npx tsx scripts/wip-qt-mapping.ts [out.xlsx]
import fs from 'node:fs';
import path from 'node:path';
import ExcelJS from 'exceljs';
import { sitQuery as rawQuery } from '../support/core/sit-db';
const sitQuery = (sql: string) => { try { return rawQuery(sql); } catch (e) { fs.writeSync(2, `FAILED SQL:\n${sql}\n`); throw e; } };

const SETS = {
  v4: { dir: 'wip-qt-v4', pack: 'pack-v4.json', prefix: 'QT-WIP', name: 'pack V4', out: 'WIP-QT-V4-mapping.xlsx' },
  52010700: { dir: 'wip-qt-52010700', pack: 'pack.json', prefix: 'NQT-WIP', name: 'PTJ 52010700', out: 'WIP-QT-52010700-mapping.xlsx' },
};
const SET = (process.env.QA_SET ?? 'v4') as keyof typeof SETS;
const set = SETS[SET];
if (!set) throw new Error(`QA_SET ${SET}: unknown`);
const dir = path.join('.data', 'SIT', set.dir);
const out = process.argv[2] ?? path.join(dir, set.out);
// remarks a tester needs, by scenario (set 52010700)
const REMARK: Record<number, string> = SET === 'v4' ? {} : {
  15: 'BPK approval: created while IS_BPK of PTJ 52010700 was 1 (back to 0).',
  16: 'Not at target yet: BPK may approve only after the publish date 30/12/2026 12:00 (gives 60031).',
  60: 'Multiple LOI: AINHALIM ENTERPRISE = LOI 1, FIRST ALLIED = LOI 2.',
  76: 'Status simulated in the SIT DB (QT 60045 + SF 62216): for screens, lists and reports, not to continue the workflow.',
  77: 'LOA completed (62506). SIT\'s morning batch moves the QT from 60013 to 60014 (expected 30/12/2026, about 06:30).',
  82: 'Ministry instead of Central in the pack (user decision 28/12/2026).',
  83: 'Central contract. LOA Agency = 57040100 Penjara Taiping, the only one SIT offered.',
};
type Pack = { no: number; contract: string; category: string; method: string; fulfilment: string; type: string; months: number; band: string; stage: string; substage: string; tier: string; siteVisit: string | null; ptj: string; target: string };
const pack: Pack[] = JSON.parse(fs.readFileSync(path.join(dir, set.pack), 'utf8'));
const id3 = (n: number) => String(n).padStart(3, '0');
const result = (n: number) => { const f = path.join(dir, `${set.prefix}-${id3(n)}.json`); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : undefined; };
const spent = (n: number) => fs.readdirSync(dir).filter((f) => f.startsWith(`${set.prefix}-${id3(n)}.old-`)).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).qt).filter(Boolean);

const rows = pack.map((s) => ({ s, r: result(s.no), old: spent(s.no) as string[] }));
const qts = [...new Set(rows.map((x) => x.r?.qt).filter(Boolean))] as string[];
const inList = qts.filter((q) => /^QT\d{15}$/.test(q)).map((q) => `'${q}'`).join(',\n'); // one QT per line: SQL*Plus 10.2 refuses input lines over 2499 characters
const STATUS = (alias: string) => `(select e.status_name from ngep_sit.pm_status_desc e where e.status_id = ${alias} and e.language_code = 'en' and rownum = 1)`; // alias must be qualified (t.status_id), else it binds to e

console.log(`${qts.length} QTs: reading SIT …`);
const qtInfo = new Map(sitQuery(`select q.qt_no, q.qt_title, v.org_code, v.org_name from ngep_sit.sc_qt q
  left join ngep_sit.pm_org_validity v on v.org_profile_id = q.org_profile_id and v.record_status = 1 where q.qt_no in (${inList})`).map((r) => [r[0], r]));
// current status of each QT workflow type (QT, CMT, OC, TEC, FEC, SF, BPK, QC …), doc_id = qt_id (LI has its own id)
const wf = sitQuery(`select qt_no, doc_type, status_id, null, to_char(created_date, 'YYYY-MM-DD HH24:MI') from (
    select q.qt_no, w.doc_type, w.status_id, w.created_date, row_number() over (partition by q.qt_no, w.doc_type order by w.created_date desc, w.workflow_status_id desc) rn
    from ngep_sit.sc_workflow_status w join ngep_sit.sc_qt q on q.qt_id = w.doc_id
    where q.qt_no in (${inList}) and w.doc_type in ('QT','CMT','BPK','OC','TEC','FEC','EC','SF','SE','PCB','DAR','QC','PTJ','QDR','EPV','BSA')
  ) t where rn = 1`);
const loi = sitQuery(`select qt_no, loi_no, supplier_name, status_id, null, to_char(created_date, 'YYYY-MM-DD HH24:MI') from (
    select q.qt_no, l.loi_no, x.supplier_name, w.status_id, w.created_date, row_number() over (partition by l.loi_id order by w.created_date desc, w.workflow_status_id desc) rn
    from ngep_sit.sc_loi l join ngep_sit.sc_loi_loa x on x.loi_loa_id = l.loi_loa_id join ngep_sit.sc_qt q on q.qt_id = x.doc_id
    left join ngep_sit.sc_workflow_status w on w.doc_id = l.loi_id and w.doc_type = 'LI'
    where q.qt_no in (${inList})) t where rn = 1 order by loi_no`);
const loa = sitQuery(`select qt_no, loa_no, supplier_name, status_id, null, to_char(created_date, 'YYYY-MM-DD HH24:MI') from (
    select q.qt_no, a.loa_no, x.supplier_name, w.status_id, w.created_date, row_number() over (partition by a.loa_id order by w.created_date desc, w.workflow_status_id desc) rn
    from ngep_sit.sc_loa a join ngep_sit.sc_loi_loa x on x.loi_loa_id = a.loi_loa_id join ngep_sit.sc_qt q on q.qt_id = x.doc_id
    left join ngep_sit.sc_workflow_status w on w.doc_id = a.loa_id and w.doc_type = 'LA'
    where q.qt_no in (${inList})) t where rn = 1 order by loa_no`);
const bid = sitQuery(`select b.doc_no, s.bid_no, s.status_id, null, to_char(s.created_date, 'YYYY-MM-DD HH24:MI')
  from ngep_sit.sc_bid b join ngep_sit.sc_bid_schedule s on s.bid_id = b.bid_id where b.doc_no in (${inList}) and s.record_status = 1 order by s.bid_no`);
const ct = sitQuery(`select a.loa_no, c.contract_no from ngep_sit.ct_contract c join ngep_sit.sc_loa a on a.loa_id = c.loa_id
  join ngep_sit.sc_loi_loa x on x.loi_loa_id = a.loi_loa_id join ngep_sit.sc_qt q on q.qt_id = x.doc_id where q.qt_no in (${inList})`);

// submitted proposals per QT (supplier names)
const proposals = new Map<string, string[]>();
for (const [qt, sup] of sitQuery(`select q.qt_no, p.supplier_name from ngep_sit.sc_qt_proposal p join ngep_sit.sc_qt_supplier s on s.qt_supplier_id = p.qt_supplier_id
  join ngep_sit.sc_qt q on q.qt_id = s.qt_id where p.is_submitted = 1 and q.qt_no in (${inList}) order by q.qt_no, p.supplier_name`)) proposals.set(qt, [...(proposals.get(qt) ?? []), sup]);

type Doc = { qt: string; type: string; no: string; status: string; name: string; at: string; note?: string };
const docs: Doc[] = [];
for (const [qt, type, st, name, at] of wf) docs.push({ qt, type: type === 'QT' ? 'QT' : `QT:${type}`, no: qt, status: st, name, at });
for (const [qt, no, sup, st, name, at] of loi) docs.push({ qt, type: 'LI (Letter of Intent)', no, status: st, name, at, note: sup });
for (const [qt, no, sup, st, name, at] of loa) docs.push({ qt, type: 'LA (Letter of Acceptance)', no, status: st, name, at, note: sup });
for (const [qt, no, st, name, at] of bid) docs.push({ qt, type: 'BD (Bidding schedule)', no, status: st, name, at });
// status names in one query (a correlated sub-select per row was too slow for sqlplus' 60 s)
const ids = [...new Set(docs.map((d) => d.status).filter((s) => /^\d+$/.test(s)))];
const names = new Map<string, string>();
if (ids.length) for (const [sid, en] of sitQuery(`select status_id, max(status_name) from ngep_sit.pm_status_desc where language_code = 'en' and status_id in (${ids.join(',')}) group by status_id`)) names.set(sid, en);
for (const d of docs) d.name = names.get(d.status) ?? '';
const ctOf = new Map(ct.map(([la, c]) => [la, c]));
for (const d of [...docs]) if (d.type.startsWith('LA') && ctOf.get(d.no)) docs.push({ qt: d.qt, type: 'CT (Contract)', no: ctOf.get(d.no)!, status: '', name: '', at: '', note: `from ${d.no}` });

const ORDER = ['QT', 'QT:CMT', 'QT:BPK', 'QT:OC', 'QT:TEC', 'QT:FEC', 'QT:EC', 'QT:SF', 'QT:QC'];
const rank = (t: string) => (ORDER.indexOf(t) + 1 || ORDER.length + 1);
const docsOf = (qt?: string) => (qt ? docs.filter((d) => d.qt === qt).sort((a, b) => rank(a.type) - rank(b.type) || a.type.localeCompare(b.type) || a.no.localeCompare(b.no)) : []);
// target "LA 62501", "QT 60045 / SF 62216", "BD 63350": every "TYPE ID" pair must be a current status of one of the docs
// a target written as a name ("BD Pending Online Bidding"): the type's current status name must match
const reached = (target: string, ds: Doc[]) => {
  const isType = (d: Doc, t: string) => d.type === t || d.type === `QT:${t}` || d.type.startsWith(`${t} `);
  const pairs = [...target.matchAll(/([A-Z]{2,3}) (\d{5})/g)];
  if (!pairs.length) {
    const [, t, name] = target.match(/^([A-Z]{2,3}) (.+)$/) ?? [];
    return !!t && ds.some((d) => isType(d, t) && d.name.trim().toLowerCase() === name.trim().toLowerCase());
  }
  return pairs.every(([, t, id]) => ds.some((d) => d.status === id && isType(d, t)));
};

const wb = new ExcelJS.Workbook();
wb.creator = 'ePerolehan SIT QA framework';
const font = { name: 'Arial', size: 10 };
const head = (ws: ExcelJS.Worksheet) => {
  ws.getRow(1).eachCell((c) => { c.font = { ...font, bold: true, color: { argb: 'FFFFFFFF' } }; c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2F5496' } }; c.alignment = { vertical: 'middle', wrapText: true }; });
  ws.views = [{ state: 'frozen', ySplit: 1 }];
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: ws.columnCount } };
};

// Sheet 1: one row per scenario
const m = wb.addWorksheet('Mapping');
m.columns = [
  { header: 'No', key: 'no', width: 6 }, { header: 'Scenario ID', key: 'id', width: 13 }, { header: `Target status (${set.name})`, key: 'ptarget', width: 34 },
  { header: 'Target (status ID)', key: 'target', width: 20 }, { header: 'Reached in SIT DB', key: 'ok', width: 11 },
  { header: 'QT No', key: 'qt', width: 20 }, { header: 'QT current status', key: 'qtst', width: 40 }, { header: 'Remark', key: 'remark', width: 46 },
  { header: 'Proposals submitted', key: 'prop', width: 34 }, { header: 'Supplier on LOI / LOA', key: 'win', width: 28 },
  { header: 'Committee (CMT) current', key: 'cmt', width: 34 }, { header: 'Supplier Finalization (SF) current', key: 'sf', width: 40 },
  { header: 'LOI No (LI) + status', key: 'li', width: 42 }, { header: 'LOA No (LA) + status', key: 'la', width: 42 },
  { header: 'Bidding No (BD) + status', key: 'bd', width: 36 }, { header: 'Contract No (CT)', key: 'ct', width: 20 },
  { header: 'Last document (furthest)', key: 'last', width: 22 }, { header: 'Other statuses (OC/TEC/FEC/BPK/QC …)', key: 'other', width: 60 },
  { header: 'Method', key: 'method', width: 10 }, { header: 'Category', key: 'cat', width: 16 }, { header: 'Fulfilment', key: 'ful', width: 20 },
  { header: 'Value band', key: 'band', width: 18 }, { header: 'Tier', key: 'tier', width: 8 }, { header: 'Contract', key: 'contract', width: 10 },
  { header: 'Stage / sub-stage', key: 'stage', width: 34 }, { header: 'PTJ', key: 'ptj', width: 10 }, { header: 'PTJ name', key: 'ptjname', width: 44 },
  { header: 'QT title', key: 'title', width: 34 }, { header: 'Earlier QTs (spent, not for testing)', key: 'old', width: 24 },
];
const fmt = (d: Doc) => `${d.no}: ${d.status} ${d.name}`.trim();
let okCount = 0;
for (const { s, r, old } of rows) {
  const ds = docsOf(r?.qt);
  const by = (t: string) => ds.filter((d) => d.type === t);
  const li = ds.filter((d) => d.type.startsWith('LI')), la = ds.filter((d) => d.type.startsWith('LA')), bd = ds.filter((d) => d.type.startsWith('BD')), cts = ds.filter((d) => d.type.startsWith('CT'));
  const last = cts.at(-1) ?? la.at(-1) ?? li.at(-1) ?? bd.at(-1);
  const ok = r?.qt ? reached(r.target, ds) : false;
  if (ok) okCount++;
  const info = r?.qt ? qtInfo.get(r.qt) : undefined;
  const row = m.addRow({
    no: s.no, id: `${set.prefix}-${id3(s.no)}`, ptarget: s.target, target: r?.target ?? '', ok: ok ? 'Yes' : 'No', qt: r?.qt ?? '',
    remark: REMARK[s.no] ?? '', prop: (proposals.get(r?.qt) ?? []).join('\n'), win: [...new Set([...li, ...la].map((d) => d.note))].join('\n'),
    qtst: by('QT').map((d) => `${d.status} ${d.name}`).join(''), cmt: by('QT:CMT').map((d) => `${d.status} ${d.name}`).join(''), sf: by('QT:SF').map((d) => `${d.status} ${d.name}`).join(''),
    li: li.map((d) => `${fmt(d)}${d.note ? ` (${d.note})` : ''}`).join('\n'), la: la.map((d) => `${fmt(d)}${d.note ? ` (${d.note})` : ''}`).join('\n'),
    bd: bd.map(fmt).join('\n'), ct: cts.map((d) => d.no).join('\n'), last: last ? last.no : r?.qt ?? '',
    other: ds.filter((d) => !['QT', 'QT:CMT', 'QT:SF'].includes(d.type) && d.type.startsWith('QT')).map((d) => `${d.type.slice(3)} ${d.status} ${d.name}`).join('\n'),
    method: s.method, cat: s.category, ful: s.fulfilment, band: s.band, tier: s.tier, contract: s.contract, stage: [s.stage, s.substage].filter(Boolean).join(' / '),
    ptj: info?.[2] ?? s.ptj, ptjname: info?.[3] ?? '', title: info?.[1] ?? '', old: old.join('\n'),
  });
  row.eachCell((c) => { c.font = font; c.alignment = { vertical: 'top', wrapText: true }; });
  row.getCell('ok').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: ok ? 'FFC6EFCE' : 'FFFFC7CE' } };
}
head(m);

// Sheet 2: one row per document
const d2 = wb.addWorksheet('Documents');
d2.columns = [
  { header: 'No', key: 'no', width: 6 }, { header: 'Scenario ID', key: 'id', width: 13 }, { header: 'QT No', key: 'qt', width: 20 }, { header: 'Document type', key: 'type', width: 26 },
  { header: 'Document No', key: 'docno', width: 22 }, { header: 'Current status ID', key: 'st', width: 10 }, { header: 'Current status', key: 'name', width: 60 },
  { header: 'Since', key: 'at', width: 17 }, { header: 'Supplier / note', key: 'note', width: 40 },
];
for (const { s, r } of rows) for (const d of docsOf(r?.qt)) {
  const row = d2.addRow({ no: s.no, id: `${set.prefix}-${id3(s.no)}`, qt: d.qt, type: d.type, docno: d.no, st: d.status ? Number(d.status) : '', name: d.name, at: d.at, note: d.note ?? '' });
  row.eachCell((c) => { c.font = font; c.alignment = { vertical: 'top', wrapText: true }; });
}
head(d2);

// Sheet 3: notes
const n = wb.addWorksheet('Notes');
n.columns = [{ header: 'Item', key: 'k', width: 34 }, { header: 'Value', key: 'v', width: 110 }];
const notes: [string, string | { formula: string }][] = [
  ['Generated', new Date().toLocaleString('en-GB', { timeZone: 'Asia/Kuala_Lumpur' }) + ' (Malaysia time), from the SIT database (read-only)'],
  ['Scenarios', { formula: "COUNTA(Mapping!A2:A1000)" }],
  ['Reached in SIT DB = Yes', { formula: 'COUNTIF(Mapping!E2:E1000,"Yes")' }],
  ['Source of scenarios', `WIP Normal QT ${set.name} (.data/SIT/${set.dir}/${set.pack}); QT per scenario from ${set.prefix}-NNN.json`],
  ['Reached in SIT DB', 'Yes = every "TYPE status-id" of the Target is the CURRENT status of one of the scenario\'s documents now'],
  ['Statuses are live', SET !== 'v4' ? 'Data changes when somebody acts on it. SIT\'s scheduler moves the dated scenarios by itself (017, 018, 019 and 050 are dated around mid-February 2027)' : 'Data changes when somebody acts on it: the SIT scheduler moves 019 (closing 14/02/2027 12:00), 017 (publish 14/02/2027 12:00), 018 (closing 15/02/2027 12:00) and 050 (bidding 15/02/2027 10:00)'],
  ['QT:XXX rows', 'workflows that live on the QT number itself (CMT committee, OC/TEC/FEC evaluation, SF supplier finalization, BPK, QC cancel …)'],
  ['Earlier QTs (spent)', SET !== 'v4' ? 'QTs of earlier attempts (most have only one proposal), replaced by the QT in column F; do not use them for testing' : 'QTs of earlier attempts that did not reach the target; do not use them for testing'],
  SET !== 'v4' ? ['Suppliers', 'Every QT that reached the proposal stage has two proposals: AINHALIM ENTERPRISE (the winner) and FIRST ALLIED SECURITY SERVICES SDN. BHD.'] : ['PTJ 24010101', 'PTJ 3: Bahagian Pentadbiran - Cawangan Kewangan - Kementerian Kewangan (080 = Sabah 42140301, 081 = Kuching 24010301)'],
];
for (const [k, v] of notes) { const row = n.addRow({ k, v }); row.eachCell((c) => { c.font = font; c.alignment = { vertical: 'top', wrapText: true, horizontal: 'left' }; }); }
head(n);
n.autoFilter = undefined as any;

wb.xlsx.writeFile(out).then(() => {
  console.log(`${rows.length} scenarios, ${docs.length} documents, reached ${okCount}/${rows.length} → ${out}`);
});
