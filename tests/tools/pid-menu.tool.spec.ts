// READ-ONLY (PD 60804, 2026-12-07): where does an approved Purchase in Default become a Simple Quote / Request Note?
// Logs every portal link mentioning Purchase in Default / PID / Simple Quote / Request Note for the requisitioner
// (KAT-057), then opens QA_URL (if given) and lists elements mentioning PID.
//   QA_TOOL=pid-menu [QA_URL=/web/epapp/...] TEST_ENV=SIT npx playwright test tests/tools/pid-menu.tool.spec.ts --project=tools
import fs from 'node:fs';
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('pid-menu @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'pid-menu');
  test.setTimeout(8 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const acc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '.auth', 'katalon-variables.json'), 'utf8'))[process.env.QA_ACCOUNT ?? 'KAT-057'];
  await ssoLogin(page, env, String(acc.Username), String(acc.Password), (m) => console.log(m));
  await page.goto(`${env.baseURL}/web/epapp/catalogue-search`);
  await pfIdle(page);
  const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map((a) => `${(a as HTMLElement).innerText.replace(/\s+/g, ' ').trim()} -> ${(a as HTMLAnchorElement).getAttribute('href')}`))]);
  console.log(`links:\n${links.filter((l) => /default|pid|simple quote|request note|quote|nota minta|direct purchase/i.test(l)).join('\n')}`);
  if (process.env.QA_URL) {
    await page.goto(`${env.baseURL}${process.env.QA_URL}`);
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    await dumpScreen(page, `page ${process.env.QA_URL}`);
    if (process.env.QA_DOCNO) {
      // Direct Purchase Maintenance: Document Type (a label matching QA_DOCTYPE) + Document No. → Search → row actions
      const sel = page.locator('select[id$="_input"]').filter({ has: page.locator('option', { hasText: /Letter of Acceptance/ }) }).first();
      const opts = await sel.locator('option').allInnerTexts();
      console.log(`document types: ${JSON.stringify(opts)}`);
      const want = opts.find((o) => new RegExp(process.env.QA_DOCTYPE ?? 'default', 'i').test(o));
      if (want) await pfSelect(page, (await sel.getAttribute('id'))!.replace(/_input$/, ''), want.trim());
      await pfIdle(page);
      await page.locator('xpath=//*[normalize-space(text())="Document No."]/following::input[@type="text"][1]').first().fill(process.env.QA_DOCNO);
      await page.getByRole('button', { name: 'Search', exact: true }).click();
      await pfIdle(page);
      await page.waitForLoadState('networkidle').catch(() => {});
      const row = page.locator('tr', { hasText: process.env.QA_DOCNO }).last();
      console.log(`row: ${(await row.innerText().catch(() => '')).replace(/\s+/g, ' ')}`);
      console.log(`row actions: ${JSON.stringify(await row.locator('a, button, img, span[title]').evaluateAll((es) => es.map((e) => `${e.tagName} ${e.getAttribute('title') ?? ''} ${(e as HTMLElement).innerText?.trim() ?? ''} ${e.id.split(':').slice(-2).join(':')}`)).catch(() => []))}`);
      await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'dpm-row.png'), fullPage: true });
    }
    console.log(`PID mentions: ${JSON.stringify(await page.evaluate(() => [...new Set([...document.querySelectorAll('label, td, span, a, button, option')].map((e) => (e as HTMLElement).innerText?.replace(/\s+/g, ' ').trim() ?? '').filter((t) => t.length < 100 && /default|\bPID\b|PD26/i.test(t)))]))}`);
  }
  console.log('READ-ONLY: nothing saved');
});
