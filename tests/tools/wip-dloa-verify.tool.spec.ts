// Read-only check of the 56 WIP Direct LOA documents (scripts/wip-dloa.mjs, .data/SIT/wip-dloa): every LOA in the SIT DB vs
// its scenario row (title, contract/method/category, QT type, fulfilment, months, amount band, bond, agreement, supplier,
// creator, last status). No browser, no writes.
//   npx cross-env TEST_ENV=SIT QA_TOOL=wip-dloa-verify playwright test tests/tools/wip-dloa-verify.tool.spec.ts --project=tools --reporter=line
import fs from 'node:fs';
import { expect, test } from '@playwright/test';
import { sitDbAvailable, sitQuery } from '../../support/core/sit-db';

test('wip-dloa-verify @tool', () => {
  test.skip(process.env.QA_TOOL !== 'wip-dloa-verify', 'QA_TOOL=wip-dloa-verify not set');
  test.skip(!sitDbAvailable(), 'no DBeaver "SIT" connection or SQL*Plus on this machine');
  test.setTimeout(10 * 60_000);
  const res = JSON.parse(fs.readFileSync('.data/SIT/wip-dloa/results.json', 'utf8'));
  const sc = JSON.parse(fs.readFileSync('.data/SIT/wip-dloa/scenarios.json', 'utf8'));
  const ids = Object.keys(res).filter((k) => /^WIP-DLOA-\d+$/.test(k));
  const nos = ids.map((k) => `'${res[k].loa}'`).join(',');
  const rows = sitQuery(`select l.loa_no, x.title, d1.code_name, d2.code_name, d3.code_name, d4.code_name, d5.code_name, l.contract_duration, l.loa_amt, l.is_bond_req, l.is_agreement_req, x.supplier_name, (select u.login_id from ngep_sit.pm_user u where u.user_id=l.created_by), (select max(w.status_id) keep (dense_rank last order by w.created_date, w.workflow_status_id) from ngep_sit.sc_workflow_status w where w.doc_type='LA' and w.doc_id=l.loa_id) from ngep_sit.sc_loa l join ngep_sit.sc_loi_loa x on x.loi_loa_id=l.loi_loa_id left join ngep_sit.pm_parameter_desc d1 on d1.parameter_id=l.contract_type_id and d1.language_code='en' left join ngep_sit.pm_parameter_desc d2 on d2.parameter_id=l.procurement_mode_id and d2.language_code='en' left join ngep_sit.pm_parameter_desc d3 on d3.parameter_id=l.procurement_type_cat_id and d3.language_code='en' left join ngep_sit.pm_parameter_desc d4 on d4.parameter_id=l.qt_type_id and d4.language_code='en' left join ngep_sit.pm_parameter_desc d5 on d5.parameter_id=x.fulfilment_type_id and d5.language_code='en' where l.loa_no in (${nos})`);
  const db = Object.fromEntries(rows.map((r) => [r[0], r]));
  const QT: Record<string, string> = { Open: 'Open', International: 'International', 'Limited Tendering': 'Limited Tendering', 'Manual QT': 'Manual Qt', 'Selective Tendering': 'Selective Tendering', 'Request for Proposal': 'Request For Proposal', 'PK7 /WP Item': 'PK 7/WP Item' };
  const FUL: Record<string, string> = { 'One - Off': 'One-off', 'Periodic (Schedule)': 'Periodic (Schedule)', 'Periodic (As & When)': 'Periodic (As And When)' };
  const BAND = (a: number, b: string) => (b.startsWith('<200K') ? a < 200000 : b.startsWith('>200k') ? a > 200000 && a <= 500000 : a > 500000);
  let bad = 0;
  for (const id of ids.sort()) {
    const s = sc.find((x: any) => x.id === id), r = db[res[id].loa];
    if (!r) { console.log(id, res[id].loa, 'NOT IN DB'); bad++; continue; }
    const want: [string, string, string][] = [
      ['title', r[1], s.title], ['contract', r[2], s.contractType], ['method', r[3], s.method], ['category', r[4].toLowerCase(), s.category.toLowerCase()],
      ['qtType', r[5], QT[s.qtType]], ['fulfil', r[6], FUL[s.fulfilment]], ['month', r[7], String(parseInt(s.month))],
      ['amount', BAND(Number(r[8]), s.amount) ? 'ok' : r[8], 'ok'], ['bond', r[9], s.bond === 'Yes' ? '1' : '0'], ['agreement', r[10], s.agreement === 'Yes' ? '1' : '0'],
      ['supplier', r[11], 'AINHALIM ENTERPRISE'], ['creator', r[12], '881204115188'], ['status', r[13], String(res[id].status)],
    ];
    const diff = want.filter(([, a, b]) => a !== b).map(([k, a, b]) => `${k}: DB "${a}" ≠ "${b}"`);
    if (diff.length) bad++;
    console.log(`${id} ${res[id].loa} ${r[13]} ${diff.length ? '✖ ' + diff.join('; ') : '✔'}`);
  }
  console.log(`${ids.length} checked, ${bad} with differences`);
  expect(bad, 'WIP LOAs that differ from their scenario').toBe(0);
});
