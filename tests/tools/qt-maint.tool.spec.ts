// QT maintenance screens (804 coverage, 2026-12-07): Specification Maintenance (SE 63550-63554), Desk Officer
// Maintenance (QDR 63460-63462 / DAR 63557-63561), Quotation/Tender Maintenance (QC cancellation 63450-63452).
// READ-ONLY: opens QA_URL as QA_USER, searches Quotation/Tender Document No. = QA_QT, dumps the list and opens each row's
// Action control to list its options (never picks one).
//   QA_TOOL=qt-maint QA_USER=881204115188 QA_URL=/web/epapp/specification-maintenance QA_QT=QT260000000004712 TEST_ENV=SIT npx playwright test tests/tools/qt-maint.tool.spec.ts --project=tools
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { openTab, pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../../support/modules/qt/pf';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-maint @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-maint');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const user = process.env.QA_USER!;
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  const url = process.env.QA_URL ?? '/web/epapp/specification-maintenance';
  await page.goto(`${env.baseURL}${url}`);
  await pfIdle(page);
  const qt = process.env.QA_QT ?? '';
  // Quotation/Tender Maintenance: Document Type (Online Bidding, Supplier Finalization, LOA, LOI…); default Quotation/Tender
  if (process.env.QA_DOCTYPE) {
    const id = await page.evaluate((want) => {
      const s = [...document.querySelectorAll('select')].find((x) => [...x.options].some((o) => o.text.trim() === want));
      return s ? s.id.replace(/_input$/, '') : '';
    }, process.env.QA_DOCTYPE);
    if (!id) throw new Error(`Document Type "${process.env.QA_DOCTYPE}" not offered`);
    await pfSelect(page, id, process.env.QA_DOCTYPE);
  }
  if (qt) {
    await page.locator('xpath=//*[contains(normalize-space(text()),"Document No.")]/following::input[@type="text"][1]').first().fill(qt);
    await page.getByRole('button', { name: 'Search', exact: true }).first().click();
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
  }
  const tag = `maint ${url.split('/').pop()} ${qt}`;
  await dumpScreen(page, tag);
  // the Action column: links / icons / split buttons / selects in the result rows
  const rows = page.locator('tbody tr').filter({ hasText: qt || /QT\d{15}/ });
  const n = await rows.count();
  for (let i = 0; i < n; i++) {
    const row = rows.nth(i);
    const ctrls = await row.evaluate((r) => [...r.querySelectorAll('a, button, img[title], select')].map((e) => `${e.tagName.toLowerCase()} ${(e.getAttribute('title') ?? '') || (e.textContent ?? '').trim().slice(0, 40)}${e.tagName === 'SELECT' ? ` [${[...(e as HTMLSelectElement).options].map((o) => o.text.trim()).join(' / ')}]` : ''}`));
    console.log(`row ${i}: ${(await row.innerText()).replace(/\s+/g, ' ').slice(0, 200)}\n   controls: ${ctrls.join(' | ')}`);
    const menuBtn = row.locator('[id$="_button"], .ui-menubutton button, .ui-splitbutton-menubutton').first();
    if (await menuBtn.count()) {
      await menuBtn.click();
      const items = await page.locator('.ui-menu:visible li').evaluateAll((ls) => ls.map((l) => `${(l.textContent ?? '').trim()}${l.classList.contains('ui-state-disabled') || l.querySelector('.ui-state-disabled') ? ' (disabled)' : ''}`));
      console.log(`   menu: ${items.join(' | ')}`);
      await page.keyboard.press('Escape');
    }
  }
  if (process.env.QA_ASSIGN && n) {
    // Desk Officer Maintenance: tick the row, "Assign To" opens the officer list (read-only unless QA_ASSIGN is a login
    // and QA_PRESS=Submit: then that officer is selected and the reassignment submitted → QDR 63460)
    await rows.first().locator('.ui-chkbox-box').first().click();
    await pfIdle(page);
    await page.getByRole('button', { name: 'Assign To' }).click();
    await pfIdle(page);
    await dumpScreen(page, `${tag} assign`);
    if (/^\d{9,}$/.test(process.env.QA_ASSIGN)) {
      const dlg = page.locator('.ui-dialog:visible').last();
      // the list is paged (15 pages on SIT): search the Identification No. first
      await dlg.locator('xpath=.//*[contains(normalize-space(text()),"Identification No.")]/following::input[@type="text"][1]').first().fill(process.env.QA_ASSIGN);
      await dlg.getByRole('button', { name: 'Search', exact: true }).click();
      await pfIdle(page);
      const pick = dlg.locator('tr').filter({ hasText: process.env.QA_ASSIGN }).first();
      if (!(await pick.count())) throw new Error(`${process.env.QA_ASSIGN} is not offered in Assign To (nothing changed)`);
      await pick.locator('td').first().click();
      await pfIdle(page);
      for (const b of ['Select', 'OK', 'Assign']) {
        const btn = dlg.getByRole('button', { name: b, exact: true });
        if (await btn.isVisible().catch(() => false)) { await btn.click(); break; }
      }
      await pfIdle(page);
      await dumpScreen(page, `${tag} assigned`);
      if (process.env.QA_PRESS) {
        const msgs = await pressAndConfirm(page, process.env.QA_PRESS, (m) => console.log(m));
        await pfIdle(page).catch(() => {});
        console.log(`${process.env.QA_PRESS}: ${[...msgs, ...(await pageMessages(page))].join(' | ')}`);
      }
    }
    return;
  }
  if (process.env.QA_OPEN === '1' && n) {
    // the row's pencil ("Click … to update"), or with QA_OPTION its "Option" menu item (Quotation/Tender Maintenance:
    // View | Update | Clone): opens the maintenance form, saves nothing
    if (process.env.QA_OPTION) {
      await rows.first().getByRole('button', { name: 'Option' }).click();
      await page.locator('.ui-menu:visible li').filter({ hasText: new RegExp(`^\\s*${process.env.QA_OPTION}\\s*$`) }).first().click();
    } else {
      // pencil (Specification Maintenance) or the document-number link (Desk Officer Maintenance)
      const pencil = rows.first().locator('img[title*="update" i], img[title*="pencil" i]');
      if (await pencil.count()) await pencil.first().click();
      else await rows.first().getByRole('link', { name: qt }).click();
    }
    await pfIdle(page);
    await page.waitForLoadState('networkidle').catch(() => {});
    await dumpScreen(page, `${tag} opened`);
    console.log(`tabs: ${(await page.locator('li.ui-tabmenuitem:visible, ul.ui-tabs-nav li:visible').allInnerTexts()).map((t) => t.trim()).join(' | ')}`);
    // QA_TABS="Committee Appointment,…": open each side tab and dump it (read-only)
    for (const t of (process.env.QA_TABS ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
      await openTab(page, t);
      await pfIdle(page);
      await dumpScreen(page, `${tag} tab ${t}`);
      const open = await page.evaluate(() => [...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, select, button')].filter((e) => (e as HTMLElement).offsetParent && !(e as HTMLInputElement).disabled && !(e as HTMLInputElement).readOnly && !e.closest('.ui-dialog')).map((e) => `${e.tagName.toLowerCase()}:${e.id.split(':').pop()}${e.tagName === 'BUTTON' ? `"${(e as HTMLElement).innerText.trim()}"` : ''}`));
      console.log(`editable on ${t}: ${open.join(', ')}`);
    }
    // QA_CLICKS="Ptj;Quotation Committee/Procurement Board Approval": click visible elements by their exact text (sub-tabs,
    // checkbox labels) and dump after each — UI only, nothing is saved without Submit
    for (const t of (process.env.QA_CLICKS ?? '').split(';').map((s) => s.trim()).filter(Boolean)) {
      await page.locator('a:visible, label:visible, span:visible, li:visible').filter({ hasText: new RegExp(`^\\s*${t.replace(/[/()]/g, '\\$&')}\\s*$`) }).last().click();
      await page.waitForLoadState('networkidle').catch(() => {});
      if (process.env.QA_LATE_ADD) await page.getByText('Supplier Attendance Record').waitFor({ timeout: 60_000 });
      await page.waitForLoadState('networkidle').catch(() => {});
      await pfIdle(page);
      await dumpScreen(page, `${tag} click ${t}`);
    }
    // QA_SPEC_ITEM="<Item Type>" (SE 63550): in the open "Create Specification" dialog (QA_CLICKS="Create Specification")
    // pick the Item Type, Search, list the templates. QA_SPEC_PICK=1 (STATE-CHANGING) presses the first row's Action.
    if (process.env.QA_SPEC_ITEM) {
      const dlg = page.locator('.ui-dialog:visible').last();
      const sels = await dlg.locator('select').evaluateAll((ss) => ss.map((s) => ({ id: s.id.replace(/_input$/, ''), opts: [...(s as HTMLSelectElement).options].map((o) => o.text.trim()) })));
      console.log(`spec selects: ${JSON.stringify(sels)}`);
      const item = sels.find((s) => s.opts.some((o) => o.toLowerCase() === process.env.QA_SPEC_ITEM!.toLowerCase()));
      if (!item) throw new Error(`Item Type ${process.env.QA_SPEC_ITEM} not offered (nothing changed)`);
      await pfSelect(page, item.id, process.env.QA_SPEC_ITEM);
      await pfIdle(page);
      await dlg.getByRole('button', { name: 'Search', exact: true }).click();
      await pfIdle(page);
      const rows = await dlg.locator('tr[data-ri]').allInnerTexts();
      console.log(`templates (${rows.length}):\n  ${rows.slice(0, 15).map((r) => r.replace(/\s+/g, ' ')).join('\n  ')}`);
      await dumpScreen(page, `${tag} spec templates`);
      if (process.env.QA_SPEC_PICK === '1' && rows.length) {
        await dlg.locator('tr[data-ri]').first().locator('td').last().locator('a, button, img').first().click();
        await pfIdle(page);
        await page.waitForLoadState('networkidle').catch(() => {});
        console.log(`after pick: ${(await pageMessages(page)).join(' | ')}`);
        await dumpScreen(page, `${tag} spec picked`);
        if (process.env.QA_SPEC_SAVE === '1') {
          // STATE-CHANGING: title + Save on the template editor (writes SC_QT_DOC → SE 63550 expected)
          await page.locator('textarea:visible:not([readonly]):not([disabled])').first().fill('QA SE 63550 spec');
          console.log(`spec Save: ${(await pressAndConfirm(page, 'Save', (m) => console.log(m))).join(' | ')} ${(await pageMessages(page)).join(' | ')}`);
          await dumpScreen(page, `${tag} spec saved`);
        }
      }
      return;
    }
    // QA_LATE_ADD="<company name>" (BSA 63500, after the briefing attendance is finalized, BSV 60551): on the briefing's
    // additional-supplier page (opened with QA_CLICKS="<briefing description>") Add that supplier, tick the first
    // attendee, remark + supporting document. UI only unless QA_SAVE=1 (Save); QA_PRESS=Submit then Back → Submit.
    if (process.env.QA_LATE_ADD) {
      const name = process.env.QA_LATE_ADD;
      await page.getByRole('button', { name: 'Add', exact: true }).click();
      await pfIdle(page);
      const dlg = page.locator('.ui-dialog:visible').last();
      const selId = (await dlg.locator('select').first().getAttribute('id'))!.replace(/_input$/, '');
      await pfSelect(page, selId, 'Business / Company Name');
      await pfIdle(page);
      await dlg.locator('input[type=text]:not([id$="_focus"])').first().fill(name);
      await dlg.getByRole('button', { name: 'Search', exact: true }).click();
      await pfIdle(page);
      await dlg.locator('tr[data-ri]').filter({ hasText: name }).first().locator('.ui-chkbox-box').click();
      await pfIdle(page);
      await dlg.getByRole('button', { name: 'Select', exact: true }).click();
      await pfIdle(page);
      const att = page.locator('table:has(th:has-text("Attendance")) tbody tr[data-ri]:visible').first();
      await att.locator('td').last().locator('div.ui-chkbox-box').first().click();
      await pfIdle(page);
      await page.locator('textarea:visible').first().fill('QA automation: additional supplier after the briefing (BSA 63500)');
      await page.getByRole('button', { name: 'Attach File(s)' }).click();
      await pfIdle(page);
      const input = page.locator('.ui-dialog:not([aria-hidden="true"]) input[type=file]').first();
      await input.waitFor({ state: 'attached', timeout: 15_000 });
      const path = await import('path');
      await input.setInputFiles(path.resolve(__dirname, '..', '..', 'fixtures', 'files', 'File_pdf_for_testing.pdf'));
      await page.locator('.ui-dialog:not([aria-hidden="true"]) table.files td.start button').first().click().catch(() => {});
      await page.waitForLoadState('networkidle').catch(() => {});
      await pfIdle(page);
      await page.locator('.ui-dialog:not([aria-hidden="true"])').filter({ has: page.locator('input[type=file]') }).getByRole('button', { name: 'Close', exact: true }).click().catch(() => {});
      await pfIdle(page);
      await dumpScreen(page, `${tag} late add ${name}`);
      if (process.env.QA_SAVE !== '1') { console.log('READ-ONLY: not saved'); return; }
      // STATE-CHANGING
      console.log(`Save: ${(await pressAndConfirm(page, 'Save', (m) => console.log(m))).join(' | ')}`);
      await dumpScreen(page, `${tag} late saved`);
      if (process.env.QA_PRESS === 'Submit') {
        await page.getByRole('button', { name: '<< Back' }).click();
        await pfIdle(page);
        await page.waitForLoadState('networkidle').catch(() => {});
        const msgs = await pressAndConfirm(page, 'Submit', (m) => console.log(m));
        await pfIdle(page).catch(() => {});
        console.log(`Submit: ${[...msgs, ...(await pageMessages(page))].join(' | ')}`);
        await dumpScreen(page, `${tag} late submitted`);
      }
      return;
    }
    // QA_TICK="Quotation Committee/Procurement Board Approval": tick that Type of Approval checkbox on tab Approval
    // (UI only until Submit), then report which Details / Publishing fields became editable
    for (const t of (process.env.QA_TICK ?? '').split(';').map((s) => s.trim()).filter(Boolean)) {
      await openTab(page, 'Approval');
      await pfIdle(page);
      const box = page.locator(`xpath=//label[normalize-space()="${t}"]/preceding::div[contains(@class,"ui-chkbox-box")][1]`).first();
      await box.click();
      await pfIdle(page);
      await dumpScreen(page, `${tag} tick ${t}`);
      for (const tab of ['Quotation / Tender Details', 'Publishing Detail']) {
        await openTab(page, tab);
        await pfIdle(page);
        const open = await page.evaluate(() => [...document.querySelectorAll('input[type=text], input:not([type]), textarea, select')].filter((e) => (e as HTMLElement).offsetParent && !(e as HTMLInputElement).disabled && !(e as HTMLInputElement).readOnly && !e.closest('.ui-dialog') && !/date(from|to)|frm2|to2_input|From2|To2/i.test(e.id)).map((e) => e.id.split(':').pop()));
        console.log(`after tick "${t}" → ${tab} editable: ${open.join(', ')}`);
      }
    }
    if (process.env.QA_BSV_MAX) {
      // BSV update (request 358, BSA 63503; SIT QT3278 sent it with the DAR request): Briefing / Site Visit → the
      // briefing row's pencil → Maximum Attendance = QA_BSV_MAX → OK (UI until Submit)
      await openTab(page, 'Briefing / Site Visit');
      await pfIdle(page);
      const row = page.locator('tr[data-ri]:visible').filter({ hasText: 'Taklimat QA automation' }).first();
      const ctrls = await row.evaluate((r) => [...r.querySelectorAll('a, img, button')].map((e) => `${e.tagName}:${e.getAttribute('title') ?? ''}:${e.id.split(':').pop()}`));
      console.log(`bsv row controls: ${ctrls.join(' | ')}`);
      await row.locator('a, img, button').last().click();
      await pfIdle(page);
      const dlg = page.locator('.ui-dialog:visible').last();
      await dumpScreen(page, `${tag} bsv edit`);
      const max = dlg.locator('xpath=.//*[normalize-space(text())="Maximum Attendance"]/following::input[@type="text"][1]').first();
      console.log(`bsv dialog: max attendance ${await max.inputValue().catch(() => '?')} editable=${await max.isEditable().catch(() => false)}`);
      await max.fill(process.env.QA_BSV_MAX);
      await dlg.getByRole('button', { name: 'OK', exact: true }).click();
      await pfIdle(page);
      console.log(`bsv edit: ${(await pageMessages(page)).join(' | ')} dialog open=${await dlg.isVisible().catch(() => false)}`);
      await dumpScreen(page, `${tag} bsv edited`);
    }
    if (process.env.QA_DOA) {
      // DAR (request 1527 Desk Officer Assistant Appointment, published BSV QT): Publishing Detail → DESK OFFICER
      // ASSISTANT → Add → dialog. QA_DOA=1 dumps the dialog; QA_DOA=<login> searches and selects that officer (UI until Submit)
      await openTab(page, 'Publishing Detail');
      await pfIdle(page);
      // the only enabled Add on this tab (the header is upper-cased by CSS)
      await page.locator('button:visible:not([disabled])').filter({ hasText: /^\s*Add\s*$/ }).last().click();
      await pfIdle(page);
      // Add puts a row with a "- Select One -" name menu into the table (no dialog)
      const sel = await page.evaluate(() => [...document.querySelectorAll('select')].filter((s) => (s.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent && /^\s*Name\s*$/.test((s.closest('table') as HTMLTableElement | null)?.tHead?.innerText ?? '')).map((s) => ({ id: s.id.replace(/_input$/, ''), opts: [...s.options].map((o) => o.text.trim()).filter((t) => t && !/Select One/i.test(t)) })).pop());
      if (!sel) throw new Error('no Desk Officer Assistant name menu after Add (nothing changed)');
      console.log(`doa options: ${sel.opts.join(' | ')}`);
      if (process.env.QA_DOA !== '1') {
        const want = sel.opts.find((o) => o.toLowerCase().includes(process.env.QA_DOA!.toLowerCase()));
        if (!want) throw new Error(`"${process.env.QA_DOA}" is not offered (nothing changed)`);
        await pfSelect(page, sel.id, want);
        await pfIdle(page);
        console.log(`doa picked: ${want} ${(await pageMessages(page)).join(' | ')}`);
      }
      await dumpScreen(page, `${tag} doa`);
    }
    if (process.env.QA_PERIOD) {
      // PTJ (request type 350 Extension Validity Of Publication, published QT): Publishing Detail → Publishing Period
      // (Days) = QA_PERIOD (saved only by the Submit that follows)
      // the editable box is on Quotation / Tender Details (id …:publishperiod); Publishing Detail only shows it
      await openTab(page, 'Quotation / Tender Details');
      await pfIdle(page);
      const box = page.locator('input[id$=":publishperiod"]').first();
      const state = await box.evaluate((e) => `id=${e.id} value=${(e as HTMLInputElement).value} disabled=${(e as HTMLInputElement).disabled} readOnly=${(e as HTMLInputElement).readOnly}`);
      console.log(`publishing period box: ${state}`);
      if (/disabled=true|readOnly=true/.test(state)) throw new Error('Publishing Period is not editable here (nothing changed)');
      await box.click();
      await box.press('Control+A');
      await box.pressSequentially(process.env.QA_PERIOD);
      await box.press('Tab');
      await pfIdle(page);
      console.log(`publishing period ${await box.inputValue()} | ${(await pageMessages(page)).join(' | ')}`);
      await dumpScreen(page, `${tag} period`);
    }
    if (process.env.QA_VALIDITY) {
      // EPV (extend proposal validity, QT at 60010+): Publishing Detail → Proposal Validity (Days) = QA_VALIDITY (saved
      // only by the Submit that follows)
      // the editable box is on the first tab (Quotation / Tender Details); Publishing Detail only shows it
      await openTab(page, 'Quotation / Tender Details');
      await pfIdle(page);
      const box = page.locator('input[id$="proposalvalidity"]').first();
      const state = await box.evaluate((e) => `id=${e.id} disabled=${(e as HTMLInputElement).disabled} readOnly=${(e as HTMLInputElement).readOnly} visible=${!!(e as HTMLElement).offsetParent}`);
      console.log(`proposal validity box: ${state}`);
      if (/disabled=true|readOnly=true/.test(state)) throw new Error('Proposal Validity is not editable here (nothing changed)');
      await box.click();
      await box.press('Control+A');
      await box.pressSequentially(process.env.QA_VALIDITY);
      await box.press('Tab');
      await pfIdle(page);
      console.log(`proposal validity ${await box.inputValue()} → expiry ${await page.locator('[id$=":proposalvalidityid_input"], [id$=":proposalvalidityid"]').first().inputValue().catch(() => '?')}`);
      await dumpScreen(page, `${tag} validity`);
    }
    if (process.env.QA_PRESS) {
      // STATE-CHANGING (QA_PRESS=Submit): press that button and answer its confirmation
      const msgs = await pressAndConfirm(page, process.env.QA_PRESS, (m) => console.log(m));
      await pfIdle(page).catch(() => {});
      console.log(`${process.env.QA_PRESS}: ${[...msgs, ...(await pageMessages(page))].join(' | ')}`);
      await dumpScreen(page, `${tag} after ${process.env.QA_PRESS}`);
      if (process.env.QA_THEN) {
        // STATE-CHANGING second press (QT cancellation: Cancel opens "Request Details" → remark + QA_THEN=Submit → QC 63450)
        await page.evaluate((r) => document.querySelectorAll('textarea').forEach((t) => {
          const ta = t as HTMLTextAreaElement;
          if (ta.offsetWidth && !ta.disabled && !ta.readOnly && !ta.value && !ta.closest('.ui-dialog')) { ta.value = r; ta.dispatchEvent(new Event('change', { bubbles: true })); }
        }), process.env.QA_REMARK ?? 'Cancellation for QA automation (SIT test document)');
        const m2 = await pressAndConfirm(page, process.env.QA_THEN, (m) => console.log(m));
        await pfIdle(page).catch(() => {});
        console.log(`${process.env.QA_THEN}: ${[...m2, ...(await pageMessages(page))].join(' | ')}`);
      }
      return;
    }
  }
  console.log('READ-ONLY: nothing saved');
});
