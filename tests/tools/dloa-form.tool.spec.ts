// READ-ONLY (WIP DLOA CR #28370 data prep, 2026-12-09): the option lists of the Direct LOA (Create LOA) form, so each
// scenario attribute of the WIP DLOA workbook maps to the right KAT-001 index (Procurement Method, Procurement Type
// Category, Quotation/Tender Type, Fulfilment Type, Performance Bond, Contract Type …). Picks QA_SUPPLIER first because
// the form only opens its fields after a supplier is chosen. Nothing is saved.
//   QA_TOOL=dloa-form [QA_SUPPLIER="AINHALIM ENTERPRISE"] TEST_ENV=SIT npx playwright test tests/tools/dloa-form.tool.spec.ts --project=tools
import fs from 'node:fs';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

const NS = '_scCreateManualSourcing_WAR_NGePportlet_:form:';
const options = async (page: Page, id: string) =>
  page.locator(`[id="${NS}${id}_input"] option`).allInnerTexts().catch(() => [] as string[]);
const SELECTS = ['procMode', 'procTypeBoCategory', 'qtType', 'justificationId', 'procBoCategory', 'fulfilId', 'performanceBondValId', 'contractType', 'agreementReqPk7Per'];

test('dloa-form @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'dloa-form');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const acc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '.auth', 'katalon-variables.json'), 'utf8'))[process.env.QA_ACCOUNT ?? 'KAT-001'];
  await ssoLogin(page, env, String(acc.Username), String(acc.Password), (m) => console.log(m));
  await page.getByRole('link', { name: 'Create LOA', exact: true }).first().click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  const dump = async (tag: string) => {
    const out: Record<string, string[]> = {};
    for (const id of SELECTS) out[id] = (await options(page, id)).map((o, i) => `${i}:${o.trim()}`);
    console.log(`${tag}: ${JSON.stringify(out)}`);
    console.log(`${tag} other selects: ${JSON.stringify(await page.evaluate((ns) => [...document.querySelectorAll('select')].filter((s) => !s.id.startsWith(ns) || true).map((s) => `${s.id.replace(ns, '')} = [${[...(s as HTMLSelectElement).options].map((o, i) => `${i}:${o.text.trim()}`).join(', ').slice(0, 300)}]`), NS))}`);
  };
  await dump('before supplier');
  // supplier (the fields below appear after it): Search Supplier → by business name → first row → Select
  await page.locator(`[id*="${NS}"][id*="supplier" i] button, button[id*="searchSupplier" i]`).first().click().catch(async () => {
    await page.getByRole('button', { name: /search supplier/i }).first().click();
  });
  await pfIdle(page);
  const dlg = page.locator('.ui-dialog[aria-hidden="false"]').last();
  const sel = dlg.locator('select').first();
  const opts = await sel.locator('option').allInnerTexts();
  console.log(`supplier search by: ${JSON.stringify(opts)}`);
  if (opts[1]) await pfSelect(page, (await sel.getAttribute('id'))!.replace(/_input$/, ''), opts[1].trim());
  await dlg.locator('input[type=text]:not([id$="_focus"])').first().fill(process.env.QA_SUPPLIER ?? 'AINHALIM ENTERPRISE');
  await dlg.getByRole('button', { name: /^\s*Search\s*$/ }).first().click();
  await pfIdle(page);
  console.log(`supplier rows: ${(await dlg.locator('tbody').first().innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 400)}`);
  const row = dlg.locator('tbody tr').first();
  await row.locator('td').first().click();
  await row.dblclick().catch(() => {});
  await pfIdle(page);
  const pick = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*Select\s*$/ });
  if (await pick.count()) { await pick.last().click(); await pfIdle(page); }
  await page.waitForLoadState('networkidle').catch(() => {});
  await dump('after supplier');
  // Quotation/Tender Type and the rest depend on Procurement Method / Category: walk every method × category
  const methods = await options(page, 'procMode');
  const cats = await options(page, 'procTypeBoCategory');
  for (let m = 1; m < methods.length; m++) {
    await pfSelect(page, `${NS}procMode`, methods[m].trim());
    await pfIdle(page);
    for (let c = 1; c < Math.max(2, cats.length); c++) {
      if (cats[c]) { await pfSelect(page, `${NS}procTypeBoCategory`, cats[c].trim()); await pfIdle(page); }
      console.log(`method ${m}:${methods[m].trim()} / category ${c}:${(cats[c] ?? '').trim()} → qtType ${JSON.stringify((await options(page, 'qtType')).map((o, i) => `${i}:${o.trim()}`))}`);
      const types = await options(page, 'qtType');
      for (let t = 1; t < types.length; t++) {
        await pfSelect(page, `${NS}qtType`, types[t].trim());
        await pfIdle(page);
        const extra: Record<string, string[]> = {};
        for (const id of ['justificationId', 'procBoCategory', 'fulfilId', 'performanceBondValId', 'contractType', 'agreementReqPk7Per']) extra[id] = (await options(page, id)).map((o, i) => `${i}:${o.trim()}`);
        const radios = await page.evaluate((ns) => [...document.querySelectorAll(`[id^="${ns}agreementReq:"]`)].map((r) => (r as HTMLInputElement).value), NS);
        console.log(`   qtType ${t}:${types[t].trim()} → ${JSON.stringify(extra)} agreementRadios=${JSON.stringify(radios)}`);
      }
    }
  }
  await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'dloa-form.png'), fullPage: true });
  console.log('READ-ONLY: nothing saved');
});
