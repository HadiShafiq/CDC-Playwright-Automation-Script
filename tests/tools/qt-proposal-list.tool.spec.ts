// READ-ONLY: a supplier's quotation-tender-proposal-preparation list as submitProposal sees it: rows, paginator, headers and
// whether QA_QT is on the first page or in the whole list. Never opens a proposal, never submits.
//   QA_TOOL=qt-proposal-list QA_USER=firstallied1234 QA_QT=QT… QA_LOGIN_LOCK=1 TEST_ENV=SIT npx playwright test tests/tools/qt-proposal-list.tool.spec.ts --project=tools
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle } from '../../support/modules/qt/pf';
import { findProposalRow } from '../../support/modules/qt/supplier';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-proposal-list @tool', async ({ page }, info) => {
  test.skip(process.env.QA_TOOL !== 'qt-proposal-list');
  test.setTimeout(4 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const user = process.env.QA_USER ?? 'firstallied1234', qt = process.env.QA_QT ?? '';
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m: string) => console.log(m));
  const t0 = Date.now();
  await page.goto(`${env.baseURL}/web/epapp/quotation-tender-proposal-preparation`);
  await pfIdle(page);
  await page.locator('tr', { hasText: /QT\d{12,15}/ }).first().waitFor({ timeout: 60_000 }).catch(() => console.log('no QT row within 60 s'));
  const d = await page.evaluate(() => ({
    title: document.title,
    qts: [...new Set((document.body.innerText.match(/QT\d{12,15}/g) ?? []))],
    pagers: [...document.querySelectorAll('.ui-paginator')].map((p) => (p as HTMLElement).innerText.replace(/\s+/g, ' ').trim()),
    heads: [...document.querySelectorAll('thead')].map((h) => (h as HTMLElement).innerText.replace(/\s+/g, ' ').trim()).filter(Boolean),
    inputs: [...document.querySelectorAll('input[type=text],select,button')].filter((e) => (e as HTMLElement).offsetWidth || e.tagName === 'SELECT').map((e) => `${e.tagName} ${e.id} ${(e as HTMLElement).innerText?.trim().slice(0, 40) ?? ''}`).slice(0, 40),
  }));
  console.log(JSON.stringify({ seconds: (Date.now() - t0) / 1000, qtOnPage: d.qts.includes(qt), ...d }, null, 1));
  // QA_LAST=1: walk every page, then prove findProposalRow on the last QT listed
  let want = qt;
  if (process.env.QA_LAST === '1') {
    for (let n = 1; n <= 60; n++) {
      const nos = (await page.locator('tbody tr[data-ri]').allInnerTexts()).map((t) => t.match(/(QT|BD)\d{12,15}/)?.[0] ?? '?');
      console.log(`page ${await page.locator('.ui-paginator-page.ui-state-active').first().innerText()}: ${nos.join(' ')}`);
      want = nos.filter((x) => x.startsWith('QT')).at(-1) ?? want;
      const next = page.locator('.ui-paginator-next:visible:not(.ui-state-disabled)').first();
      if (!(await next.count())) break;
      await next.click();
      await pfIdle(page);
      await page.waitForTimeout(500);
    }
    await page.goto(`${env.baseURL}/web/epapp/quotation-tender-proposal-preparation`);
    await pfIdle(page);
  }
  if (want) console.log('findProposalRow', want, ':', (await (await findProposalRow(page, want)).innerText()).replace(/\s+/g, ' '), '| page', await page.locator('.ui-paginator-page.ui-state-active').first().innerText());
  await page.screenshot({ path: info.outputPath('list.png'), fullPage: true });
  console.log(info.outputPath('list.png'));
});
