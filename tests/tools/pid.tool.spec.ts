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
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';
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
    const btns = await rows.nth(i).locator('xpath=ancestor::tr[1]').locator('button').evaluateAll((bs) => bs.map((b) => `${(b.textContent ?? '').trim() || b.id.split(':').pop()}${(b as HTMLButtonElement).disabled || b.classList.contains('ui-state-disabled') ? ' (disabled)' : ''}`));
    console.log(`row ${i}: ${row}\n   buttons: ${btns.join(' | ')}\n   menu: ${items.join(' | ')}`);
    await page.keyboard.press('Escape');
    await page.mouse.click(5, 5);
  }
  if (process.env.QA_OPEN === '1') {
    // QA_OPEN=1: press "Purchase in Default" on row QA_ROW (default 0) and dump what opens (no Save / Submit here)
    const row = page.locator('[id$=":j_idt154_button"]').nth(Number(process.env.QA_ROW ?? 0)).locator('xpath=ancestor::tr[1]');
    await row.getByRole('button', { name: 'Purchase in Default', exact: true }).click();
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    console.log(`url: ${page.url()}`);
    console.log(`dialogs: ${JSON.stringify(await page.locator('.ui-dialog:visible').evaluateAll((ds) => ds.map((d) => `${d.id}: ${(d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 1000)}`)))}`);
    await dumpScreen(page, `PID form ${contract}`);
    console.log(`selects: ${JSON.stringify(await page.locator('select').evaluateAll((ss) => ss.map((s) => `${s.id.split(':').slice(-2).join(':')} = [${[...(s as HTMLSelectElement).options].map((o) => o.text).join(', ').slice(0, 300)}]`)))}`);
    if (process.env.QA_FILL === '1') {
      const dlg = async (tag: string) => console.log(`${tag}: dialogs ${JSON.stringify(await page.locator('.ui-dialog:visible').evaluateAll((ds) => ds.map((d) => `${d.id.split(':').pop()}: ${(d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 900)}`)))}`);
      await page.locator('[id$=":form:ctitle"]').fill(`QA PID ${contract} ${new Date().toISOString().slice(0, 16)}`);
      console.log(`just html: ${await page.evaluate(() => { const i = document.querySelector('[id$=":ctJustLovId:ctJustLovIdlov"]'); let n: Element | null | undefined = i; for (let k = 0; k < 3; k++) n = n?.parentElement; return (n?.outerHTML ?? '').replace(/\s+/g, ' ').replace(/style="[^"]*"/g, '').slice(0, 1800); })}`);
      // Justification: the magnifier next to the read-only box
      await page.locator('[id$=":ctJustLovId:ctJustLovIdlovLink"]').click();
      await page.waitForTimeout(1500);
      await pfIdle(page);
      await dlg('justification');
      const lov = page.locator('.ui-dialog:visible').last();
      await lov.locator('td', { hasText: new RegExp(`^\\s*${process.env.QA_JUST ?? 'Cheaper price'}\\s*$`) }).first().click();
      await lov.getByRole('button', { name: 'Select', exact: true }).click();
      await pfIdle(page);
      await page.waitForTimeout(1000);
      console.log(`justification now: "${await page.locator('[id$=":ctJustLovId:ctJustLovIdlov"]').inputValue()}"`);
      console.log(`method options: ${JSON.stringify(await page.locator('[id$=":form:methodId_input"] option').allInnerTexts())}`);
      // attachment: the paperclip button next to "Attachment"
      const clip = page.locator('xpath=//*[normalize-space(text())="Attachment"]/following::button[1] | //*[normalize-space(text())="Attachment"]/following::a[1]').first();
      await clip.click().catch((e) => console.log(`clip: ${String(e).slice(0, 120)}`));
      await pfIdle(page);
      await dlg('attachment');
      await page.locator('.ui-dialog:visible input[type=file]').last().setInputFiles(path.resolve(__dirname, '..', '..', 'fixtures', 'files', 'File_pdf_for_testing.pdf'));
      await pfIdle(page);
      await page.waitForTimeout(2000);
      const up = page.locator('.ui-dialog:visible').last().locator('button.ui-button-icon-only').first();
      if (await up.count()) { await up.click(); await pfIdle(page); await page.waitForTimeout(2000); }
      await dlg('after upload');
      console.log(`upload buttons: ${JSON.stringify(await page.locator('.ui-dialog:visible').last().locator('button').evaluateAll((bs) => bs.map((b) => b.className + ' | ' + (b as HTMLElement).innerText.trim())))}`);
      await page.locator('.ui-dialog:visible').last().getByRole('button', { name: 'Close', exact: true }).click().catch(() => {});
      await pfIdle(page);
      const ns = (await page.locator('[id$=":form:methodId_input"]').getAttribute('id'))!.replace('methodId_input', '');
      await pfSelect(page, `${ns}methodId`, process.env.QA_METHOD ?? 'Simple Quote');
      await pfIdle(page);
      // method Contract Request (justification "Quantity required less than contracted minimum order") adds Order Quantity
      const orderQty = page.locator('xpath=//*[normalize-space(text())="Order Quantity"]/following::input[@type="text"][1]').first();
      if (process.env.QA_ORDER_QTY && (await orderQty.count())) { await orderQty.fill(process.env.QA_ORDER_QTY); await orderQty.press('Tab'); await pfIdle(page); }
      const days = page.locator(`[id="${ns}pidvalidDays"]`);
      console.log(`validity days box: editable=${await days.isEditable().catch(() => false)} value=${await days.inputValue()}`);
      if (await days.isEditable().catch(() => false)) await days.fill(process.env.QA_DAYS ?? '30');
      await page.locator('xpath=//*[normalize-space(text())="Remark"]/following::textarea[1]').first().fill('QA automation: Purchase in Default test (PD coverage, our own contract)');
      await pfSelect(page, `${ns}appGroupId`, process.env.QA_GROUP ?? 'EJB for RN Approver');
      await pfIdle(page);
      await page.waitForTimeout(1000);
      const approvers = await page.locator(`[id="${ns}approverDropdown_input"] option`).allInnerTexts();
      console.log(`approvers: ${JSON.stringify(approvers)}`);
      const who = process.env.QA_APPROVER ?? 'Irma Azreen Binti Mazri';
      const pick = approvers.find((a) => a.trim().toLowerCase().startsWith(who.toLowerCase()));
      if (pick) await pfSelect(page, `${ns}approverDropdown`, pick.trim());
      await pfIdle(page);
      await page.locator('[id$=":form:ctitle"]').fill(`QA PID ${contract} ${process.env.QA_METHOD ?? 'Simple Quote'} ${new Date().toISOString().slice(0, 16)}`);
      await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'pid-filled.png'), fullPage: true });
      const action = process.env.QA_ACTION;
      if (action === 'Save' || action === 'Submit') {
        // STATE-CHANGING (our own contract only)
        await page.getByRole('button', { name: action, exact: true }).first().click();
        await pfIdle(page);
        for (let i = 0; i < 2; i++) {
          // only the dialog really open (hidden confirms also match :visible, 2026-12-07); a signing dialog (token PIN /
          // Sign W/O GPKI) may follow Submit
          const yes = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*(Yes|Ya|OK|Sign W\/O GPKI)\s*$/ });
          if (!(await yes.count())) break;
          console.log(`confirm: ${(await page.locator('.ui-dialog[aria-hidden="false"]').last().innerText()).replace(/\s+/g, ' ').slice(0, 200)}`);
          await yes.last().click();
          await pfIdle(page);
        }
        await page.waitForLoadState('networkidle').catch(() => {});
        console.log(`after ${action}: ${JSON.stringify(await page.locator('.ui-messages, .ui-growl-message, .ui-message').allInnerTexts())}`);
        console.log(`PID header: ${(await page.locator('body').innerText()).match(/PID No\.\s*\S+/)?.[0]} | ${(await page.locator('body').innerText()).match(/Status\s+[^\n]+/)?.[0]}`);
        await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', `pid-after-${action}.png`), fullPage: true });
      }
      await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'pid-just.png') });
    }
  }
  console.log('READ-ONLY: nothing saved');
});
