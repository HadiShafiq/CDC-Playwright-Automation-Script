// A Purchase in Default task (PD 60800-60815; 804 coverage, 2026-12-07): open QA_PD's task as QA_USER (or the Katalon
// account QA_ACCOUNT, default KAT-057 = the requisitioner) and dump it. READ-ONLY unless QA_PRESS is given.
//   QA_TOOL=pid-task QA_PD=PD260000000000502 [QA_USER=821019115288] TEST_ENV=SIT npx playwright test tests/tools/pid-task.tool.spec.ts --project=tools
// STATE-CHANGING (our own PIDs only): QA_PRESS="Cancel" | "Submit" | … ; QA_DECISION = a radio label to pick first
// (e.g. "Approve", "Reject", "Revise"); QA_REMARK fills the last editable text area.
import fs from 'node:fs';
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('pid-task @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'pid-task');
  test.setTimeout(15 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  let user: string, pw: string | undefined;
  if (process.env.QA_USER) {
    user = process.env.QA_USER;
    pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  } else {
    const acc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '.auth', 'katalon-variables.json'), 'utf8'))[process.env.QA_ACCOUNT ?? 'KAT-057'];
    user = String(acc.Username);
    pw = String(acc.Password);
  }
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  const pd = process.env.QA_PD!;
  await openTask(page, env.baseURL, pd, (m) => console.log(m), Number(process.env.QA_WAIT ?? 8));
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  console.log(`url: ${page.url()}`);
  await dumpScreen(page, `PID task ${pd} as ${user}`);
  console.log(`radios: ${JSON.stringify(await page.locator('input[type=radio]').evaluateAll((rs) => rs.map((r) => `${(r as HTMLInputElement).name.split(':').pop()}=${(r as HTMLInputElement).value}${(r as HTMLInputElement).checked ? '*' : ''} [${(r.closest('td')?.nextElementSibling as HTMLElement | null)?.innerText?.trim() ?? document.querySelector(`label[for="${r.id}"]`)?.textContent?.trim() ?? ''}]`)))}`);
  const press = process.env.QA_PRESS;
  if (!press) { console.log('READ-ONLY: nothing pressed'); return; }
  if (process.env.QA_DECISION) {
    const lab = page.locator('label', { hasText: new RegExp(`^\\s*${process.env.QA_DECISION}\\s*$`) }).first();
    await lab.click();
    await pfIdle(page);
  }
  if (process.env.QA_REMARK) {
    await page.locator('textarea:visible:not([readonly]):not([disabled])').last().fill(process.env.QA_REMARK);
  }
  // STATE-CHANGING
  await page.getByRole('button', { name: press, exact: true }).first().click();
  await pfIdle(page);
  for (let i = 0; i < 3; i++) {
    // only the dialog that is really open (a hidden confirm of another button also matches :visible, 2026-12-07)
    const yes = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*(Yes|Ya|OK|Sign W\/O GPKI)\s*$/ });
    if (!(await yes.count())) break;
    console.log(`confirm: ${(await page.locator('.ui-dialog[aria-hidden="false"]').last().innerText()).replace(/\s+/g, ' ').slice(0, 200)}`);
    await yes.last().click();
    await pfIdle(page);
  }
  await page.waitForLoadState('networkidle').catch(() => {});
  console.log(`after ${press}: ${JSON.stringify(await page.locator('.ui-messages, .ui-growl-message, .ui-message').allInnerTexts())}`);
  await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', `pid-task-${pd}-${press}.png`), fullPage: true });
});
