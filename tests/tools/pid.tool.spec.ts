// Purchase In Default (PID, doc type PD, statuses 60800-60815; 804 coverage, 2026-12-07).
// SIT facts: screen /web/epapp/review-purchase-in-default (task "Submit Purchase"), BPM "Start Purchase In Default" →
// Submit Purchase → Verify PID → Approve PID → SQ / RN. Created by a requisitioner on a contract item (KAT-057 account).
// READ-ONLY by default: Catalogue Search by QA_CONTRACT, dumps the result (buttons, icons, tabs). Nothing is saved.
//   QA_TOOL=pid QA_CONTRACT=CT260000000002258 TEST_ENV=SIT npx playwright test tests/tools/pid.tool.spec.ts --project=tools
import fs from 'node:fs';
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle } from '../../support/modules/qt/pf';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('pid @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'pid');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const acc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '.auth', 'katalon-variables.json'), 'utf8'))[process.env.QA_ACCOUNT ?? 'KAT-057'];
  await ssoLogin(page, env, String(acc.Username), String(acc.Password), (m) => console.log(m));
  await page.goto(`${env.baseURL}/web/epapp/catalogue-search`);
  await pfIdle(page);
  const contract = process.env.QA_CONTRACT ?? 'CT260000000002258';
  // result tabs: Central Contract | Ministry Contract | Central Panel Contract Item | Non Contracted (default) — contract
  // criteria are refused on Non Contracted (ERR-716021)
  await page.getByRole('tab', { name: process.env.QA_TAB ?? 'Ministry Contract' }).or(page.locator('li a', { hasText: process.env.QA_TAB ?? 'Ministry Contract' })).first().click();
  await pfIdle(page);
  // the text box on the row labelled "Contract No" (ids are generated)
  const box = page.locator('xpath=//*[normalize-space(text())="Contract No"]/following::input[@type="text"][1]').first();
  await box.fill(contract);
  await page.getByRole('button', { name: 'Search', exact: true }).first().click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await dumpScreen(page, `catalogue ${contract}`);
  console.log(`icons: ${JSON.stringify(await page.evaluate(() => [...new Set([...document.querySelectorAll('img[title], a[title], span[title], button[title]')].map((e) => `${e.getAttribute('title')} | ${(e.getAttribute('src') ?? '').split('/').pop()}`))]))}`);
  // each row's Action split-button menu (opening it saves nothing)
  const rows = page.locator('[id$=":j_idt154_button"]');
  for (let i = 0; i < (await rows.count()); i++) {
    await rows.nth(i).click();
    const menu = page.locator('.ui-menu:visible').last();
    const items = await menu.locator('li').evaluateAll((ls) => ls.map((l) => `${(l.textContent ?? '').trim()}${l.querySelector('.ui-state-disabled') || l.classList.contains('ui-state-disabled') ? ' (disabled)' : ''}`));
    const row = (await rows.nth(i).locator('xpath=ancestor::tr[1]').innerText()).replace(/\s+/g, ' ').slice(0, 160);
    console.log(`row ${i}: ${row}\n   menu: ${items.join(' | ')}`);
    await page.keyboard.press('Escape');
    await page.mouse.click(5, 5);
  }
  console.log('READ-ONLY: nothing saved');
});
