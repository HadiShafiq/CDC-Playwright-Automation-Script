import type { Page } from '@playwright/test';
import { currentStatus } from '../../core/doc-status';
import { sitQuery } from '../../core/sit-db';
import { clickButton, pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../qt/pf';
import type { StageCtx } from '../qt/stages';
import { openTask } from '../qt/tasklist';
import { DECISION_PDF, dialogUpload, pickToday } from './amendment';

/*
 * Treasury Circular (PP) for a central contract (CQ) / central panel contract (PQ), document type TC (CT_CIRCULAR,
 * workflow rows on CT_CIRCULAR_VER). Read 2026-11-30 from SIT: created by the contract administrator 000011113333 (Harun
 * Din, our KAT-040 account), "Review Circular Contract" by 000011112222 (Dahlia Omar) → CQ 58005 → 58025; revise →
 * "Revise Circular Contract" by the creator. Menus (My Application → Contract Management): create-central-contract-
 * circular, create-panel-circular, circular-maintenance, cancel-circular-request.
 */

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
const CREATE_URL = { CQ: '/web/epapp/create-central-contract-circular', PQ: '/web/epapp/create-panel-circular' } as const;

/** Current CQ/PQ status of a circular number (TC:CQ / TC:PQ, live version). */
export function circularStatus(no: string, wf: 'CQ' | 'PQ'): number | undefined {
  return currentStatus(`TC:${wf}`, no)?.statusId;
}

async function pickMonthsAhead(page: Page, input: string, months: number) {
  const box = page.locator(input).first();
  await box.locator('xpath=following-sibling::button[contains(@class,"ui-datepicker-trigger")]').click();
  const picker = page.locator('#ui-datepicker-div');
  await picker.waitFor({ state: 'visible' });
  for (let i = 0; i < months; i++) {
    await picker.locator('a.ui-datepicker-next').click();
    await page.waitForTimeout(150);
  }
  await picker.locator('td:not(.ui-datepicker-other-month):not(.ui-datepicker-unselectable):not(.ui-state-disabled) a').first().click();
  await pfIdle(page);
}

/** Visible form fields of the current menu, for the log (labels from the nearest ancestor text). */
async function describe(page: Page): Promise<string> {
  return page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent && !e.closest('.ui-dialog');
    const label = (e: Element) => {
      let n: Element | null = e;
      for (let i = 0; i < 4 && n; i++) {
        n = n.parentElement;
        const t = ((n as HTMLElement | null)?.innerText ?? '').replace(/\s+/g, ' ').trim();
        if (t) return t.slice(0, 60);
      }
      return '';
    };
    const f = [...document.querySelectorAll('input[type=text]:not([id$="_focus"]), textarea, select')].filter(vis).map((e) => `${(e as HTMLElement).id.split(':').pop()}=${((e as HTMLInputElement).value || '').slice(0, 20)}|${label(e)}`);
    const b = [...document.querySelectorAll('button')].filter(vis).map((x) => (x as HTMLElement).innerText.trim()).filter((t) => t && t !== 'ui-button');
    const p = [...document.querySelectorAll('.ui-picklist')].filter((x) => (x as HTMLElement).offsetParent).map((x) => `picklist src[${[...x.querySelectorAll('ul.ui-picklist-source li')].map((l) => (l as HTMLElement).innerText.trim()).join(',')}] tgt[${[...x.querySelectorAll('ul.ui-picklist-target li')].map((l) => (l as HTMLElement).innerText.trim()).join(',')}]`);
    return `fields: ${f.join(' ; ')} || buttons: ${b.join(',')} || ${p.join(' ')}`;
  });
}

/** Move `name` to Selected Approver with a double-click and bring the hidden selects in line (see createSa). */
async function chooseApproverSynced(page: Page, name: string, log: (m: string) => void) {
  const pick = page.locator('.ui-picklist').filter({ visible: true }).first();
  if (!(await pick.count())) return log('no approver picklist on this menu');
  const tgt = pick.locator('ul.ui-picklist-target li');
  const item = pick.locator(`xpath=.//ul[contains(@class,"ui-picklist-source")]/li[normalize-space()="${name}"]`).first();
  if (!(await tgt.filter({ hasText: name }).count())) {
    await item.dblclick();
    await pfIdle(page);
  }
  // CQ 2026-11-30: the double-click moved nothing (ERR-750010) → select the item and press the Add arrow
  if (!(await tgt.filter({ hasText: name }).count()) && (await item.count())) {
    await item.click();
    await pick.locator('.ui-picklist-button-add').first().click();
    await pfIdle(page);
  }
  // the server reads the hidden selects: make the target hold exactly the chosen approver(s)
  const synced = await pick.evaluate((p, nm) => {
    const src = p.querySelector('select[name$="_source"]') as HTMLSelectElement | null;
    const t = p.querySelector('select[name$="_target"]') as HTMLSelectElement | null;
    if (!src || !t) return 'no hidden selects';
    const shown = [...p.querySelectorAll('ul.ui-picklist-target li')].map((l) => (l as HTMLElement).innerText.trim());
    if (!shown.includes(nm)) shown.push(nm);
    for (const o of [...src.options]) if (shown.includes(o.text.trim())) t.appendChild(o);
    for (const o of [...t.options]) if (!shown.includes(o.text.trim())) src.appendChild(o);
    for (const s of [src, t]) for (const o of s.options) o.selected = true;
    return [...t.options].map((o) => `${o.text.trim()}=${o.value}`).join(', ');
  }, name);
  log(`approver: ${synced || '(none)'}; shown: ${(await tgt.allInnerTexts()).join(', ') || '-'}`);
}

/** The Remarks box: CQ screens use id …textAreaId; PQ screens an unnamed textarea under the "Remarks" label (2026-12-02). */
function remarks(page: Page) {
  return page.locator('textarea[id$="textAreaId"]').or(page.locator('xpath=//*[normalize-space(text())="Remarks"]/following::textarea[1]')).filter({ visible: true }).first();
}

async function openMenu(page: Page, label: string) {
  // exact text: "Contract" is also part of "Treasury Circular (PP) Details - Central Contract"
  await page.locator('li.ui-tabmenuitem:visible a', { hasText: new RegExp(`^\\s*${label.replace(/[()]/g, '\\$&')}\\s*$`) }).first().click();
  await pfIdle(page);
}

/**
 * CT-301 (CQ) / CT-311 (PQ), contract administrator: create the Treasury Circular (PP) → details (PP / PKP No., name,
 * file reference, start today, end in 12 months, the circular PDF), one contact person → Contract menu (logged) →
 * Approver Settings and Notice Period (Dahlia Omar) → remarks → Submit → 58005 / 58105. Returns the TC number.
 */
export async function createCircular(ctx: StageCtx, wf: 'CQ' | 'PQ', approver = 'Dahlia Omar', saveOnly = false): Promise<{ messages: string[]; outputs?: Record<string, string> }> {
  const { page, log } = ctx;
  await page.goto(`${ctx.baseURL}${CREATE_URL[wf]}`);
  await page.locator('textarea[id$="circularNoTxt"]').waitFor({ timeout: 60_000 });
  const stamp = new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 16).replace(/[-T:]/g, '');
  await page.locator('textarea[id$="circularNoTxt"]').fill(`QA-PP-${wf}-${stamp}`);
  await page.locator('textarea[id$="circularNameTxt"]').fill(`QA AUTOMATION ${wf === 'CQ' ? 'CENTRAL CONTRACT' : 'CENTRAL PANEL CONTRACT'} ${stamp}`);
  const ref = page.locator('xpath=//*[contains(normalize-space(text()),"File Reference No")]/following::input[@type="text"][1]').first();
  if ((await ref.count()) && !(await ref.inputValue()).trim()) await ref.fill(`QA/PP/${stamp}`);
  await pickToday(page, 'input[id$="popupButtonCal_input"]');
  await pickMonthsAhead(page, 'input[id$="popupButtonCal1_input"]', 12);
  // the paperclip right after the "* Treasury Circular (PP)" LABEL (the same words are in the page title and menus)
  const attach = page.locator('label', { hasText: /^\s*\*?\s*Treasury Circular \(PP\)\s*$/ }).first().locator('xpath=following::button[1]');
  await dialogUpload(page, '', DECISION_PDF, log, attach);
  // contact person: Add → first row (name, address, email, telephone)
  const contactAdd = page.locator('xpath=//*[normalize-space()="CONTACT PERSON DETAILS" or normalize-space()="Contact Person Details"]/following::button[.//span[normalize-space()="Add"]][1]').first();
  await contactAdd.click();
  await pfIdle(page);
  const row = page.locator('xpath=//*[contains(normalize-space(),"Contact Person Name")]/following::tbody[1]/tr[1]').first();
  const vals = ['QA Pegawai Hubungan', 'Aras 1, Kompleks Kementerian Kewangan, Putrajaya', 'qa.automation@example.com', '0388882000'];
  const boxes = row.locator('input[type=text], textarea');
  for (let i = 0; i < Math.min(vals.length, await boxes.count()); i++) {
    if (!(await boxes.nth(i).inputValue()).trim()) {
      await boxes.nth(i).fill(vals[i]);
      await boxes.nth(i).blur();
      await pfIdle(page);
    }
  }
  log(`details filled; messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  await openMenu(page, 'Contract');
  log(`Contract menu: ${await describe(page)} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  // Contract List: "At least one row should be in Contract List section" (ERR-100023). Diagnosis (2026-11-30): open the
  // Add dialog and log what it offers, then stop before anything is saved
  await page.getByRole('button', { name: 'Add', exact: true }).filter({ visible: true }).first().click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  const dlgText = await page.evaluate(() =>
    [...document.querySelectorAll('.ui-dialog')].filter((d) => (d as HTMLElement).offsetWidth && getComputedStyle(d).display !== 'none').map((d) => (d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 1500)).join(' ## '),
  );
  log(`Contract List Add dialog: ${dlgText || '(no dialog)'}`);
  const cdlg = page.locator('.ui-dialog').filter({ visible: true }).filter({ hasText: 'Contract List' }).last();
  const opts = await cdlg.evaluate((d) => [...d.querySelectorAll('select')].map((s) => `${s.id.split(':').pop()}: ${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).join(' / ')}`).join(' ; '));
  log(`Contract List menus: ${opts}`);
  await cdlg.getByRole('button', { name: 'Search', exact: true }).click();
  await pfIdle(page);
  log(`Contract List rows (empty search): ${(await cdlg.locator('tr[data-ri]').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ')).slice(0, 8).join(' | ') || 'none'}; messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  // our own contracts only (never another team's document): search each by Contract No.
  const by = await cdlg.evaluate((d) => (d.querySelector('select[id$="contractSearchId_input"]') as HTMLSelectElement | null)?.id.replace(/_input$/, '') ?? '');
  // our central contract (QT260000000004618 → LA260000000004263 → CT260000000002332, 2026-11-30)
  for (const own of [process.env.QA_CENTRAL_CT ?? 'CT260000000002332']) {
    if (by) await pfSelect(page, by, 'Contract No.');
    const box = cdlg.locator('input[type=text]:visible:not([id$="_focus"])').last();
    await box.fill(own);
    await cdlg.getByRole('button', { name: 'Search', exact: true }).click();
    await pfIdle(page);
    log(`Contract List search ${own}: ${(await cdlg.locator('tr[data-ri]').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ')).join(' | ') || 'none'}`);
  }
  if (process.env.QA_CIRCULAR_PROBE === '1') throw new Error('Contract List mapping (diagnosis stop: nothing saved)');
  // the searched row (our central contract) → tick it → OK; the Contract List then shows it (SIT 2026-11-30)
  const own = process.env.QA_CENTRAL_CT ?? 'CT260000000002332';
  const pick = cdlg.locator('tr[data-ri]').filter({ hasText: own }).first();
  if (!(await pick.count())) throw new Error(`Contract List: ${own} is not offered`);
  const box = pick.locator('.ui-chkbox-box, .ui-radiobutton-box').first();
  if (await box.count()) await box.click();
  else await pick.locator('td').first().click();
  await pfIdle(page);
  await cdlg.getByRole('button', { name: 'OK', exact: true }).click();
  await pfIdle(page);
  const listed = await page.locator('tr[data-ri]').filter({ visible: true }).filter({ hasText: own }).count();
  log(`Contract List: ${own} ${listed ? 'added' : 'NOT listed'}; messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  if (!listed) throw new Error(`Contract List: ${own} was not added`);
  await openMenu(page, 'Approver Settings and Notice Period');
  log(`Approver menu: ${await describe(page)}`);
  // remarks first (a blur can re-render), approver last
  const remarkBox = remarks(page);
  if ((await remarkBox.count()) && !(await remarkBox.inputValue()).trim()) await remarkBox.fill(`Treasury circular ${wf} (QA automation)`);
  await chooseApproverSynced(page, approver, log);
  // saveOnly (CT-319): Save keeps the creation as a draft (58000 Pending Creation Submission)
  const msgs = saveOnly ? (await clickButton(page, 'Save'), await pageMessages(page)) : await pressAndConfirm(page, 'Submit', log);
  log(`${wf} ${saveOnly ? 'save' : 'submit'}: ${msgs.join(' | ') || 'no message'}`);
  const no = msgs.join(' ').match(/\b(CQ|PQ)\d{12,15}\b/)?.[0] ?? '';
  if (!no) throw new Error(`${wf} ${saveOnly ? 'save' : 'submit'}: no circular number in the messages (${msgs.join(' | ') || 'no message'})`);
  const target = saveOnly ? (wf === 'CQ' ? 58000 : 58100) : wf === 'CQ' ? 58005 : 58105;
  let st = circularStatus(no, wf);
  for (let i = 0; i < 12 && st !== target; i++) {
    await page.waitForTimeout(5000);
    st = circularStatus(no, wf);
  }
  return { messages: [...msgs, `${no} ${wf} ${st}`].map(clean), outputs: { TC: no } };
}

/** Visible dialogs' text (for mapping a new screen). */
async function dialogs(page: Page): Promise<string> {
  return page.evaluate(() =>
    [...document.querySelectorAll('.ui-dialog')].filter((d) => (d as HTMLElement).offsetWidth && getComputedStyle(d).display !== 'none').map((d) => (d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 1500)).join(' ## '),
  );
}

/**
 * CT-321 (PQ), contract administrator: Treasury Circular (PP) - Central Panel Contract Creation. SIT 2026-12-02: no
 * Contract menu (0 of 1227 PQ circulars link a contract); menus Details (same fields as CQ + mandatory Procurement
 * Method DN/DP/QT) | Item (CT_PANEL_ITEM: category, type, name, UOM, coverage → suppliers CT_PANEL_SUPPLIER by MOF no.)
 * | Category Code | Approver Settings and Notice Period. Reference CQ260000000000647: one item, one supplier.
 * QA_CIRCULAR_PROBE=1: fill the details, log the Item / Category Code menus and their Add dialogs, stop before Save.
 */
export async function createPanelCircular(ctx: StageCtx, approver = 'Dahlia Omar', saveOnly = false): Promise<{ messages: string[]; outputs?: Record<string, string> }> {
  const { page, log } = ctx;
  await page.goto(`${ctx.baseURL}${CREATE_URL.PQ}`);
  await page.locator('textarea[id$="circularNoTxt"]').waitFor({ timeout: 60_000 });
  const stamp = new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 16).replace(/[-T:]/g, '');
  await page.locator('textarea[id$="circularNoTxt"]').fill(`QA-PP-PQ-${stamp}`);
  await page.locator('textarea[id$="circularNameTxt"]').fill(`QA AUTOMATION CENTRAL PANEL CONTRACT ${stamp}`);
  const ref = page.locator('xpath=//*[contains(normalize-space(text()),"File Reference No")]/following::textarea[1]').first();
  if ((await ref.count()) && !(await ref.inputValue()).trim()) await ref.fill(`QA/PP/${stamp}`);
  // Procurement Method (mandatory): Quotation / Tender
  await page.locator('xpath=//*[normalize-space(text())="Quotation / Tender"]/preceding::div[contains(@class,"ui-chkbox-box")][1]').first().click();
  await pfIdle(page);
  await pickToday(page, 'input[id$="popupButtonCal_input"]');
  await pickMonthsAhead(page, 'input[id$="popupButtonCal1_input"]', 12);
  const attach = page.locator('label', { hasText: /^\s*\*?\s*Treasury Circular \(PP\)\s*$/ }).first().locator('xpath=following::button[1]');
  await dialogUpload(page, '', DECISION_PDF, log, attach);
  const contactAdd = page.locator('xpath=//*[normalize-space()="CONTACT PERSON DETAILS" or normalize-space()="Contact Person Details"]/following::button[.//span[normalize-space()="Add"]][1]').first();
  await contactAdd.click();
  await pfIdle(page);
  const row = page.locator('xpath=//*[contains(normalize-space(),"Contact Person Name")]/following::tbody[1]/tr[1]').first();
  const vals = ['QA Pegawai Hubungan', 'Aras 1, Kompleks Kementerian Kewangan, Putrajaya', 'qa.automation@example.com', '0388882000'];
  const boxes = row.locator('input[type=text], textarea');
  for (let i = 0; i < Math.min(vals.length, await boxes.count()); i++) {
    if (!(await boxes.nth(i).inputValue()).trim()) {
      await boxes.nth(i).fill(vals[i]);
      await boxes.nth(i).blur();
      await pfIdle(page);
    }
  }
  log(`details filled; messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  // Item (probed 2026-12-02): Add → inline row: Coverage (311 All / 312 Zone), Item Category (263 Specific / 264
  // General), Item Group (lookup dialog "Listing - Item Group"), Item Type (198 Product / 199 Service), Item Name, UOM
  // (lookup "Listing - UOM"), Minimum Order Qty, Procurement Amount Limit/year, Status. Reference PQ: All/General/Service.
  await openMenu(page, 'Item');
  await page.getByRole('button', { name: 'Add', exact: true }).filter({ visible: true }).first().click();
  await pfIdle(page);
  const r = page.locator('tr[data-ri]').filter({ visible: true }).first();
  const selId = async (suffix: RegExp) => (await r.evaluate((tr, src) => [...tr.querySelectorAll('select')].find((s) => new RegExp(src).test(s.id) || [...(s as HTMLSelectElement).options].some((o) => new RegExp(src).test(o.text)))?.id.replace(/_input$/, '') ?? '', suffix.source));
  await pfSelect(page, await selId(/^All$/), 'All');
  await pfSelect(page, await selId(/^General$/), 'General');
  await pfSelect(page, await selId(/^Service$/), 'Service');
  const lov = async (link: string, what: string) => {
    await r.locator(`a[id$="${link}"]`).first().click();
    await pfIdle(page);
    const dlg = page.locator('.ui-dialog').filter({ visible: true }).filter({ hasText: `Listing - ${what}` }).last();
    await dlg.waitFor({ timeout: 30_000 });
    const first = dlg.locator('tr[data-ri]').first();
    const txt = clean(await first.innerText());
    await first.click();
    await pfIdle(page);
    await dlg.getByRole('button', { name: 'Select', exact: true }).click();
    await pfIdle(page);
    log(`${what}: ${txt}`);
  };
  await lov('itemGroupLovIdlovLink', 'Item Group');
  // columns: 0 tick | 1 coverage | 2 category | 3 group | 4 type | 5 name | 6 UOM | 7 min qty | 8 amount | 9 status
  const nameBox = r.locator('td').nth(5).locator('textarea, input[type=text]').first();
  await nameBox.fill(`QA PANEL ITEM ${stamp}`);
  await nameBox.blur();
  await pfIdle(page);
  await lov('uomLovIdlovLink', 'UOM');
  const amt = r.locator('td').nth(8).locator('input[type=text]').first();
  await amt.fill('100000.00');
  await amt.blur();
  await pfIdle(page);
  log(`Item row: ${clean(await r.innerText())} || ${await describe(page)} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  // click the item line → the supplier details of that item
  await r.locator('td').nth(1).click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  log(`after clicking the item line: ${await describe(page)} || dialogs: ${(await dialogs(page)) || '-'} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  await page.screenshot({ path: `${process.env.TEMP ?? '.'}/qa-probe/PQ-Item-filled.png`, fullPage: true }).catch(() => {});
  // Item > Supplier: Add (the second Add on the menu, under the supplier table)
  const supAdd = page.locator('xpath=//*[normalize-space()="Business / Company Name"]/following::button[.//span[normalize-space()="Add"]][1]').first();
  await supAdd.click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  log(`supplier Add: ${await describe(page)} || dialogs: ${(await dialogs(page)) || '-'} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  const sdlg = page.locator('.ui-dialog').filter({ visible: true }).last();
  if (await sdlg.count()) log(`supplier dialog selects: ${await sdlg.evaluate((d) => [...d.querySelectorAll('select')].map((s) => `${s.id.split(':').pop()}: ${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).join(' / ')}`).join(' ;; '))}`);
  await page.screenshot({ path: `${process.env.TEMP ?? '.'}/qa-probe/PQ-Supplier.png`, fullPage: true }).catch(() => {});
  // "Listing - Supplier" (34 807 pages): search by MOF No. → our own supplier (sm-mof-new, 2026-11-18) → Select
  const mof = process.env.QA_PANEL_MOF ?? '357-0002294531';
  const sBy = await sdlg.evaluate((d) => (d.querySelector('select') as HTMLSelectElement | null)?.id.replace(/_input$/, '') ?? '');
  if (sBy) await pfSelect(page, sBy, 'MOF No.');
  await sdlg.locator('input[type=text]:visible:not([id$="_focus"])').last().fill(mof);
  await sdlg.getByRole('button', { name: 'Search', exact: true }).click();
  await pfIdle(page);
  const sRow = sdlg.locator('tr[data-ri]').filter({ hasText: mof }).first();
  if (!(await sRow.count())) throw new Error(`PQ supplier: MOF ${mof} not in the Supplier listing (${clean(await sdlg.innerText()).slice(0, 300)})`);
  log(`supplier: ${clean(await sRow.innerText())}`);
  await sRow.click();
  await pfIdle(page);
  await sdlg.getByRole('button', { name: 'Select', exact: true }).click();
  await pfIdle(page);
  await page.waitForTimeout(1000);
  log(`supplier table: ${clean(await page.locator('xpath=//*[normalize-space()="Business / Company Name"]/ancestor::table[1]').first().innerText()).slice(0, 400)} || ${await describe(page)} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  // a supplier row may need its bank account chosen
  const bank = page.locator('xpath=//*[normalize-space()="Business / Company Name"]/ancestor::table[1]//select').first();
  if (await bank.count()) {
    const opts = await bank.evaluate((s) => [...(s as HTMLSelectElement).options].map((o) => o.text.trim()));
    log(`supplier bank options: ${opts.join(' / ')}`);
    const pickB = opts.find((o) => o && !/select one/i.test(o));
    if (pickB) await pfSelect(page, (await bank.getAttribute('id'))!.replace(/_input$/, ''), pickB);
  }
  await page.screenshot({ path: `${process.env.TEMP ?? '.'}/qa-probe/PQ-Supplier.png`, fullPage: true }).catch(() => {});
  // Category Code: Add → "Category Code Search" (Category / Sub Category / Division) → OK
  await openMenu(page, 'Category Code');
  await page.getByRole('button', { name: 'Add', exact: true }).filter({ visible: true }).first().click();
  await pfIdle(page);
  const cdlg = page.locator('.ui-dialog').filter({ visible: true }).filter({ hasText: 'Category Code Search' }).last();
  await cdlg.waitFor({ timeout: 30_000 });
  const cSel = async (n: number) => (await cdlg.locator('select').nth(n).getAttribute('id'))?.replace(/_input$/, '') ?? '';
  const firstOpt = async (n: number) => cdlg.locator('select').nth(n).evaluate((s) => [...(s as HTMLSelectElement).options].map((o) => o.text.trim()).find((t) => t && !/select one/i.test(t)) ?? '');
  await pfSelect(page, await cSel(0), (await cdlg.locator('select').nth(0).evaluate((s) => [...(s as HTMLSelectElement).options].map((o) => o.text.trim()).find((t) => /^22 - PERKHIDMATAN$/.test(t)) ?? '')) || (await firstOpt(0)));
  await pfIdle(page);
  for (const n of [1, 2]) {
    const o = await firstOpt(n);
    if (o) {
      await pfSelect(page, await cSel(n), o);
      await pfIdle(page);
    }
  }
  log(`Category Code dialog: ${clean(await cdlg.innerText()).slice(0, 600)}`);
  await cdlg.getByRole('button', { name: 'OK', exact: true }).click();
  await pfIdle(page);
  log(`Category Code menu: ${clean(await page.locator('tr[data-ri]').filter({ visible: true }).allInnerTexts().then((t) => t.join(' | '))) || 'no rows'} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  await openMenu(page, 'Approver Settings and Notice Period');
  const remarkBox = remarks(page);
  if ((await remarkBox.count()) && !(await remarkBox.inputValue()).trim()) await remarkBox.fill('Treasury circular PQ (QA automation)');
  await chooseApproverSynced(page, approver, log);
  log(`Approver menu: ${await describe(page)}`);
  if (process.env.QA_CIRCULAR_PROBE === '1') throw new Error('PQ creation filled (diagnosis stop before Save/Submit: nothing saved)');
  const msgs = saveOnly ? (await clickButton(page, 'Save'), await pageMessages(page)) : await pressAndConfirm(page, 'Submit', log);
  log(`PQ ${saveOnly ? 'save' : 'submit'}: ${msgs.join(' | ') || 'no message'}`);
  const no = msgs.join(' ').match(/\b(CQ|PQ)\d{12,15}\b/)?.[0] ?? '';
  if (!no) throw new Error(`PQ ${saveOnly ? 'save' : 'submit'}: no circular number in the messages (${msgs.join(' | ') || 'no message'})`);
  const target = saveOnly ? 58100 : 58105;
  let st = circularStatus(no, 'PQ');
  for (let i = 0; i < 12 && st !== target; i++) {
    await page.waitForTimeout(5000);
    st = circularStatus(no, 'PQ');
  }
  return { messages: [...msgs, `${no} PQ ${st}`].map(clean), outputs: { TC: no } };
}

/** A reviewer / creator task on a circular (Review / Revise Circular Contract): open, remarks, press `button`. */
export async function circularTask(ctx: StageCtx, no: string, wf: 'CQ' | 'PQ', button: string, from: number, taskDoc?: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = circularStatus(no, wf);
  if (before !== from) throw new Error(`${no} ${wf} is at ${before ?? 'none'}, not ${from}: nothing to ${button}`);
  await openTask(page, ctx.baseURL, taskDoc ?? no, log);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
  // the creator's resubmission (Revise Circular Contract → Submit): the approver menu may need the approver again
  if (button === 'Submit') {
    const apMenu = page.locator('li.ui-tabmenuitem:visible a', { hasText: /Approver Settings/ }).first();
    if (await apMenu.count()) await openMenu(page, (await apMenu.innerText()).trim());
    if (!(await page.locator('.ui-picklist:visible ul.ui-picklist-target li').count())) await chooseApproverSynced(page, 'Dahlia Omar', log);
    log(`resubmit screen: ${await describe(page)}`);
  }
  const remarkBox = remarks(page);
  if ((await remarkBox.count()) && !(await remarkBox.inputValue()).trim()) await remarkBox.fill(`${button} (QA automation)`);
  const msgs = await pressAndConfirm(page, button, log);
  log(`${wf} ${button}: ${msgs.join(' | ') || 'no message'}`);
  let st = circularStatus(no, wf);
  for (let i = 0; i < 24 && st === from; i++) {
    await page.waitForTimeout(5000);
    st = circularStatus(no, wf);
  }
  if (st === from) throw new Error(`${wf} ${button}: still ${from} (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${no} ${wf} ${st}`].map(clean) };
}

/**
 * Treasury Circular (PP) Maintenance (/web/epapp/circular-maintenance, contract administrator): type, circular number →
 * Search → the row's action. Exploration first (QA_CIRCULAR_PROBE=1): logs the result row and the screen the action
 * opens, then stops before anything is saved.
 */
export async function circularMaintenance(ctx: StageCtx, no: string, wf: 'CQ' | 'PQ', action: string, saveOnly = false): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await page.goto(`${ctx.baseURL}/web/epapp/circular-maintenance`);
  await pfIdle(page);
  const typeSel = await page.evaluate(() => [...document.querySelectorAll('select')].find((s) => [...(s as HTMLSelectElement).options].some((o) => o.text.includes('Treasury Circular (PP) - Central Contract')))?.id.replace(/_input$/, '') ?? '');
  if (typeSel) await pfSelect(page, typeSel, wf === 'CQ' ? 'Treasury Circular (PP) - Central Contract' : 'Treasury Circular (PP) - Central Panel Contract');
  await pfIdle(page);
  const noBox = page.locator('xpath=//*[contains(normalize-space(text()),"System Generated Treasury Circular (PP) No.")]/following::input[@type="text"][1]').first();
  await noBox.fill(no);
  await page.getByRole('button', { name: 'Search', exact: true }).first().click();
  await pfIdle(page);
  const row = page.locator('tr[data-ri]').filter({ hasText: no }).first();
  await row.waitFor({ timeout: 30_000 });
  log(`maintenance row: ${clean(await row.innerText())}`);
  const acts = await row.evaluate((r) => [...r.querySelectorAll('a, button, select')].map((e) => (e.tagName === 'SELECT' ? `select{${[...(e as HTMLSelectElement).options].map((o) => o.text.trim()).join('/')}}` : ((e as HTMLElement).innerText.trim() || e.getAttribute('title') || (e as HTMLElement).id.split(':').pop() || '?'))).join(' | '));
  log(`row actions: ${acts}`);
  // the action: the row's Option menu (as Contract Maintenance)
  await row.getByRole('button', { name: 'Option' }).click();
  await pfIdle(page);
  const offered = (await page.locator('.ui-menu:visible a, .ui-menuitem:visible a').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  log(`Option menu: ${offered.join(' | ') || '(nothing)'}`);
  const item = page.locator(`xpath=//a[.//span[normalize-space()="${action}"]]`).filter({ visible: true }).first();
  if (!(await item.count())) throw new Error(`${no}: Option "${action}" is not offered; the menu has: ${offered.join(' | ') || '(nothing)'}`);
  await item.click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  log(`after "${action}": ${page.url().replace(ctx.baseURL, '')} · ${await describe(page)} · dialogs: ${await page.evaluate(() => [...document.querySelectorAll('.ui-dialog')].filter((d) => (d as HTMLElement).offsetWidth && getComputedStyle(d).display !== 'none').map((d) => (d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 400)).join(' ## '))}`);
  const menus = await page.locator('li.ui-tabmenuitem:visible').allInnerTexts();
  log(`menus: ${menus.map((m) => m.trim()).join(' | ') || '-'}`);
  if (process.env.QA_CIRCULAR_PROBE === '1') {
    if (menus.some((m) => m.trim() === 'Contract')) {
      await openMenu(page, 'Contract');
      log(`Contract menu: ${await describe(page)} · rows: ${(await page.locator('tr[data-ri]').filter({ visible: true }).allInnerTexts()).map(clean).join(' | ') || 'none'}`);
    }
    await page.waitForTimeout(3000);
    log(`after 3 s: ${await describe(page)}`);
    await page.screenshot({ path: `${process.env.TEMP ?? '.'}/qa-probe/${wf}-maint-${action}.png`, fullPage: true }).catch(() => {});
    throw new Error(`Circular maintenance ${action} mapping (diagnosis stop: nothing saved)`);
  }
  if (action !== 'Update') throw new Error(`circularMaintenance: ${action} is not built yet`);
  // Update (SIT 2026-11-30): the creation form, filled → change the name, approver, remarks → Submit → 58040
  const from = circularStatus(no, wf);
  // CQ: circularNameUpTxt; PQ (panel form, loads ~2 s later): circularNameTxt1 (SIT 2026-12-02)
  // the visible one: 2026-12-02 CT-411 waited 60 s on .first() twice (passed on the retry) → pick the visible field
  const name = page.locator('[id$="circularNameUpTxt"], [id$="circularNameTxt1"]').filter({ visible: true }).first();
  await name.waitFor({ timeout: 60_000 });
  await page.waitForFunction((sel) => !!(document.querySelector(sel) as HTMLTextAreaElement | null)?.value, wf === 'CQ' ? '[id$="circularNameUpTxt"]' : '[id$="circularNameTxt1"]', { timeout: 30_000 }).catch(() => {});
  const cur = (await name.inputValue()).replace(/ (update QA)$/, '');
  await name.fill(`${cur} (update QA)`.slice(0, 200));
  await openMenu(page, 'Approver Settings and Notice Period');
  const remarkBox = remarks(page);
  if ((await remarkBox.count()) && !(await remarkBox.inputValue()).trim()) await remarkBox.fill(`Treasury circular ${wf} update (QA automation)`);
  await chooseApproverSynced(page, 'Dahlia Omar', log);
  // saveOnly: Save keeps the update as a draft (58035 Pending Update Submission)
  const msgs = saveOnly ? (await clickButton(page, 'Save'), await pageMessages(page)) : await pressAndConfirm(page, 'Submit', log);
  log(`${wf} update ${saveOnly ? 'save' : 'submit'}: ${msgs.join(' | ') || 'no message'}`);
  const want = saveOnly ? (wf === 'CQ' ? 58035 : 58135) : wf === 'CQ' ? 58040 : 58140;
  let st = circularStatus(no, wf);
  for (let i = 0; i < 24 && st !== want; i++) {
    await page.waitForTimeout(5000);
    st = circularStatus(no, wf);
  }
  if (st !== want) throw new Error(`${wf} update: ${no} is at ${st} (was ${from}), not ${want} (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${no} ${wf} ${st}`].map(clean) };
}

/**
 * Cancel Treasury Circular (PP) Request (/web/epapp/cancel-circular-request, contract administrator): type → Add (the
 * circular) → remarks → approver → Submit → 58070 (CQ) / 58170 (PQ). Probed 2026-11-30; QA_CIRCULAR_PROBE=1 logs the Add
 * dialog and stops before anything is saved.
 */
export async function cancelCircular(ctx: StageCtx, no: string, wf: 'CQ' | 'PQ', approver = 'Dahlia Omar'): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const from = circularStatus(no, wf);
  await page.goto(`${ctx.baseURL}/web/epapp/cancel-circular-request`);
  await pfIdle(page);
  const typeSel = await page.evaluate(() => [...document.querySelectorAll('select')].find((s) => [...(s as HTMLSelectElement).options].some((o) => o.text.includes('Treasury Circular (PP) - Central Contract')))?.id.replace(/_input$/, '') ?? '');
  if (typeSel) await pfSelect(page, typeSel, wf === 'CQ' ? 'Treasury Circular (PP) - Central Contract' : 'Treasury Circular (PP) - Central Panel Contract');
  await pfIdle(page);
  await page.getByRole('button', { name: 'Add', exact: true }).filter({ visible: true }).first().click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  const dlg = page.locator('.ui-dialog').filter({ visible: true }).filter({ has: page.locator('table') }).last();
  log(`Add dialog: ${clean((await dlg.innerText().catch(() => '')) || '(no dialog)').slice(0, 800)}`);
  const menusInDlg = await dlg.evaluate((d) => [...d.querySelectorAll('select')].map((s) => `${s.id.split(':').pop()}: ${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).join(' / ')}`).join(' ; ')).catch(() => '-');
  log(`Add dialog menus: ${menusInDlg}`);
  // "Cancelled Circulars" dialog (SIT 2026-11-30): rows show only the PP / PKP No. and name, 21 pages, no search → page
  // through for our circular's PP / PKP No. (CT_CIRCULAR_VER.CIRCULAR_NO of the newest version)
  const pp = sitQuery(`select v.circular_no from ngep_sit.ct_circular_ver v join ngep_sit.ct_circular c on c.circular_id = v.circular_id where c.circular_no = '${no.replace(/'/g, '')}' order by v.circular_ver_id desc`)[0]?.[0]?.trim() ?? '';
  if (!pp) throw new Error(`Cancel request: no PP / PKP No. for ${no} in CT_CIRCULAR_VER`);
  let row = dlg.locator('tr[data-ri]').filter({ hasText: pp }).first();
  for (let i = 0; i < 40 && !(await row.count()); i++) {
    const next = dlg.locator('.ui-paginator-next:not(.ui-state-disabled)').first();
    if (!(await next.count())) break;
    await next.click();
    await pfIdle(page);
    row = dlg.locator('tr[data-ri]').filter({ hasText: pp }).first();
  }
  log(`Add dialog: ${pp} ${(await row.count()) ? `found: ${clean(await row.innerText())}` : 'not offered'}`);
  if (process.env.QA_CIRCULAR_PROBE === '1') throw new Error('Cancel circular mapping (diagnosis stop: nothing saved)');
  if (!(await row.count())) throw new Error(`Cancel request: ${no} (${pp}) is not offered`);
  const tick = row.locator('.ui-chkbox-box, .ui-radiobutton-box').first();
  if (await tick.count()) await tick.click();
  else await row.locator('td').first().click();
  await pfIdle(page);
  await dlg.getByRole('button', { name: 'Select', exact: true }).click();
  await pfIdle(page);
  if (!(await page.locator('tr[data-ri]').filter({ visible: true }).filter({ hasText: pp }).count())) throw new Error(`Cancel request: ${no} (${pp}) was not added`);
  const remarkBox = remarks(page);
  if ((await remarkBox.count()) && !(await remarkBox.inputValue()).trim()) await remarkBox.fill(`Cancel treasury circular ${wf} (QA automation)`);
  await chooseApproverSynced(page, approver, log);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`${wf} cancel request: ${msgs.join(' | ') || 'no message'}`);
  const want = wf === 'CQ' ? 58070 : 58170;
  let st = circularStatus(no, wf);
  for (let i = 0; i < 24 && st !== want; i++) {
    await page.waitForTimeout(5000);
    st = circularStatus(no, wf);
  }
  if (st !== want) throw new Error(`${wf} cancel request: ${no} is at ${st} (was ${from}), not ${want} (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${no} ${wf} ${st}`].map(clean) };
}

/**
 * The cancellation request number (CX…) of a circular: its BPM tasks ("Review CQ Circular Cancellation Request") carry the
 * CX number, not the CQ number (SIT 2026-11-30: CQ260000000000687 → CX260000000000261). Newest request first.
 */
export function cancelRequestNo(no: string): string {
  const cx = sitQuery(
    `select r.cancel_circular_req_no from ngep_sit.ct_cancel_circular cc join ngep_sit.ct_cancel_circular_req r on r.cancel_circular_req_id = cc.cancel_circular_req_id join ngep_sit.ct_circular_ver v on v.circular_ver_id in (cc.circular_ver_id, cc.parent_circular_ver_id) join ngep_sit.ct_circular c on c.circular_id = v.circular_id where c.circular_no = '${no.replace(/'/g, '')}' order by r.created_date desc`,
  )[0]?.[0]?.trim();
  if (!cx) throw new Error(`no cancellation request (CX) for ${no}`);
  return cx;
}
