// WIP Direct LOA data prep (CR #28370, 56 scenarios, SIT only; user 2026-12-09).
// Reads the scenario workbook (WIP_DLOA_56_Claude_Data_Prep.xlsx, sheet "Scenario Review"), maps every scenario to a
// Direct LOA flow + run variables, and runs them one at a time with `npm run qa -- run`. Results (LOA no., status,
// run id) go to .data/SIT/wip-dloa/results.json; a scenario with a result is never run again (no blind repeat).
//   node scripts/wip-dloa.mjs --xlsx <path> --plan                 list the mapping, run nothing
//   node scripts/wip-dloa.mjs --xlsx <path> --only 2,3 [--dry]     run some scenarios (--dry prints the commands)
//   node scripts/wip-dloa.mjs --xlsx <path> --targets 62500,62504  run every scenario with these target statuses
// Creator: Desk Officer 881204115188 (PTJ 3, 24010101); supplier AINHALIM ENTERPRISE (login of KAT-030, nurulainmof).
// Another PTJ (user 2026-12-15): --ptj 52010700 --desk-officer 520107000001 → results in .data/SIT/wip-dloa-52010700/,
// so the first 56 (PTJ 24010101, .data/SIT/wip-dloa/) are never touched. Officer passwords: credentials.xlsx "*" row.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import JSZip from 'jszip';

const root = path.resolve(import.meta.dirname, '..');
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
const has = (k) => process.argv.includes(`--${k}`);
const PTJ = arg('ptj');
const outDir = path.join(root, '.data', 'SIT', PTJ ? `wip-dloa-${PTJ}` : 'wip-dloa');
const resultsFile = path.join(outDir, 'results.json');
if (PTJ && !arg('desk-officer')) throw new Error('--ptj needs --desk-officer <login of that PTJ>');
const DESK_OFFICER = arg('desk-officer') ?? '881204115188';
const SUPPLIER = arg('supplier') ?? 'AINHALIM ENTERPRISE';
// LOA signer name as the signer search finds it in the creator's PTJ (default: the Katalon data's signer)
const SIGNER = arg('signer');

/* ---------- workbook ---------- */
const np = (s) => s.replace(/<(\/?)x:/g, '<$1');
const dec = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&amp;/g, '&');
async function readSheet(file, name) {
  const z = await JSZip.loadAsync(fs.readFileSync(file));
  const g = async (p) => np(await z.file(p).async('string'));
  const ss = [...(await g('xl/sharedStrings.xml')).matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => dec([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('')));
  const wb = await g('xl/workbook.xml'), rels = await g('xl/_rels/workbook.xml.rels');
  const sh = [...wb.matchAll(/<sheet [^>]*?name="([^"]+)"[^>]*?r:id="([^"]+)"/g)].find((m) => dec(m[1]) === name);
  if (!sh) throw new Error(`sheet "${name}" not in ${file}`);
  const target = rels.match(new RegExp(`<Relationship [^>]*Id="${sh[2]}"[^>]*>`))[0].match(/Target="([^"]+)"/)[1];
  const x = await g('xl/' + target.replace(/^\/?xl\//, ''));
  const rows = [];
  for (const r of x.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = [];
    for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const col = c[1].split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1;
      const t = c[2].match(/t="(\w+)"/)?.[1], v = c[3]?.match(/<v>([\s\S]*?)<\/v>/)?.[1], is = c[3]?.match(/<is>([\s\S]*?)<\/is>/)?.[1];
      cells[col] = (t === 's' ? ss[+v] : is ? dec([...is.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join('')) : dec(v ?? '')).replace(/\s+/g, ' ').trim();
    }
    rows.push(Array.from(cells, (v) => v ?? ''));
  }
  return rows;
}

/* ---------- mapping ---------- */
const STATUS = {
  'Pending Letter Of Acceptance Submission': 62500,
  'Pending Letter Of Acceptance Approval': 62501,
  'Pending Letter Of Acceptance Revision': 62502,
  'Pending Letter Of Acceptance Revision Aprroval': 62508,
  // user 2026-12-09: "(Supplier Action)" in the workbook = 62504 (62520 never happens on a Quotation/Tender LOA)
  "Pending Acknowledgement Receipt's Letter Of Acceptance (Supplier Action)": 62504,
  "Pending Verification of Acknowledgement Receipt's Letter Of Acceptance": 62505,
  'Letter of Acceptance Completed': 62506,
  'Letter of Acceptance Rejected': 62507,
  'Letter of Acceptance Cancelled': 62509,
};
const QT_TYPE = { Open: 1, International: 2, 'Limited Tendering': 3, 'Manual QT': 4, 'Selective Tendering': 5, 'Request for Proposal': 6, 'PK7 /WP Item': 7 };
const FULFIL = { 'One - Off': 1, 'Periodic (Schedule)': 2, 'Periodic (As & When)': 3 };
const AMOUNT = { '<200K (Quo)': 100000, '>200k - <=500K (Quo)': 300000, '> 500k': 600000 };
const ITEM = { Product: 'product', Service: 'services', 'Product + Service': 'product-services' };
const SUPPLIER_STEP = { product: 'KAT-007', services: 'KAT-008', 'product-services': 'KAT-009' };

export function mapScenario(s) {
  const qt = QT_TYPE[s.qtType], fulfil = FULFIL[s.fulfilment], item = ITEM[s.item], target = STATUS[s.target], amount = AMOUNT[s.amount];
  const bad = Object.entries({ qt, fulfil, item, target, amount }).filter(([, v]) => v == null).map(([k]) => k);
  if (bad.length) throw new Error(`${s.id}: no mapping for ${bad.join(', ')}`);
  const flow = `dloa-${qt <= 6 ? 'open-' : ''}${fulfil === 1 ? 'oneoff' : 'schedule'}-${item}`;
  const flows = JSON.parse(fs.readFileSync(path.join(root, 'registry', 'workflows', 'direct-loa.json'), 'utf8')).flows;
  const f = flows.find((x) => x.id === flow);
  if (!f) throw new Error(`${s.id}: flow ${flow} not in the registry`);
  const req = f.steps[0], sup = SUPPLIER_STEP[item];
  // approval route (Required Online Verification = Yes) for 62501 and the revision statuses. SIT history (2026-12-09):
  // 62501 > 62502 approver (task Approve Manual LOA > Revise Manual LOA), 62502 > 62508 resubmit, 62504 > 62507 the
  // SUPPLIER rejects (474 cases, MOF logins), 62500 > 62509 the requisitioner cancels the saved draft (77 cases)
  const approval = [62501, 62502, 62508].includes(target);
  const vars = {
    SupplierName: SUPPLIER, TitleLetterofAcceptance: s.title, ...(SIGNER ? { LOASigner: SIGNER } : {}),
    ContractType: s.contractType === 'Central' ? 2 : 1, ProcurementTypeCategory: s.category === 'Services' ? 2 : 1,
    ProcurementMethod: s.method === 'Tender' ? 2 : 1, QuotationTenderType: qt, FulfilmentType: fulfil,
    ContractPeriod: parseInt(s.month, 10), LOAOfferedPrice: amount,
    PerformanceBond: s.bond === 'Yes' ? 1 : 2, Agreement: s.agreement === 'Yes' ? 1 : 2,
    RequiredOnlineVerification: approval ? 1 : 2,
    // small item lines: the LOA Offered Price (band of the workbook) may be above the item total, not below (ERR-700125)
    ...(item !== 'services' ? { ProductQuaty: 10, ProductUnitPrice: 1000 } : {}),
    ...(item !== 'product' ? { ServiceQty: 10, ServiceUnitPrice: 100, FreqperUOM: 1 } : {}),
    ...([62500, 62509].includes(target) ? { SubmitAction: 'Save', CheckpointStatus: 62500 } : {}),
    ...(approval ? { CheckpointStatus: 62501 } : {}),
  };
  const to = target === 62505 ? sup : target === 62506 ? 'KAT-010' : req;
  const officers = [`${req}=${DESK_OFFICER}`];
  if ([62505, 62506].includes(target)) officers.push(`${sup}=account:KAT-030`);
  if (target === 62506) officers.push(`KAT-010=${DESK_OFFICER}`);
  // after the create run: approver / requisitioner actions on the LOA (module steps, flows la-*)
  // each: [flow, officer overrides, status after it]
  const after = {
    62502: [['la-revise', [], 62502]],
    62508: [['la-revise', [], 62502], ['la-resubmit', [], 62508]],
    62507: [['la-supplier-reject', ['LA-SUPPLIER-REJECT=account:KAT-030'], 62507]],
    62509: [['la-cancel', [`LA-CANCEL=${DESK_OFFICER}`], 62509]],
  }[target] ?? [];
  const createdAt = target === 62509 ? 62500 : [62502, 62508].includes(target) ? 62501 : target === 62507 ? 62504 : target;
  return { flow, req, to, vars, officers, after, target, createdAt };
}

async function scenarios(xlsx) {
  const rows = await readSheet(xlsx, 'Scenario Review');
  const h = rows.findIndex((r) => r.includes('Scenario ID'));
  const col = (n) => rows[h].indexOf(n);
  return rows.slice(h + 1).filter((r) => /^WIP-DLOA-\d+$/.test(r[col('Scenario ID')] ?? '')).map((r) => ({
    no: Number(r[col('No.')]), id: r[col('Scenario ID')], title: r[col('Original Transaction Title')],
    contractType: r[col('Contract Type')], category: r[col('Procurement Type Category')], method: r[col('Procurement Method')],
    item: r[col('Item Combination')], fulfilment: r[col('Fulfillment Type')], qtType: r[col('Quotation / Tender Type')],
    month: r[col('Month')], amount: r[col('Contract Amount')], bond: r[col('Performance Bond')], agreement: r[col('Agreement')],
    target: r[col('Target LOA Status')],
  }));
}

/* ---------- run ---------- */
const results = fs.existsSync(resultsFile) ? JSON.parse(fs.readFileSync(resultsFile, 'utf8')) : {};
const save = () => { fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2) + '\n'); };
function qa(args) {
  const shown = args.map((a) => (/\s/.test(a) ? `"${a}"` : a)).join(' ');
  console.log(`\n$ npm run qa -- ${shown}`);
  if (has('dry')) return { ok: true, out: '' };
  // no shell: arguments with spaces (titles, supplier name) must reach the CLI whole
  const r = spawnSync(process.execPath, [path.join(root, 'cli', 'qa.mjs'), ...args], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
  for (const l of out.split('\n')) if (/✔|✖|Result|next:|BLOCKED/.test(l)) console.log('   ' + l.slice(0, 220));
  // the CLI resumes once by itself after a failure (self-heal on DB evidence): the LAST "Result" line decides
  return { ok: /Result COMPLETED/.test([...out.matchAll(/Result [A-Z]+/g)].at(-1)?.[0] ?? ""), out };
}

const xlsx = arg('xlsx');
if (!xlsx) throw new Error('--xlsx <WIP_DLOA_56_Claude_Data_Prep.xlsx> is required');
const all = await scenarios(xlsx);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'scenarios.json'), JSON.stringify(all, null, 2) + '\n');
const only = arg('only')?.split(',').map(Number);
const targets = arg('targets')?.split(',').map(Number);
const pick = all.filter((s) => (!only || only.includes(s.no)) && (!targets || targets.includes(STATUS[s.target])));
if (has('plan')) {
  for (const s of all) {
    const m = mapScenario(s);
    console.log(`${s.id} → ${m.target} via ${m.flow} --to ${m.to}${m.after.length ? ` then ${m.after.map((a) => a[0]).join(', ')}` : ''}${results[s.id] ? `  [done: ${results[s.id].loa} ${results[s.id].status}]` : ''}`);
  }
  process.exit(0);
}
const stop = (id, run, why) => {
  console.log(`${id}: NOT prepared (${why}; run ${run ?? '?'}); stopping so a person can look (no blind repeat)`);
  results[`${id}#failed`] = { run, why, at: new Date().toISOString() };
  save();
  process.exit(1);
};
for (const s of pick) {
  const m = mapScenario(s);
  if (results[s.id]?.loa && results[s.id].status === m.target) { console.log(`${s.id}: already prepared (${results[s.id].loa} at ${results[s.id].status}), skipped`); continue; }
  let loa = results[s.id]?.loa;
  if (!loa) {
    const args = ['run', '--env', 'sit', '--flow', m.flow, '--to', m.to, '--yes'];
    for (const o of m.officers) args.push('--officer', o);
    for (const [k, v] of Object.entries(m.vars)) args.push('--var', `${m.req}.${k}=${v}`);
    const r = qa(args);
    if (has('dry')) continue;
    loa = [...r.out.matchAll(/LA(26\d{13})\b/g)].map((x) => `LA${x[1]}`).at(-1);
    const run = r.out.match(/(dloa-[\w-]+_\d{8}-\d{6})/)?.[1];
    if (!r.ok || !loa) stop(s.id, run, 'create');
    results[s.id] = { loa, status: m.createdAt, flow: m.flow, run, at: new Date().toISOString(), creator: DESK_OFFICER, ...(PTJ ? { ptj: PTJ } : {}) };
    save();
    console.log(`${s.id}: ${loa} created at ${m.createdAt}`);
  }
  // follow-up actions; resume from the status already reached
  for (const [flow, officers, status] of m.after) {
    const order = m.after.map((a) => a[2]);
    if (order.indexOf(results[s.id].status) >= order.indexOf(status)) continue;
    const args = ['run', '--env', 'sit', '--flow', flow, '--input', `LA=${loa}`, '--yes'];
    for (const o of officers) args.push('--officer', o);
    const r = qa(args);
    if (has('dry')) continue;
    const run = r.out.match(/((?:dloa|la)-[\w-]+_\d{8}-\d{6})/)?.[1];
    if (!r.ok) stop(s.id, run, flow);
    Object.assign(results[s.id], { status, [`${flow}Run`]: run, at: new Date().toISOString() });
    save();
  }
  if (!has('dry')) console.log(`${s.id}: ${loa} prepared to ${m.target}`);
}
