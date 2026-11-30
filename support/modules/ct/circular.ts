import type { Page } from '@playwright/test';
import { currentStatus } from '../../core/doc-status';
import { pageMessages, pfIdle, pfSelect, pressAndConfirm } from '../qt/pf';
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
export async function createCircular(ctx: StageCtx, wf: 'CQ' | 'PQ', approver = 'Dahlia Omar'): Promise<{ messages: string[]; outputs?: Record<string, string> }> {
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
  const remarkBox = page.locator('textarea[id$="textAreaId"]:visible').first();
  if ((await remarkBox.count()) && !(await remarkBox.inputValue()).trim()) await remarkBox.fill(`Treasury circular ${wf} (QA automation)`);
  await chooseApproverSynced(page, approver, log);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`${wf} submit: ${msgs.join(' | ') || 'no message'}`);
  const no = msgs.join(' ').match(/\bCQ\d{12,15}\b/)?.[0] ?? '';
  if (!no) throw new Error(`${wf} submit: no circular number in the messages (${msgs.join(' | ') || 'no message'})`);
  let st = circularStatus(no, wf);
  for (let i = 0; i < 12 && st !== (wf === 'CQ' ? 58005 : 58105); i++) {
    await page.waitForTimeout(5000);
    st = circularStatus(no, wf);
  }
  return { messages: [...msgs, `${no} ${wf} ${st}`].map(clean), outputs: { TC: no } };
}

/** A reviewer / creator task on a circular (Review / Revise Circular Contract): open, remarks, press `button`. */
export async function circularTask(ctx: StageCtx, no: string, wf: 'CQ' | 'PQ', button: string, from: number): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = circularStatus(no, wf);
  if (before !== from) throw new Error(`${no} ${wf} is at ${before ?? 'none'}, not ${from}: nothing to ${button}`);
  await openTask(page, ctx.baseURL, no, log);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
  const remarkBox = page.locator('textarea[id$="textAreaId"]:visible').first();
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
