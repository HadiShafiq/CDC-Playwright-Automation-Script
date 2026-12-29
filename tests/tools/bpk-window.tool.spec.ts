import { test } from '@playwright/test';
import { sitExecute, sitQuery } from '../../support/core/sit-db';

/*
 * BPK window of set 52010700 (user decision 2026-12-28, option B): PM_ORG_PROFILE.IS_BPK of PTJ 52010700 (org 996657) is 1
 * only while scenarios 015/016 run, then 0 again. Audited by sitExecute.
 *   TEST_ENV=SIT QA_TOOL=bpk-window [QA_BPK=1|0] npx playwright test tests/tools/bpk-window.tool.spec.ts --project=tools
 * Without QA_BPK it only reads the flag.
 */
const ORG = 996657;
const flag = () => sitQuery(`select o.is_bpk from ngep_sit.pm_org_profile o where o.org_profile_id = ${ORG}`)[0]?.[0];

test('bpk-window', () => {
  test.skip(process.env.QA_TOOL !== 'bpk-window');
  const want = process.env.QA_BPK;
  const before = flag();
  if (!want) return console.log(`IS_BPK of org ${ORG} = ${before}`);
  if (!['0', '1'].includes(want)) throw new Error('QA_BPK must be 0 or 1');
  if (before !== want) {
    sitExecute([`UPDATE NGEP_SIT.PM_ORG_PROFILE SET IS_BPK = ${want} WHERE ORG_PROFILE_ID = ${ORG} AND IS_BPK = ${want === '1' ? 0 : 1}`], process.env.QA_TESTER || 'tester', `PTJ 52010700 IS_BPK ${before} → ${want} (${process.env.QA_BPK_WHY ?? 'BPK window of scenarios 015/016, user decision 2026-12-28 option B'})`);
  }
  const after = flag();
  console.log(`IS_BPK of org ${ORG}: ${before} → ${after}`);
  if (after !== want) throw new Error(`IS_BPK is ${after}, expected ${want}`);
});
