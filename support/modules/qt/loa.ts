import path from 'node:path';
import type { Page } from '@playwright/test';
import { openTasks } from '../../core/bpm-tasks';
import { currentStatus } from '../../core/doc-status';
import { sitQuery } from '../../core/sit-db';
import { clickButton, openTab, pageMessages, pfIdle, pfSelect, pressAndConfirm } from './pf';
import type { StageCtx } from './stages';
import { openTask } from './tasklist';

/*
 * Letter of Acceptance of a QT (LA, after the LOI is completed 62405). BPM: "Prepare LOA" (QT task, Desk Officer) →
 * "Prepare Letter Of Acceptance" → the LOA form (General Information, Letter Of Acceptance And Attachment, Zone / Item,
 * Payment Deduction, Bank Details, Fulfilment Schedule, Performance Bond, Verification And Approval, Approval).
 * Mapped on SIT 2026-11-25 with QT260000000004539; defaults kept: warranty No, bond No, approval No, agreement Yes.
 */

/** The newest LA of a QT (SC_LOA → SC_LOI_LOA.DOC_ID = SC_QT.QT_ID), or ''. */
export function loaOf(qt: string): string {
  return sitQuery(`select a.loa_no from ngep_sit.sc_loa a join ngep_sit.sc_loi_loa x on x.loi_loa_id = a.loi_loa_id join ngep_sit.sc_qt q on q.qt_id = x.doc_id where q.qt_no = '${qt.replace(/'/g, '')}' order by a.created_date desc`)[0]?.[0] ?? '';
}

async function pickDate(page: Page, input: string) {
  const box = page.locator(input).first();
  if ((await box.inputValue()).trim()) return;
  await box.locator('xpath=following-sibling::button[contains(@class,"ui-datepicker-trigger")]').click();
  const picker = page.locator('#ui-datepicker-div');
  await picker.waitFor({ state: 'visible' });
  const today = new Date().getDate();
  const days = picker.locator('td:not(.ui-datepicker-other-month):not(.ui-datepicker-unselectable):not(.ui-state-disabled) a');
  for (let i = 0; i < (await days.count()); i++) {
    if (Number((await days.nth(i).innerText()).trim()) >= today) {
      await days.nth(i).click();
      await pfIdle(page);
      return;
    }
  }
}

const SIGNED_LOA_PDF = path.resolve(__dirname, '..', '..', '..', 'fixtures', 'files', 'File_pdf_for_testing.pdf');

/**
 * Tab "Letter Of Acceptance And Attachment" (Submit: ERR-760441 "Surat Setuju Terima (Termasuk Lampiran A) is mandatory
 * to upload"): LOA Signing Date By Government, LOA Signer (search pop-up "Listing - User" → row → Select), designation,
 * and the signed Surat Setuju Terima on contents row 0 (upload button → "Choose Files" → start icon). SIT 2026-11-25.
 */
async function loaSignerAndLetter(page: Page, log: (m: string) => void) {
  await openTab(page, 'Letter Of Acceptance And Attachment');
  await pfIdle(page);
  await pickDate(page, 'input[id$="govSignDate_input"]');
  const signer = page.locator('input[id$="lovUser:lovUserlov"]').first();
  if (!(await signer.inputValue()).trim()) {
    await page.locator('[id$="lovUser:lovUserlovLink"]').click();
    await pfIdle(page).catch(() => {});
    const dlg = page.locator('.ui-dialog:visible').filter({ hasText: 'Listing - User' }).last();
    await dlg.waitFor({ timeout: 20_000 });
    const row = dlg.locator('tr[data-ri]').filter({ hasText: 'Aidid Bin Tajuddin' }).or(dlg.locator('tr[data-ri]').first()).first();
    await row.locator('td').first().click();
    await pfIdle(page).catch(() => {});
    await dlg.getByRole('button', { name: 'Select', exact: true }).click();
    await pfIdle(page);
  }
  const desig = page.locator('input[id$="loaSignerDesigId"]').first();
  if (!(await desig.inputValue()).trim()) await desig.fill('Pengarah');
  log(`LOA signer: ${await signer.inputValue()} (${await desig.inputValue()})`);
  const row0 = page.locator('tbody[id$="contentsTbl_data"] > tr[data-ri="0"]');
  if (!/\.pdf/i.test(await row0.innerText().catch(() => ''))) {
    await page.locator('[id$="0:scDocUploadBtn:scDocUploadBtnBtn"]').first().click();
    await pfIdle(page).catch(() => {});
    const up = page.locator('.ui-dialog:visible').filter({ has: page.locator('input[type=file]') }).last();
    await up.waitFor({ timeout: 20_000 });
    await up.locator('input[type=file]').setInputFiles(SIGNED_LOA_PDF);
    const start = up.locator('td.start button, button.start, .ui-fileupload-upload').or(up.locator('table.files button').first()).first();
    await start.waitFor({ timeout: 15_000 });
    await start.click();
    await pfIdle(page).catch(() => {});
    for (let i = 0; i < 30 && (await up.isVisible().catch(() => false)) && (await up.locator('td.start button').count()); i++) await page.waitForTimeout(500);
    await page.waitForTimeout(1500);
    if (await up.isVisible().catch(() => false)) await up.getByRole('button', { name: 'Close', exact: true }).click().catch(() => {});
    await pfIdle(page).catch(() => {});
    log(`Surat Setuju Terima uploaded: ${(await row0.innerText().catch(() => '')).replace(/\s+/g, ' ').trim().slice(0, 80)}`);
  }
}

/** QT-021: Prepare LOA → Prepare Letter Of Acceptance → General Information (file reference, effective date) → Save → Submit. */
/** saveOnly (WIP pack V4, 2026-12-17): stop after the first Save, the LA draft at 62500 Pending Letter Of Acceptance Submission. */
export async function prepareLoa(ctx: StageCtx, qt: string, saveOnly = false): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  const existing = loaOf(qt);
  if (existing) {
    // the first Save creates the LA and leaves the form ("Further action … through Task List"); reopen it from the
    // LOI / LOA list of the same Prepare LOA task (row button), never create a second LA (SIT 2026-11-25)
    log(`reopening the LOA draft ${existing}`);
    await page.locator('tr').filter({ hasText: existing }).locator('button').last().click();
  } else {
    await page.getByRole('button', { name: 'Prepare Letter Of Acceptance' }).first().click();
  }
  await pfIdle(page);
  await page.locator('[id$="fileExtNo"]').first().waitFor({ timeout: 30_000 });
  // QA_LOA_PROBE=1 (2026-12-23): read where "approval" is asked on the form (every tab), then stop; nothing is saved
  if (process.env.QA_LOA_PROBE) {
    const dumpApproval = async (where: string) => log(`${where}: ${JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('tr, .ui-g, .ui-panelgrid-cell, div.form-group, label')]
      .map((e) => (e as HTMLElement).innerText.replace(/\s+/g, ' ').trim()).filter((t) => /approv/i.test(t) && t.length < 200)
      .concat([...document.querySelectorAll('input, select')].map((e) => e.id).filter((id) => /approv/i.test(id))).filter((v, i, a) => a.indexOf(v) === i)))}`);
    await dumpApproval('form');
    log(`approvalReq: ${JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('[id*="approvalReq"]')].map((e) => {
      let p = e as HTMLElement | null; const chain: string[] = [];
      for (let i = 0; p && i < 8; i++, p = p.parentElement) chain.push(`${p.tagName}${p.id ? '#' + p.id.split(':').pop() : ''}${getComputedStyle(p).display === 'none' ? '(hidden)' : ''}`);
      return { id: e.id, visible: !!(e as HTMLElement).offsetWidth, checked: (e as HTMLInputElement).checked, disabled: (e as HTMLInputElement).disabled, label: document.querySelector(`label[for="${e.id}"]`)?.textContent?.trim(), chain: chain.join('<') };
    })))}`);
    const tabs = await page.locator('.ui-menuitem-link:visible, .ui-tabs-nav a:visible').allInnerTexts();
    log(`tabs: ${tabs.map((t) => t.trim()).filter(Boolean).join(' | ')}`);
    for (const t of tabs.map((x) => x.trim()).filter((x) => /approv/i.test(x))) {
      await loaMenu(page, t).catch(() => {});
      await pfIdle(page);
      await dumpApproval(`tab ${t}`);
      await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', `loa-tab-${t.replace(/\W+/g, '_')}.png`), fullPage: true });
    }
    await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'loa-form.png'), fullPage: true });
    throw new Error('QA_LOA_PROBE: form read, nothing saved');
  }
  const ref = page.locator('input[id$="fileExtNo"]').first();
  if (!(await ref.inputValue()).trim()) await ref.fill(`QA/AUTO/${qt.slice(-6)}`);
  await pickDate(page, 'input[id$="effdate_input"]');
  // central contracts only: "Accumulated Procurement Amount can exceed Contract Value is mandatory" (SIT 2026-11-30,
  // QT260000000004618) → No (orders may not exceed the contract value), when the question is on the form and unanswered
  // the form is laid out with divs: take the first "No" radio label after the question text
  const accNo = page.locator('xpath=//*[contains(normalize-space(text()),"Accumulated Procurement Amount")]/following::label[normalize-space()="No"][1]').first();
  if (await accNo.isVisible().catch(() => false)) {
    const radio = page.locator(`[id="${await accNo.getAttribute('for')}"]`);
    if (!(await radio.isChecked().catch(() => false))) {
      await accNo.click();
      await pfIdle(page);
    }
    log('accumulated procurement amount can exceed contract value: No');
  }
  // central contract of a PTJ with IS_BPK = 0: "Agency is required" (ERR-760400) and the field is empty (SIT 2026-12-29,
  // QT260000000005206); the pop-up offers only the central-contract PTJs of the ministry. QA_LOA_AGENCY = PTJ code
  const agency = process.env.QA_LOA_AGENCY;
  const agencyField = page.locator('input[id$=":form:itSelectedPtj"]').first();
  if (agency && (await agencyField.isVisible().catch(() => false)) && !(await agencyField.inputValue()).trim()) {
    await page.locator('[id$=":form:ptjSearchCL"]').click();
    await pfIdle(page);
    const dlg = page.locator('.ui-dialog:visible').filter({ hasText: 'Listing - Pusat Tanggungjawab' }).last();
    await dlg.waitFor({ timeout: 20_000 });
    await dlg.getByRole('button', { name: 'Search', exact: true }).click();
    await pfIdle(page);
    const row = dlg.locator('tr[data-ri]').filter({ hasText: agency });
    if ((await row.count()) !== 1) throw new Error(`LOA Agency ${agency}: ${await row.count()} rows in the search (nothing saved)`);
    await row.locator('td').first().click();
    await pfIdle(page);
    await dlg.getByRole('button', { name: 'Select', exact: true }).click();
    await pfIdle(page);
    if (!(await agencyField.inputValue()).trim()) throw new Error(`LOA Agency ${agency} was not taken over (nothing saved)`);
    log(`agency: ${await agencyField.inputValue()}`);
  }
  await clickButton(page, 'Save');
  const saved = (await pageMessages(page)).join(' | ');
  log(`LOA save: ${saved || 'no message'}`);
  if (/mandatory|ERR-/i.test(saved) && !/success/i.test(saved)) throw new Error(`LOA save refused: ${saved}`);
  if (saveOnly) return { messages: [saved, `LOA draft ${loaOf(qt) || '(number not found)'}`] };
  if (!existing) {
    // a brand-new LA leaves the form after its first Save: come back to it through the task
    await openTask(page, ctx.baseURL, qt, log);
    await page.locator('tr').filter({ hasText: loaOf(qt) }).locator('button').last().click();
    await pfIdle(page);
  }
  await loaSignerAndLetter(page, log);
  await clickButton(page, 'Save');
  log(`LOA save (signer + letter): ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  // QA_LOA_APPROVAL=Yes (WIP 070-072, 2026-12-23): tab Approval → "approval required" Yes, so the LA goes 62500 → 62501
  // Pending LOA Approval (IS_APPROVAL_REQ = 1, as LA260000000004257 → 62502 → 62508) instead of straight to 62504
  if (process.env.QA_LOA_APPROVAL === 'Yes') await loaApprovalRequired(page, log, async () => {
    // the Approver list shows only on a freshly opened form: reopen the draft from the task
    await openTask(page, ctx.baseURL, qt, log);
    await page.locator('tr').filter({ hasText: loaOf(qt) }).locator('button').last().click();
    await pfIdle(page);
    await page.locator('[id$="fileExtNo"]').first().waitFor({ timeout: 30_000 });
  });
  if (process.env.QA_LOA_STOP_BEFORE_SUBMIT) {
    await page.screenshot({ path: path.join(process.env.TEMP ?? '.', 'qa-probe', 'loa-before-submit.png'), fullPage: true });
    throw new Error('QA_LOA_STOP_BEFORE_SUBMIT: saved, not submitted');
  }
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`LOA submit: ${msgs.join(' | ') || 'no message'}`);
  if (process.env.QA_LOA_APPROVAL === 'Yes') {
    // approval asked: the LA must wait at 62501 Pending Letter Of Acceptance Approval (WIP 070), not go on to 62504
    const la = loaOf(qt);
    const st = await waitLa(page, la, 62501);
    if (st !== 62501) throw new Error(`${la} at ${st} after Submit, expected 62501 (approval required)`);
    return { messages: [...msgs, `LOA ${la} at 62501 (approval required)`] };
  }
  return { messages: [...msgs, `LOA ${loaOf(qt) || '(number not found)'}`] };
}

/**
 * QT-022: the supplier's company admin accepts the LOA (BPM "Accept LOA", e.g. firstallied123 for FIRST ALLIED; the
 * task names only that login, SIT shared default password, as ngep-runner's loa-run did) → 62505. SIT 2026-11-25.
 */
export async function acceptLoa(ctx: StageCtx & { as: (u: string) => Promise<void> }, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const la = loaOf(qt);
  if (!la) throw new Error(`${qt} has no LOA`);
  let task = openTasks(la, 'Accept LOA')[0];
  for (let i = 0; !task && i < 12; i++) {
    await page.waitForTimeout(10_000);
    task = openTasks(la, 'Accept LOA')[0];
  }
  const user = task?.claimedBy || task?.assignees[0];
  if (!user) throw new Error(`no open "Accept LOA" task with a user for ${la}`);
  log(`Accept LOA ${la} -> ${user}`);
  await ctx.as(user);
  await openTask(page, ctx.baseURL, la, log);
  const buttons = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  log(`Accept LOA form: ${await page.title()} | buttons: ${buttons.join(', ')}`);
  if (!buttons.includes('Accept')) throw new Error(`No Accept button on ${la} (nothing pressed). Buttons: ${buttons.join(' | ')}`);
  // items without an item code block Accept (ERR-760436); then the supplier's documents (as ngep-runner acceptLoa)
  await assignItemCodes(page, log);
  await loaMenu(page, 'Letter Of Acceptance And Attachment');
  for (const doc of ['Perakuan Penerimaan', 'Lampiran 7', 'Lampiran C']) log(`${doc}: ${await uploadRow(page, doc)}`);
  await loaMenu(page, 'General Information');
  // "LOA Signing Date By Supplier is required" (ERR-760400): every empty date picker on the form gets today or later
  const dates = await page.evaluate(() => [...document.querySelectorAll('input.hasDatepicker, input[id$="_input"]')].filter((e) => (e as HTMLElement).offsetParent && !(e as HTMLInputElement).value && !(e as HTMLInputElement).disabled && (e.nextElementSibling as HTMLElement | null)?.classList.contains('ui-datepicker-trigger')).map((e) => e.id));
  for (const id of dates) await pickDate(page, `[id="${id}"]`);
  log(`supplier dates filled: ${dates.length}`);
  // Bank Details (ERR-760400 "Account No. is required"), Supplier Signer and Supplier Witness Details (SIT 2026-11-25)
  for (const end of ['accountNoId', 'supplierContractSigner']) {
    const m = await page.evaluate((e) => {
      const s = document.querySelector(`select[id$="${e}_input"]`) as HTMLSelectElement | null;
      if (!s || !/Select One/i.test(s.selectedOptions[0]?.text ?? '')) return null;
      return { id: s.id.replace(/_input$/, ''), opt: [...s.options].find((o) => o.value && !/Select One/i.test(o.text))?.text.trim() ?? '' };
    }, end);
    if (m?.opt) {
      await pfSelect(page, m.id, m.opt);
      await pfIdle(page);
      log(`${end}: ${m.opt}`);
    }
  }
  const witness: [string, string][] = [['witnessName', 'Saksi Ujian QA'], ['identificationNo', '900101015555'], ['designation', 'Pengurus'], ['address', 'Aras 1, Kompleks Ujian QA, 81300 Johor'], ['phoneNo', '0379857777'], ['faxNo', '0379857888'], ['mobileNo', '0123456789'], ['email', 'qa.automation@example.com']];
  for (const [end, value] of witness) {
    const f = page.locator(`[id$="form:${end}"]`).first();
    if ((await f.count()) && (await f.isEditable()) && !(await f.inputValue()).trim()) await f.fill(value);
  }
  await page.evaluate(() => {
    for (const t of document.querySelectorAll('textarea')) {
      const ta = t as HTMLTextAreaElement;
      if (ta.offsetWidth && !ta.readOnly && !ta.disabled && !ta.value && !ta.closest('.ui-dialog')) { ta.value = 'Accepted (QA automation)'; ta.dispatchEvent(new Event('change', { bubbles: true })); }
    }
  });
  const msgs = await pressAndConfirm(page, 'Accept', log);
  if (!msgs.some((m) => /success|accepted|acknowledg/i.test(m))) throw new Error(`Accept LOA not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${la} at ${await waitLa(page, la, 62505)}`] };
}

// ---- ported from ngep-runner stages/directloa.mjs (assignItemCodes, uploadRow, verifyLoa; SIT-proven there) ----

/** The form's approvalReq radio (main form, default No; read on LA260000000004565): tick Yes, pick an approver if asked, Save. */
async function loaApprovalRequired(page: Page, log: (m: string) => void, reopen: () => Promise<void>) {
  await loaMenu(page, 'General Information').catch(() => {});
  await pfIdle(page);
  const yes = page.locator('[id$="approvalReq:0"]');
  if (!(await yes.count())) throw new Error('LOA Approval tab: no "approval required" choice (nothing submitted)');
  const label = page.locator(`label[for$="approvalReq:0"]`).first();
  log(`approval required choices: ${(await page.locator('label[for*="approvalReq"]').allInnerTexts()).join(' / ')}`);
  if (!/yes/i.test((await label.innerText().catch(() => '')) || '')) throw new Error(`approvalReq:0 is "${await label.innerText().catch(() => '?')}", not Yes (nothing submitted)`);
  await label.click();
  await pfIdle(page);
  // an approver list may appear once Yes is chosen: take the first real option of each empty visible select
  for (const sel of await page.locator('select:visible').all()) {
    const id = (await sel.getAttribute('id')) ?? '';
    const opts = (await sel.locator('option').allInnerTexts()).map((t) => t.trim());
    const cur = await sel.evaluate((s) => (s as HTMLSelectElement).selectedOptions[0]?.text.trim() ?? '');
    if (/select/i.test(cur) && opts.length > 1) {
      await pfSelect(page, id.replace(/_input$/, ''), opts.find((o) => !/select/i.test(o))!);
      await pfIdle(page);
      log(`approval: ${id.split(':').pop()} = ${opts.find((o) => !/select/i.test(o))}`);
    }
  }
  log(`approval tab: ${(await page.locator('#main-content').innerText()).replace(/\s+/g, ' ').match(/Approval.{0,400}$/)?.[0] ?? ''}`.slice(0, 600));
  await clickButton(page, 'Save');
  log(`LOA save (approval Yes): ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  // tab Approval opens once Yes is saved: "Approver *" (loaApprover; ERR-760315 "Approver is required" without it).
  // QA_LOA_APPROVER = part of a name to choose; default the first option that is not a "DO NOT USE" account
  await reopen();
  // the probe found the list after opening Verification And Approval, then Approval (LA260000000004565)
  await loaMenu(page, 'Verification And Approval').catch(() => {});
  await pfIdle(page);
  await loaMenu(page, 'Approval');
  await pfIdle(page);
  const sel = page.locator('select[id$="loaApprover_input"]');
  await sel.waitFor({ state: 'attached', timeout: 20_000 });
  const opts = (await sel.locator('option').allInnerTexts()).map((t) => t.trim()).filter((t) => t && !/select one/i.test(t));
  log(`approvers offered: ${opts.join(' | ')}`);
  const want = process.env.QA_LOA_APPROVER;
  const pick = opts.find((o) => (want ? o.toUpperCase().includes(want.toUpperCase()) : !/do not use/i.test(o)));
  if (!pick) throw new Error(`no usable LOA approver (${opts.join(' | ') || 'none offered'}); nothing submitted`);
  await pfSelect(page, ((await sel.getAttribute('id')) ?? '').replace(/_input$/, ''), pick);
  await pfIdle(page);
  log(`LOA approver: ${pick}`);
  await clickButton(page, 'Save');
  log(`LOA save (approver): ${(await pageMessages(page)).join(' | ') || 'no message'}`);
}

async function loaMenu(page: Page, label: string) {
  await page.getByText(label, { exact: true }).first().click({ timeout: 15_000 });
  await pfIdle(page);
  await page.waitForTimeout(1000);
}

/** Attach the test PDF on the document-table row whose title contains `title` (rows with an upload button only). */
async function uploadRow(page: Page, title: string): Promise<string> {
  const row = page.locator('tbody tr:visible', { hasText: title, has: page.locator('[id*="Upload"]') }).last();
  const attach = row.locator('[id*="Upload"]').locator('xpath=descendant-or-self::*[self::button or self::a]').first();
  if (!(await attach.count())) return 'no upload button';
  const input = page.locator('.ui-dialog:not([aria-hidden="true"]) input[type=file]').first();
  let fresh = false;
  for (let i = 0; i < 3 && !fresh; i++) {
    await page.locator('.ui-dialog:visible').first().waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {});
    await attach.click();
    await pfIdle(page);
    fresh = await input.waitFor({ state: 'attached', timeout: 10_000 }).then(() => true, () => false);
    if (!fresh) { await page.keyboard.press('Escape'); await page.waitForTimeout(2000); }
  }
  if (fresh) {
    await input.setInputFiles(SIGNED_LOA_PDF);
    await page.locator('.ui-dialog:not([aria-hidden="true"]) table.files td.start button').first().click();
  }
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  await page.waitForTimeout(2000);
  const open = await page.evaluate(() => [...document.querySelectorAll('.ui-dialog')].find((d) => (d as HTMLElement).offsetWidth && d.getAttribute('aria-hidden') !== 'true' && d.querySelector('input[type=file]'))?.id);
  if (open) await page.locator(`[id="${open}"]`).getByRole('button', { name: 'Close', exact: true }).click().catch(() => {});
  return fresh ? 'uploaded' : 'already attached';
}

/** Supplier: give every unassigned product item a catalogue code (ERR-760436/760445 on Accept otherwise). */
async function assignItemCodes(page: Page, log: (m: string) => void, unspsc = process.env.LOA_UNSPSC || '44121703'): Promise<string[]> {
  const done: string[] = [];
  await loaMenu(page, 'Zone / Item Details');
  const items = await page.locator('button:visible', { hasText: /^\s*Assign\s*$/ }).count();
  for (let n = 0; n < items; n++) {
    await page.locator('button:visible', { hasText: /^\s*Assign\s*$/ }).nth(n).click();
    await pfIdle(page);
    await page.locator('xpath=//td[normalize-space()="Item Code"]/following::input[@type="text"][1]').first().fill(unspsc);
    await page.locator('button:visible', { hasText: /^\s*Search\s*$/ }).first().click();
    await pfIdle(page);
    await page.locator('tbody tr:visible a', { hasText: unspsc }).first().click();
    await pfIdle(page);
    const menus = await page.evaluate(() => [...document.querySelectorAll('select')].filter((s) => (s.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetWidth)
      .map((s) => ({ id: s.id.replace(/_input$/, ''), opt: [...s.options].map((o) => o.text.trim()).find((o) => o && !/select one/i.test(o)) })));
    for (let k = 0; k <= menus.length; k++) {
      await page.locator('button:visible', { hasText: /^\s*Search\s*$/ }).first().click();
      await pfIdle(page);
      if (await page.locator('tbody tr:visible .ui-radiobutton-box').count()) break;
      if (k === menus.length) throw new Error(`No extension for UNSPSC ${unspsc}`);
      if (menus[k].opt) await pfSelect(page, menus[k].id, menus[k].opt!);
    }
    await page.locator('tbody tr:visible .ui-radiobutton-box').first().click();
    await pfIdle(page);
    await page.locator('button:visible', { hasText: 'Assign Code' }).first().click();
    const dlg = page.locator('.ui-dialog:visible', { hasText: /assign this item code|this code assignment/ }).first();
    await dlg.waitFor({ state: 'visible', timeout: 30_000 });
    done.push((await dlg.innerText()).match(/\d{18}.*/)?.[0] || '?');
    await dlg.locator('button:visible', { hasText: 'Yes' }).first().click();
    await pfIdle(page);
    await page.waitForTimeout(1500);
    const msgs = await pageMessages(page);
    if (msgs.some((m) => /ERR-/.test(m))) throw new Error(`Assign Code: ${msgs.join(' | ')}`);
    if (!(await page.locator('.ui-menuitem-text:visible', { hasText: 'Zone / Item Details' }).count())) {
      await page.locator('button:visible', { hasText: '<< Back' }).first().click();
      await pfIdle(page);
    }
    await loaMenu(page, 'Zone / Item Details');
  }
  log(`item codes assigned: ${done.length ? done.join('; ') : 'none needed'}`);
  return done;
}

/** QT-023: Desk Officer verifies the accepted LOA ("Download All And Print" enables Verify) → 62506. */
export async function verifyLoa(ctx: StageCtx & { as: (u: string) => Promise<void> }, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const la = loaOf(qt);
  if (!la) throw new Error(`${qt} has no LOA`);
  let task = openTasks(la)[0];
  for (let i = 0; !task && i < 12; i++) {
    await page.waitForTimeout(10_000);
    task = openTasks(la)[0];
  }
  const user = task?.claimedBy || task?.assignees[0];
  if (!user) throw new Error(`no open task with a user for ${la}`);
  log(`${task!.activity} ${la} -> ${user}`);
  await ctx.as(user);
  await openTask(page, ctx.baseURL, la, log);
  await loaMenu(page, 'Letter Of Acceptance And Attachment');
  page.once('download', (d) => d.cancel().catch(() => {}));
  await clickButton(page, 'Download All And Print');
  await page.waitForTimeout(3000);
  await pfIdle(page);
  await loaMenu(page, 'Verification And Approval');
  await page.evaluate((remark) => {
    for (const t of document.querySelectorAll('textarea')) {
      const ta = t as HTMLTextAreaElement;
      if (ta.offsetWidth && !ta.readOnly && !ta.disabled && !ta.value && !ta.closest('.ui-dialog')) { ta.value = remark; ta.dispatchEvent(new Event('change', { bubbles: true })); }
    }
  }, 'Verified (QA automation)');
  const msgs = await pressAndConfirm(page, 'Verify', log);
  if (!msgs.some((m) => /success|verified|completed/i.test(m))) throw new Error(`Verify LOA not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${la} at ${await waitLa(page, la, 62506)}`] };
}

/** SIT writes the LA status up to ~2 min after the message (62506 at 12:00:17 for a 11:58 Verify, 2026-11-25): wait up to 4 min. */
async function waitLa(page: Page, la: string, statusId: number): Promise<number | undefined> {
  let st = currentStatus('LA', la)?.statusId;
  for (let i = 0; i < 24 && st !== statusId; i++) {
    await page.waitForTimeout(10_000);
    st = currentStatus('LA', la)?.statusId;
  }
  return st;
}
