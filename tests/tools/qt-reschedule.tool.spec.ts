// QT 60031 Pending Reschedule ("Revise QT Schedule", desk officer): the notice dates expired while the QT waited for BPK
// (user 2026-12-06: finish the committee-role QTs). Sets the notice publish date to tomorrow (closing date follows),
// saves and submits. STATE-CHANGING: run once per QT and check the status after.
//   QA_TOOL=qt-reschedule QA_QT=QT260000000004704 QA_USER=420103040001 [QA_DRY=1] TEST_ENV=SIT npx playwright test tests/tools/qt-reschedule.tool.spec.ts
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { sitQuery } from '../../support/core/sit-db';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { clickButton, openTab, pageMessages, pfIdle, pressAndConfirm } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-reschedule @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-reschedule');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const qt = process.env.QA_QT!, user = process.env.QA_USER!;
  const st = () => sitQuery(`select s.status_id from ngep_sit.sc_qt q join ngep_sit.sc_workflow_status s on s.doc_id = q.qt_id and s.doc_type = 'QT' and s.is_current = 1 where q.qt_no = '${qt}'`)[0]?.[0];
  const before = st();
  console.log(`${qt} status before: ${before}`);
  if (String(before) !== '60031') throw new Error(`${qt} is at ${before}, not 60031 Pending Reschedule`);
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  await openTask(page, env.baseURL, qt, (m) => console.log(m));
  await openTab(page, 'Publishing Detail');
  const input = page.locator('[id$=":noticePublish_input"]');
  console.log(`old: publish ${await input.inputValue()}, closing ${await page.locator('[id$=":closingDate"]').inputValue()} ${await page.locator('[id$=":closingTime"]').inputValue()}`);
  const target = new Date(Date.now() + 86400000);
  await input.locator('xpath=following-sibling::button[contains(@class, "ui-datepicker-trigger")]').click();
  const picker = page.locator('#ui-datepicker-div');
  await picker.waitFor({ state: 'visible' });
  for (let i = 0; i < 12; i++) {
    const [mon, yr] = (await picker.locator('.ui-datepicker-title').innerText()).trim().split(/\s+/);
    const shown = new Date(`${mon} 1, ${yr}`);
    if (shown.getFullYear() === target.getFullYear() && shown.getMonth() === target.getMonth()) break;
    await picker.locator('.ui-datepicker-next').click();
  }
  const days = picker.locator('td:not(.ui-datepicker-other-month):not(.ui-datepicker-unselectable):not(.ui-state-disabled) a');
  let picked = false;
  for (let i = 0; i < (await days.count()); i++) {
    if (Number((await days.nth(i).innerText()).trim()) >= target.getDate()) { await days.nth(i).click(); picked = true; break; }
  }
  if (!picked) throw new Error(`No selectable publish date on or after ${target.toDateString()}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  console.log(`new: publish ${await input.inputValue()}, closing ${await page.locator('[id$=":closingDate"]').inputValue()} ${await page.locator('[id$=":closingTime"]').inputValue()}`);
  if (process.env.QA_DRY) { console.log('DRY: not saved'); return; }
  await clickButton(page, 'Save');
  await page.waitForTimeout(1000);
  console.log(`save: ${(await pageMessages(page)).join(' | ')}`);
  const msgs = await pressAndConfirm(page, 'Submit', (m) => console.log(m));
  console.log(`submit: ${msgs.join(' | ')}`);
  for (let i = 0; i < 12 && String(st()) === '60031'; i++) await page.waitForTimeout(10_000);
  console.log(`${qt} status after: ${st()}`);
});
