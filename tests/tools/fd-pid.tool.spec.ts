// Fulfilment Details: the Purchase in Default flag (PD 60800-60815; 804 coverage, 2026-12-07).
// SIT fact: the catalogue "Purchase in Default" button is enabled only on contracts whose version has
// CT_CONTRACT_VALUE.IS_PID = 1 (+ CT_PID_REASON rows): CT260000000002254/2258. KAT-040 leaves it at No.
// READ-ONLY by default: opens the FD task of QA_LA as the KAT-040 account, dumps the form and every element that mentions
// Purchase in Default / PID / Pembelian Luar Aturan. Nothing is saved.
//   QA_TOOL=fd-pid QA_LA=LA260000000004286 TEST_ENV=SIT npx playwright test tests/tools/fd-pid.tool.spec.ts --project=tools
import fs from 'node:fs';
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('fd-pid @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'fd-pid');
  test.setTimeout(12 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const acc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '.auth', 'katalon-variables.json'), 'utf8'))[process.env.QA_ACCOUNT ?? 'KAT-040'];
  await ssoLogin(page, env, String(acc.Username), String(acc.Password), (m) => console.log(m));
  const log = (m: string) => console.log(m);
  await openTask(page, env.baseURL, process.env.QA_LA!, log, 10, process.env.QA_STATUS ? new RegExp(process.env.QA_STATUS, 'i') : undefined);
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  const pid = await page.evaluate(() => {
    const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();
    const hits = [...document.querySelectorAll('label, td, span, legend, a, li, h3')]
      .filter((e) => /purchase in default|\bPID\b|luar aturan/i.test(clean((e as HTMLElement).innerText)) && clean((e as HTMLElement).innerText).length < 120)
      .map((e) => `${e.tagName}#${(e.closest('[id]') as HTMLElement | null)?.id?.split(':').slice(-2).join(':')}: ${clean((e as HTMLElement).innerText)}`);
    const radios = [...document.querySelectorAll('input[type=radio], input[type=checkbox]')].map((r) => `${(r as HTMLInputElement).name.split(':').pop()}=${(r as HTMLInputElement).value}${(r as HTMLInputElement).checked ? '*' : ''}${(r as HTMLInputElement).disabled ? '(disabled)' : ''}`);
    const tabs = [...document.querySelectorAll('.ui-tabs-nav li a, [role=tab]')].map((t) => clean((t as HTMLElement).innerText)).filter(Boolean);
    return { hits: [...new Set(hits)], radios, tabs };
  });
  console.log(`PID elements: ${JSON.stringify(pid.hits)}`);
  console.log(`radios/checkboxes: ${JSON.stringify(pid.radios)}`);
  console.log(`tabs: ${JSON.stringify(pid.tabs)}`);
  await dumpScreen(page, `FD ${process.env.QA_LA}`);
  if (process.env.QA_ITEM_TAB === '1') {
    // PD 60810 needs an item with Minimum Order Quantity > 1: is it set on the FD Item tab?
    await page.locator('a, li, span', { hasText: /^\s*Item\s*$/ }).first().click();
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    await dumpScreen(page, `FD ${process.env.QA_LA} Item tab`);
    if (process.env.QA_MOQ) {
      // the editable box in the "Minimum Order Quantity" column of each SERVICE / PRODUCT DETAILS row
      const boxes = page.locator('xpath=//th[contains(normalize-space(.),"Minimum Order")]/ancestor::table[1]//tbody//input[@type="text" and not(@readonly) and not(@disabled)]');
      const n = await boxes.count();
      for (let i = 0; i < n; i++) { await boxes.nth(i).fill(process.env.QA_MOQ); await boxes.nth(i).press('Tab'); await pfIdle(page); }
      console.log(`MOQ set to ${process.env.QA_MOQ} on ${n} rows: ${JSON.stringify(await boxes.evaluateAll((bs) => bs.map((b) => (b as HTMLInputElement).value)))}`);
      if (process.env.QA_PID !== '1' && process.env.QA_SAVE === '1') {
        // STATE-CHANGING: Save (MOQ pass; tick PID in a separate run, the checkbox ids change after a tab switch)
        await page.getByRole('button', { name: 'Save', exact: true }).first().click();
        await pfIdle(page);
        const yes = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*(Yes|Ya|OK)\s*$/ });
        if (await yes.count()) { await yes.last().click(); await pfIdle(page); }
        console.log(`after Save (MOQ): ${JSON.stringify(await page.locator('.ui-messages, .ui-growl-message, .ui-message').allInnerTexts())}`);
        return;
      }
      await page.locator('a, li, span', { hasText: /^\s*Fulfilment Details\s*$/ }).first().click();
      await pfIdle(page);
    }
    console.log(`MOQ boxes: ${JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('input')].filter((i) => /minimum|moq|minOrder/i.test(i.id)).map((i) => `${i.id.split(':').slice(-3).join(':')}=${(i as HTMLInputElement).value}${(i as HTMLInputElement).readOnly ? '(ro)' : ''}${(i as HTMLInputElement).disabled ? '(disabled)' : ''}`)))}`);
  }
  if (process.env.QA_PID !== '1') { console.log('READ-ONLY: nothing saved'); return; }
  // QA_PID=1: tick "Permission to Request Purchase in Default" (the checkbox in the same row as the label)
  // order on SIT 2026-12-07: Concession (j_idt145), Permission to Request Purchase in Default (j_idt153), Performance Bond Exemption …
  const box = page.locator(`xpath=//input[@type="checkbox" and substring(@name, string-length(@name) - string-length("${process.env.QA_PID_BOX ?? 'j_idt153_input'}") + 1) = "${process.env.QA_PID_BOX ?? 'j_idt153_input'}"]/ancestor::div[contains(@class,"ui-chkbox")][1]/div[contains(@class,"ui-chkbox-box")]`).first();
  await box.click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await dumpScreen(page, `FD ${process.env.QA_LA} PID ticked`);
  console.log(`dialogs: ${JSON.stringify(await page.locator('.ui-dialog:visible').evaluateAll((ds) => ds.map((d) => (d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 600))))}`);
  // the PURCHASE IN DEFAULT section appears (Justification | Other Description, Add | Delete)
  const addId = await page.evaluate(() => {
    const head = [...document.querySelectorAll('*')].find((e) => e.children.length === 0 && /^purchase in default$/i.test((e.textContent ?? '').trim()));
    if (!head) return null;
    const b = [...document.querySelectorAll('button')].find((x) => /^\s*Add\s*$/.test((x as HTMLElement).innerText) && (head.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING));
    return b?.id ?? null;
  });
  console.log(`PID Add button: ${addId}`);
  if (!addId) throw new Error('no Add button under the Purchase in Default section');
  await page.evaluate((id) => (document.getElementById(id) as HTMLElement).click(), addId);
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  console.log(`after Add: dialogs ${JSON.stringify(await page.locator('.ui-dialog:visible').evaluateAll((ds) => ds.map((d) => `${d.id}: ${(d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 800)}`)))}`);
  console.log(`after Add: PID table ${JSON.stringify(await page.locator(`xpath=//*[translate(normalize-space(text()),'abcdefghijklmnopqrstuvwxyz','ABCDEFGHIJKLMNOPQRSTUVWXYZ')='PURCHASE IN DEFAULT']/following::table[1]`).first().innerText().catch(() => ''))}`);
  console.log(`after Add: selects ${JSON.stringify(await page.locator('select').evaluateAll((ss) => ss.filter((s) => (s.closest('[id]') as HTMLElement)?.offsetParent || true).map((s) => `${s.id.split(':').slice(-3).join(':')} = [${[...(s as HTMLSelectElement).options].map((o) => `${o.value}:${o.text}`).join(', ').slice(0, 400)}]`)))}`);
  await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'fd-pid-after-add.png'), fullPage: true });
  // justification rows: QA_PID_REASONS (labels, "|"-separated); default = the five reasons of CT260000000002258
  const reasons = (process.env.QA_PID_REASONS ?? 'Cheaper price|Quantity required less than contracted minimum order|Contracted supplier unable to supply|Others|Allowed order quantity (Supplier) is different from minimum order quantity required').split('|');
  for (let i = 0; i < reasons.length; i++) {
    if (i > 0) { await page.evaluate((id) => (document.getElementById(id) as HTMLElement).click(), addId); await pfIdle(page); }
    const selId = await page.evaluate((n) => (document.querySelector(`select[id*="purchaseInDefaultTable:${n}:"]`) as HTMLElement | null)?.id.replace(/_input$/, '') ?? null, i);
    if (!selId) throw new Error(`no justification row ${i}`);
    await pfSelect(page, selId, reasons[i]);
    await pfIdle(page);
    // "Others" needs the Other Description text box of its row
    const other = page.locator(`[id*="purchaseInDefaultTable:${i}:"]`).locator('xpath=self::input[@type="text"] | self::textarea');
    if (/^others$/i.test(reasons[i]) && (await other.count())) await other.first().fill('QA automation: Purchase in Default test (PD coverage)');
  }
  console.log(`PID rows: ${JSON.stringify(await page.locator(`xpath=//*[translate(normalize-space(text()),'abcdefghijklmnopqrstuvwxyz','ABCDEFGHIJKLMNOPQRSTUVWXYZ')='PURCHASE IN DEFAULT']/following::table[1]`).first().innerText().catch(() => ''))}`);
  if (process.env.QA_SAVE !== '1') { console.log('ticked + reasons, NOT saved'); return; }
  // STATE-CHANGING: Save (draft; KAT-040 then fills the rest and submits)
  await page.getByRole('button', { name: 'Save', exact: true }).first().click();
  await pfIdle(page);
  const yes = page.locator('.ui-dialog:visible button', { hasText: /^\s*(Yes|Ya|OK)\s*$/ });
  if (await yes.count()) { await yes.first().click(); await pfIdle(page); }
  console.log(`after Save: ${JSON.stringify(await page.locator('.ui-messages, .ui-growl-message, .ui-message').allInnerTexts())}`);
});
