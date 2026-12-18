import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { acquireLogin, releaseLogin } from '../../support/core/login-lock';

const file = path.join(__dirname, '..', '..', '.data', 'SIT', 'locks', 'unit-test-user.lock');

test.describe('login lock @unit', () => {
  test.beforeEach(() => { process.env.QA_LOGIN_LOCK = '1'; });
  test.afterEach(() => { releaseLogin(); delete process.env.QA_LOGIN_LOCK; fs.rmSync(file, { force: true }); });

  test('waits while a living process holds the login, then takes it', async () => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, String(process.ppid)); // the Playwright runner: alive, not us
    setTimeout(() => fs.rmSync(file, { force: true }), 1500);
    const t0 = Date.now();
    expect(await acquireLogin('unit-test-user', () => {})).toBe(true);
    expect(Date.now() - t0).toBeGreaterThan(1400);
    expect(fs.readFileSync(file, 'utf8')).toBe(String(process.pid));
  });

  test('ignores the lock of a dead process and is free after logout', async () => {
    const dead = spawnSync(process.execPath, ['-e', '0']).pid!;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, String(dead));
    expect(await acquireLogin('unit-test-user', () => {})).toBe(false);
    releaseLogin();
    expect(fs.existsSync(file)).toBe(false);
  });
});
