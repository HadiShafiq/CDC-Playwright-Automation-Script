import path from 'node:path';
import { chromium, type BrowserContext, type Page } from '@playwright/test';

/**
 * The PTJ staff mailbox (listptjqa@gmail.com, user 2026-12-03) read through Gmail on the web in a visible Chrome window
 * with its own profile (.auth/profile-gmail/, git-ignored). The first sign-in may need a Google verification that the
 * tester completes in that window; the profile keeps the session for later runs. Login: credentials.xlsx row
 * "PTJ staff mailbox (Gmail)".
 */
const PROFILE = path.resolve(__dirname, '..', '..', '.auth', 'profile-gmail');

export async function openGmail(email: string, password: string, log: (m: string) => void): Promise<{ ctx: BrowserContext; page: Page }> {
  const ctx = await chromium.launchPersistentContext(PROFILE, {
    channel: 'chrome',
    headless: false,
    viewport: { width: 1400, height: 900 },
    args: ['--disable-blink-features=AutomationControlled'],
  });
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  const inGmail = () => new URL(page.url()).host === 'mail.google.com';
  const shotDir = path.join(require('node:os').tmpdir(), 'qa-probe');
  await page.goto('https://mail.google.com/mail/u/0/#inbox');
  await page.waitForLoadState('networkidle').catch(() => {});
  if (!inGmail()) {
    // signed out: Gmail redirects to workspace.google.com (marketing); start at the Google sign-in for Gmail
    await page.goto('https://accounts.google.com/ServiceLogin?service=mail&continue=https%3A%2F%2Fmail.google.com%2Fmail%2Fu%2F0%2F');
    await page.waitForLoadState('networkidle').catch(() => {});
    log(`Gmail: signing in as ${email}`);
    if (process.env.QA_GMAIL_MANUAL === '1') {
      // Google clears automated typing (bot protection, 2026-12-03): the tester signs in by hand in this window
      log('Gmail: please sign in by hand in the Chrome window (up to 10 min)');
      await page.waitForURL((u) => u.host === 'mail.google.com', { timeout: 600_000 });
    }
    const id = page.locator('input[type=email]:visible');
    if (await id.waitFor({ timeout: 30_000 }).then(() => true, () => false)) {
      await id.click();
      await id.pressSequentially(email, { delay: 40 });
      await page.waitForTimeout(500);
      await page.keyboard.press('Enter');
    }
    const pw = page.locator('input[type=password]:visible');
    if (await pw.waitFor({ timeout: 30_000 }).then(() => true, () => false)) {
      await page.waitForTimeout(800);
      await pw.click();
      await pw.pressSequentially(password, { delay: 40 });
      await page.waitForTimeout(500);
      await page.keyboard.press('Enter');
    }
    log('Gmail: waiting up to 5 min for the inbox (finish any Google verification in the Chrome window)');
  }
  // a screenshot every 20 s while Google shows its pages (to see a verification step)
  for (let i = 0; i < 15 && !inGmail(); i++) {
    await page.screenshot({ path: path.join(shotDir, `gmail-signin-${String(i).padStart(2, '0')}.png`) }).catch(() => {});
    log(`Gmail: still at ${page.url().split('?')[0]}: ${(await page.locator('h1, h2').first().innerText().catch(() => '')).trim()}`);
    await page.waitForURL((u) => u.host === 'mail.google.com', { timeout: 20_000 }).catch(() => {});
  }
  if (!inGmail()) throw new Error(`Gmail: not signed in (last page ${page.url().split('?')[0]}; screenshots ${path.join(shotDir, "gmail-signin-*.png")})`);
  const ok = await page.locator('div[role=main]').first().waitFor({ timeout: 120_000 }).then(() => true, () => false);
  if (!ok) {
    const shot = path.join(require('node:os').tmpdir(), 'qa-probe', 'gmail-not-inbox.png');
    await page.screenshot({ path: shot }).catch(() => {});
    throw new Error(`Gmail: no inbox at ${page.url()} (screenshot ${shot})`);
  }
  log('Gmail: inbox open');
  return { ctx, page };
}

/** Gmail search; returns the subjects/snippets of the result rows. */
export async function searchMail(page: Page, query: string): Promise<string[]> {
  await page.goto(`https://mail.google.com/mail/u/0/#search/${encodeURIComponent(query)}`);
  await page.waitForTimeout(3000);
  // snippets can show the temporary password: masked
  return (await page.locator('div[role=main] tr.zA').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').replace(/(Password|Kata Laluan[^:]*):\s*\S+/gi, '$1: ***').trim());
}

/**
 * Temporary password of a new SIT user from the "Log Masuk Kali Pertama / First Time Login" mail (newest one for that
 * login): the line "Temporary Password: <value>". Never logged.
 */
export async function tempPasswordFor(page: Page, login: string): Promise<string | undefined> {
  const rows = await searchMail(page, `"First Time Login" "${login}"`);
  if (!rows.length) return undefined;
  const body = await openFirst(page);
  if (!body.includes(login)) return undefined;
  return body.match(/Temporary Password\s*:\s*(\S+)\s*$/m)?.[1];
}

/** Opens the first result row of the current list and returns the message body text. */
export async function openFirst(page: Page): Promise<string> {
  await page.locator('div[role=main] tr.zA').first().click();
  await page.waitForTimeout(2500);
  const body = page.locator('div.a3s').last();
  await body.waitFor({ timeout: 30_000 });
  return (await body.innerText()).trim();
}
