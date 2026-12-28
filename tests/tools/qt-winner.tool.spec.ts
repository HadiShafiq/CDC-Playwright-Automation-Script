// READ-ONLY: which row would be ranked 1 (Consolidate Report) and awarded (Meeting Decision) for the first login of
// QA_QT_SUPPLIERS. Opens the task of QA_QT as QA_USER; fills, saves and submits nothing.
//   QA_TOOL=qt-winner QA_QT=QT… QA_USER=… QA_TAB="Package Wise"|"Meeting Decision" QA_QT_SUPPLIERS=nurulainmof,firstallied1234 TEST_ENV=SIT npx playwright test tests/tools/qt-winner.tool.spec.ts --project=tools
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { awardRow, rankOrder, winnerOf } from '../../support/modules/qt/ecphase';
import { openTab, pfIdle } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-winner @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-winner');
  test.setTimeout(3 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const qt = process.env.QA_QT!, user = process.env.QA_USER!, tab = process.env.QA_TAB ?? 'Package Wise';
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  const log = (m: string) => console.log(m);
  await ssoLogin(page, env, user, pw, log);
  await openTask(page, env.baseURL, qt, log);
  await openTab(page, tab);
  await pfIdle(page);
  const w = winnerOf(qt);
  log(`winner ${JSON.stringify(w)}`);
  if (tab === 'Meeting Decision') {
    const row = awardRow(page, w!.code);
    log(`award rows ${await row.count()}: ${(await row.allInnerTexts()).join(' | ').replace(/\s+/g, ' ')}; radio boxes ${await row.locator('.ui-radiobutton-box').count()}`);
  } else log(`ranks ${(await rankOrder(page.locator('input[id$="deskOfficerRankInput"]:visible:enabled'), w, log)).join(',')}`);
});
