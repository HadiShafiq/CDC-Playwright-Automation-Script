// READ-ONLY check of a Normal QT WIP set (scripts/wip-qt.mjs): every scenario at target vs its target status in the SIT DB,
// and how many proposals were submitted. No browser, no writes. Split over processes with QA_SHARD=1/3.
//   QA_TOOL=wip-qt-verify QA_SET_DIR=wip-qt-52010700 TEST_ENV=SIT npx playwright test tests/tools/wip-qt-verify.tool.spec.ts --project=tools --reporter=line
import fs from 'node:fs';
import { test } from '@playwright/test';
import { currentStatus } from '../../support/core/doc-status';
import { sitQuery } from '../../support/core/sit-db';

test('wip-qt-verify @tool', () => {
  test.skip(process.env.QA_TOOL !== 'wip-qt-verify');
  test.setTimeout(5 * 60_000);
  const dir = `.data/SIT/${process.env.QA_SET_DIR ?? 'wip-qt-52010700'}`;
  const [k, n] = (process.env.QA_SHARD ?? '1/1').split('/').map(Number);
  const files = fs.readdirSync(dir).filter((f) => /^N?QT-WIP-\d+\.json$/.test(f)).filter((_, i) => i % n === k - 1);
  for (const f of files) {
    const r = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
    if (!r.qt) { console.log(`ROW ${r.id} no QT yet`); continue; }
    const got = (r.target as string).split(' / ').map((t) => {
      const [wf, id] = t.split(' ');
      try {
        if (wf === 'LI' || wf === 'LA' || wf === 'BD' || wf === 'SE' || wf === 'QC') return `${t}: other document, not read here`;
        const s = currentStatus(wf === 'QT' ? 'QT' : `QT:${wf}`, r.qt);
        return `${s?.statusId === Number(id) ? 'OK' : 'DIFF'} ${wf} DB=${s?.statusId ?? '-'} want=${id}`;
      } catch (e) { return `ERR ${String((e as Error).message).slice(0, 80)}`; }
    });
    const prop = sitQuery(`select count(*) from ngep_sit.sc_qt_proposal p join ngep_sit.sc_qt_supplier s on s.qt_supplier_id = p.qt_supplier_id join ngep_sit.sc_qt q on q.qt_id = s.qt_id where q.qt_no = '${r.qt}' and p.is_submitted = 1`)[0]?.[0];
    console.log(`ROW ${r.id} ${r.qt} parts=${r.done.length}${r.failed ? ' FAILED' : ''} | ${got.join(' ; ')} | proposals=${prop}`);
  }
});
