import fs from 'node:fs';
import path from 'node:path';

/**
 * One live session per SIT login (user 2026-12-16): a second login with the same ID can kick the first one back to the
 * public home page mid-step (QT260000000004875/4876, QT-012). Two workers (QA_TESTER lanes) started with
 * QA_LOGIN_LOCK=1 take turns per login ID: the lock is taken just before the login and released at the SSO logout.
 * A worker holds one login at a time, so two workers cannot deadlock; a lock of a dead process is ignored.
 */
const dir = path.join(__dirname, '..', '..', '.data', 'SIT', 'locks');
const on = () => process.env.QA_LOGIN_LOCK === '1';
const fileOf = (user: string) => path.join(dir, `${user.replace(/[^\w.-]/g, '_')}.lock`);
let held = '';

const alive = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return (e as NodeJS.ErrnoException).code === 'EPERM';
  }
};

/** Returns true when it had to wait (the login page is then stale: load it again). */
export async function acquireLogin(user: string, log: (m: string) => void, maxMinutes = 25): Promise<boolean> {
  if (!on() || held === user) return false;
  releaseLogin();
  fs.mkdirSync(dir, { recursive: true });
  const f = fileOf(user);
  const t0 = Date.now();
  for (let said = false; ; ) {
    try {
      fs.writeFileSync(f, String(process.pid), { flag: 'wx' });
      held = user;
      if (said) log(`login ${user} is free after ${Math.round((Date.now() - t0) / 1000)} s`);
      return said;
    } catch (e) {
      if (!['EEXIST', 'EPERM', 'EBUSY'].includes((e as NodeJS.ErrnoException).code ?? '')) throw e;
    }
    let pid = 0;
    try {
      pid = Number(fs.readFileSync(f, 'utf8'));
    } catch {
      continue; // released meanwhile
    }
    if (pid && !alive(pid)) {
      fs.rmSync(f, { force: true });
      continue;
    }
    if (!said) log(`login ${user} is in use by the other worker: waiting for it to sign out`);
    said = true;
    if (Date.now() - t0 > maxMinutes * 60_000) throw new Error(`login ${user} still in use by the other worker after ${maxMinutes} min (not logged in, nothing changed)`);
    await new Promise((r) => setTimeout(r, 2000));
  }
}

export function releaseLogin() {
  if (!held) return;
  fs.rmSync(fileOf(held), { force: true });
  held = '';
}
process.on('exit', releaseLogin);
