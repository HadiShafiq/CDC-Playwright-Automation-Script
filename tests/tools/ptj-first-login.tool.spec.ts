// First-time login of the PTJ staff created by ptj-users-create (user 2026-12-03): temporary password from the
// listptjqa@gmail.com mail ("Log Masuk Kali Pertama / First Time Login"), SIT first-login screen (Old / New / Re-Type
// New Password → Submit link, ADF frame), change to the target password (= the mailbox row password in credentials.xlsx,
// user's choice). Verified on SIT 2026-12-03 with 250101010001 (lands on the dashboard).
//   QA_LOGIN=<id>[,<id>]  only these logins; otherwise every created login in .data/SIT/ptj-staff-created.json
//   QA_VERIFY=1           with QA_LOGIN: log in with the target password only and mark done when the dashboard opens
//   QA_DRY=1              log in with the temporary password and print the screen (no change submitted)
// Progress (resumable): .data/SIT/ptj-staff-password.json. Passwords are never logged.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { openGmail, tempPasswordFor } from '../../support/mof/gmail';
import { ssoLogout } from '../../support/mof/sso';
import { pageMessages, pfIdle } from '../../support/modules/qt/pf';

const MAILBOX = 'listptjqa@gmail.com';
const DATA = path.join(__dirname, '..', '..', '.data', 'SIT');
const PROGRESS = path.join(DATA, 'ptj-staff-password.json');
const SHOTS = path.join(os.tmpdir(), 'qa-probe');

async function signIn(page: Page, baseURL: string, login: string, password: string) {
  await page.goto(`${baseURL}/web/epapp/dashboard`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.getByRole('textbox', { name: /ID Log Masuk|Login ID/ }).fill(login);
  await page.getByRole('textbox', { name: /Kata Laluan|Password/ }).fill(password);
  await page.getByRole('button', { name: /^(Log Masuk|Login)$/ }).click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(4000);
  await pfIdle(page).catch(() => {});
}

const onDashboard = async (page: Page, login: string) =>
  /\/web\/epapp\//.test(page.url()) && /Welcome,/.test(await page.locator('body').innerText().catch(() => ''));

test('ptj-first-login @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'ptj-first-login');
  test.setTimeout(6 * 60 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const log = (m: string) => console.log(m);
  const target = await loadPasswordFor(env.name, MAILBOX);
  if (!target) throw new Error('no mailbox row in credentials.xlsx');
  fs.mkdirSync(SHOTS, { recursive: true });

  const created = JSON.parse(fs.readFileSync(path.join(DATA, 'ptj-staff-created.json'), 'utf8')) as Record<string, { result: string }>;
  const progress: Record<string, { result: string; at: string; note?: string }> = fs.existsSync(PROGRESS) ? JSON.parse(fs.readFileSync(PROGRESS, 'utf8')) : {};
  const keep = () => fs.writeFileSync(PROGRESS, JSON.stringify(progress, null, 1));
  const only = (process.env.QA_LOGIN ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const todo = process.env.QA_VERIFY === "1" ? [] : (only.length ? only : Object.keys(created).filter((l) => /^created/.test(created[l].result))).filter((l) => progress[l]?.result !== 'done');
  log(`first login: ${todo.length} to do (${Object.values(progress).filter((p) => p.result === 'done').length} done before)`);

  if (process.env.QA_VERIFY === '1') {
    // login with the target password only (no change): confirms a submitted-not-confirmed change
    for (const login of only) {
      await signIn(page, env.baseURL, login, target);
      const ok = await onDashboard(page, login);
      if (ok) { progress[login] = { result: 'done', at: new Date().toISOString(), note: 'verified by login' }; keep(); }
      log(`${login}: target password login ${ok ? 'OK (dashboard)' : 'FAILED ' + page.url().split('?')[0]}`);
      await ssoLogout(page, env).catch(() => {});
    }
    return;
  }
  const gm = await openGmail(MAILBOX, target, log);
  let errRun = 0; // stop when SIT is down (Bad Gateway 2026-12-03 made 123 errors in a row)
  try {
    for (const login of todo) {
      if (errRun >= 5) { log(`stopping: 5 errors in a row (SIT down?); rerun later, done logins are skipped`); break; }
      const stamp = () => new Date().toISOString();
      try {
        const temp = await tempPasswordFor(gm.page, login);
        if (!temp) { progress[login] = { result: 'no-mail', at: stamp() }; keep(); log(`${login}: no First Time Login mail`); continue; }
        await signIn(page, env.baseURL, login, temp);
        if (!/\/firstlogin/.test(page.url())) {
          const msg = (await pageMessages(page)).join(' | ') || (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 160);
          await page.screenshot({ path: path.join(SHOTS, `first-login-${login}.png`) }).catch(() => {});
          progress[login] = { result: 'no-first-login-page', at: stamp(), note: `${page.url().split('?')[0]} ${msg}` };
          keep();
          log(`${login}: not on the first-login page (${progress[login].note})`);
          await ssoLogout(page, env).catch(() => {});
          continue;
        }
        if (process.env.QA_DRY === '1') { log(`${login}: first-login page reached (dry)`); await ssoLogout(page, env).catch(() => {}); continue; }
        const pw = page.locator('input[type=password]:visible');
        if ((await pw.count()) !== 3) throw new Error(`expected 3 password fields, found ${await pw.count()}`);
        await pw.nth(0).fill(temp);
        await pw.nth(1).fill(target);
        await pw.nth(2).fill(target);
        // ADF page: Submit is a link, inside a frame
        let clicked = false;
        for (const fr of page.frames()) {
          const l = fr.getByRole('link', { name: /^(Submit|Hantar)$/ });
          if (await l.count()) { await l.first().click(); clicked = true; break; }
        }
        if (!clicked) throw new Error('Submit link not found');
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.waitForTimeout(5000);
        if (await onDashboard(page, login)) {
          progress[login] = { result: 'done', at: stamp() };
          log(`${login}: password changed, dashboard reached`);
        } else {
          const note = `${page.url().split('?')[0]} ${(await pageMessages(page)).join(' | ')} ${(await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 200)}`;
          await page.screenshot({ path: path.join(SHOTS, `first-login-${login}-after.png`) }).catch(() => {});
          progress[login] = { result: 'submitted-not-confirmed', at: stamp(), note };
          log(`${login}: submitted, no dashboard (${note})`);
        }
        keep();
        errRun = 0;
        await ssoLogout(page, env).catch(() => {});
      } catch (e) {
        errRun++;
        progress[login] = { result: 'error', at: stamp(), note: (e as Error).message.slice(0, 200) };
        keep();
        log(`${login}: ERROR ${(e as Error).message.slice(0, 200)}`);
        await page.screenshot({ path: path.join(SHOTS, `first-login-${login}-error.png`) }).catch(() => {});
        await ssoLogout(page, env).catch(() => {});
      }
    }
  } finally {
    await gm.ctx.close();
  }
  const sum: Record<string, number> = {};
  for (const p of Object.values(progress)) sum[p.result] = (sum[p.result] ?? 0) + 1;
  log(`first login summary: ${JSON.stringify(sum)}`);
});
