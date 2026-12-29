import type { Page } from '@playwright/test';
import { currentStatus } from '../../core/doc-status';
import { DECISION_PDF, dialogUpload, pickToday } from '../ct/amendment';
import { fillBriefing, winnerOf } from './ecphase';
import { clickButton, pageMessages, pfIdle, pfSelect, pressAndConfirm } from './pf';
import type { StageCtx } from './stages';
import { openTask } from './tasklist';

/*
 * MOF Finalization of a CENTRAL-contract QT (QT 60048 / SF 62228 "Pending Jawatankuasa Perolehan Kerajaan di Peringkat
 * Perbendaharaan Malaysia Decision"), done on the reference QT260000000004535 by 730205016543 (2026-11-25) before
 * Prepare LOI / LOA. Screen "Meeting Decision" (supplier-finalization portlet), menus Meeting Record, Evaluation Report,
 * Briefing Paper Preparation, Meeting Decision, Endorsement Report, Meeting Details, Ministry of Finance (probed
 * 2026-11-30 on QT260000000004618). Being explored: QA_MOF_EXPLORE=1 (default) logs every menu and stops before saving.
 */

/** Fields, menus, radios and buttons of the current menu (labels from the nearest ancestor text). */
async function describe(page: Page): Promise<string> {
  return page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent && !e.closest('.ui-dialog');
    const lab = (e: Element) => {
      let n: Element | null = e;
      for (let i = 0; i < 4 && n; i++) {
        n = n.parentElement;
        const t = ((n as HTMLElement | null)?.innerText ?? '').replace(/\s+/g, ' ').trim();
        if (t) return t.slice(0, 70);
      }
      return '';
    };
    const f = [...document.querySelectorAll('input[type=text]:not([id$="_focus"]), textarea')].filter(vis).map((e) => `${(e as HTMLElement).id.split(':').pop()}${(e as HTMLInputElement).readOnly || (e as HTMLInputElement).disabled ? '(ro)' : ''}="${((e as HTMLInputElement).value || '').slice(0, 20)}"|${lab(e)}`);
    const s = [...document.querySelectorAll('select')].filter((x) => (x.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent && !x.closest('.ui-dialog')).map((x) => `${x.id.split(':').pop()}${(x as HTMLSelectElement).disabled ? '(disabled)' : ''}[${(x as HTMLSelectElement).selectedOptions[0]?.text.trim()}] {${[...(x as HTMLSelectElement).options].map((o) => o.text.trim()).slice(0, 12).join(' / ')}}`);
    const c = [...document.querySelectorAll('.ui-chkbox, .ui-radiobutton')].filter(vis).map((x) => `${(x.querySelector('input') as HTMLInputElement | null)?.checked ? '[x]' : '[ ]'}${(x.querySelector('input') as HTMLInputElement | null)?.disabled ? '(d)' : ''} ${lab(x).slice(0, 50)}`);
    const b = [...document.querySelectorAll('button')].filter(vis).map((x) => `${(x as HTMLElement).innerText.trim()}${(x as HTMLButtonElement).disabled || x.classList.contains('ui-state-disabled') ? '(d)' : ''}`).filter((t) => t && !/^ui-button/.test(t));
    const req = [...document.querySelectorAll('label.required, .ui-outputlabel.required')].filter(vis).map((x) => (x as HTMLElement).innerText.trim().replace(/\s+/g, ' ')).slice(0, 25);
    return `REQUIRED: ${req.join(' ; ')} || FIELDS: ${f.join(' ; ')} || MENUS: ${s.join(' ; ')} || BOXES: ${c.slice(0, 20).join(' ; ')} || BUTTONS: ${b.join(',')}`;
  });
}

async function menu(page: Page, label: string) {
  await page.locator('li.ui-tabmenuitem:visible a', { hasText: new RegExp(`^\\s*${label}\\s*$`) }).first().click();
  await pfIdle(page);
}

/** QT-016M (exploration): open the MOF Finalization task, choose the approval authority, log every menu. */
export async function mofFinalization(ctx: StageCtx, qt: string, authority = 'Jawatankuasa Perolehan Kerajaan di Kementerian Kewangan Malaysia', committee = /JPBPK/): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = currentStatus('QT:SF', qt)?.statusId;
  log(`SF before: ${before}`);
  await openTask(page, ctx.baseURL, qt, log);
  await page.locator('li.ui-tabmenuitem:visible').first().waitFor({ timeout: 60_000 });
  await menu(page, 'Ministry of Finance');
  const auth = await page.evaluate(() => (document.querySelector('select[id$="approvalAuth_input"]') as HTMLSelectElement | null)?.id.replace(/_input$/, '') ?? '');
  if (auth) {
    await pfSelect(page, auth, authority);
    await pfIdle(page);
  }
  log(`Ministry of Finance (after authority): ${await describe(page)} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
  const comm = await page.evaluate((re) => {
    const s = document.querySelector('select[id$="approvalAuthComm_input"]') as HTMLSelectElement | null;
    const o = s && ([...s.options].find((x) => new RegExp(re).test(x.text)) ?? [...s.options].find((x) => x.value && !/Select One/i.test(x.text)));
    return s && o ? { id: s.id.replace(/_input$/, ''), name: o.text.trim() } : null;
  }, committee.source);
  if (comm) {
    await pfSelect(page, comm.id, comm.name);
    await pfIdle(page);
    log(`committee: ${comm.name}`);
  }
  if (process.env.QA_MOF_EXPLORE === '1') {
    for (const m of ['Meeting Record', 'Meeting Details', 'Meeting Decision', 'Briefing Paper Preparation', 'Endorsement Report', 'Evaluation Report']) {
      await menu(page, m).catch((e) => log(`menu ${m}: ${String(e).slice(0, 80)}`));
      log(`${m}: ${await describe(page)} || messages: ${(await pageMessages(page)).join(' | ') || '-'}`);
    }
    throw new Error('MOF Finalization exploration stop (nothing saved)');
  }
  // Meeting Record: one meeting row (date today, status Done, remark) — "*Meeting Date *Status Remark" (explored 2026-11-30)
  await menu(page, 'Meeting Record');
  if (!(await page.locator('tbody tr[data-ri] input.hasDatepicker, tbody tr[data-ri] input[id*="cal"]').filter({ visible: true }).count())) {
    await page.getByRole('button', { name: 'Add', exact: true }).filter({ visible: true }).first().click();
    await pfIdle(page);
  }
  const row = await page.evaluate(() => {
    const date = [...document.querySelectorAll('tbody tr[data-ri] input[type=text]')].find((e) => (e as HTMLElement).offsetParent && (e.nextElementSibling as HTMLElement | null)?.classList.contains('ui-datepicker-trigger') && !(e as HTMLInputElement).value);
    const status = [...document.querySelectorAll('tbody tr[data-ri] select')].find((s) => (s.closest('.ui-selectonemenu') as HTMLElement | null)?.offsetParent && [...(s as HTMLSelectElement).options].some((o) => o.text.trim() === 'Done'));
    const remark = [...document.querySelectorAll('tbody tr[data-ri] input[type=text], tbody tr[data-ri] textarea')].find((e) => (e as HTMLElement).offsetParent && !(e.nextElementSibling as HTMLElement | null)?.classList.contains('ui-datepicker-trigger') && !(e as HTMLElement).id.endsWith('_focus') && !(e as HTMLInputElement).readOnly);
    return { date: date?.id ?? '', status: status ? status.id.replace(/_input$/, '') : '', remark: remark?.id ?? '' };
  });
  if (row.date) await pickToday(page, `[id="${row.date}"]`);
  if (row.status) {
    await pfSelect(page, row.status, 'Done');
    await pfIdle(page);
  }
  if (row.remark) await page.locator(`[id="${row.remark}"]`).fill('Mesyuarat Jawatankuasa Perolehan Kerajaan (QA automation)');
  // "Meeting Date Hour / Minute is mandatory": the hour and minute menus beside the date (as the LOI negotiation date)
  // they are plain <select>s (first option "Hour" / "Minute"), not PrimeFaces menus (screenshot 2026-11-30)
  const hm = await page.evaluate(() =>
    [...document.querySelectorAll('tbody tr[data-ri] select')]
      .filter((s) => (s as HTMLElement).offsetParent)
      .map((s) => ({ id: s.id, first: (s as HTMLSelectElement).options[0]?.text.trim() ?? '', cur: (s as HTMLSelectElement).selectedOptions[0]?.text.trim() ?? '' }))
      .filter((s) => /^(hour|minute)$/i.test(s.first)),
  );
  for (const s of hm) {
    if (!/^(hour|minute)$/i.test(s.cur)) continue;
    await page.locator(`[id="${s.id}"]`).selectOption({ label: /hour/i.test(s.first) ? '10' : '00' });
    await pfIdle(page);
  }
  log(`meeting time menus set: ${hm.length}`);
  log(`meeting row: date ${row.date ? 'today' : '-'}, status ${row.status ? 'Done' : '-'}, remark ${row.remark ? 'filled' : '-'}`);
  // Meeting Decision: Supplier Finalization / Award are set; choose the rank-1 supplier row and write the comment
  await menu(page, 'Meeting Decision');
  // QA_QT_SUPPLIERS set: the row of the named winner (the list shows supplier codes, not names), never just the first one
  const winner = winnerOf(qt);
  const rows = page.locator('tbody tr[data-ri]').filter({ has: page.locator('.ui-radiobutton-box') }).filter({ visible: true });
  const mine = winner ? rows.filter({ has: page.locator(`xpath=self::tr/td[1][normalize-space()="${winner.code.replace(/\D/g, '')}"]`) }) : rows;
  if (winner && (await rows.count()) && (await mine.count()) !== 1) throw new Error(`MOF Finalization: ${winner.name} (Supplier Code ${winner.code}) is on ${await mine.count()} of ${await rows.count()} award rows (nothing decided): ${(await rows.allInnerTexts()).join(' / ').replace(/\s+/g, ' ').slice(0, 300)}`);
  if (winner) log((await rows.count()) ? `MOF award to ${winner.name} (Supplier Code ${winner.code})` : 'MOF decision: no supplier row to choose on this screen');
  const radio = mine.locator('.ui-radiobutton-box').first();
  if (await radio.count()) {
    await radio.click();
    await pfIdle(page);
  }
  for (const t of await page.locator('textarea:visible:enabled:not([readonly])').filter({ hasNot: page.locator('xpath=ancestor::*[contains(@class,"ui-dialog")]') }).all())
    if (!(await t.inputValue()).trim()) await t.fill('Keputusan Jawatankuasa Perolehan Kerajaan: disokong (QA automation)');
  await clickButton(page, 'Save');
  log(`decision saved: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  // Briefing Paper: the mandatory "ULASAN DAN PERAKUAN URUSETIA PIHAK BERKUASA MELULUS" paragraph (same helper as SF)
  await fillBriefing(page, log);
  // Endorsement Report: justification, comment, the signed report (as Finalize FC Selection)
  await menu(page, 'Endorsement Report');
  const just = await page.evaluate(() => (document.querySelector('select[id$="justificationDDId_input"]') as HTMLSelectElement | null)?.id.replace(/_input$/, '') ?? '');
  if (just) {
    await pfSelect(page, just, 'Lowest offered price');
    await pfIdle(page);
  }
  for (const t of await page.locator('textarea:visible:enabled:not([readonly])').filter({ hasNot: page.locator('xpath=ancestor::*[contains(@class,"ui-dialog")]') }).all())
    if (!(await t.inputValue()).trim()) await t.fill('Disokong oleh Jawatankuasa Perolehan Kerajaan (QA automation)');
  const upBtn = page.locator('[id$="endorseReportUploadBtnIdBtn"]').filter({ visible: true });
  if (await upBtn.count()) await dialogUpload(page, '', DECISION_PDF, log, upBtn.first());
  else log('no endorsement report upload button on this screen');
  await clickButton(page, 'Save');
  log(`endorsement saved: ${(await pageMessages(page)).join(' | ') || 'no message'}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`MOF Finalization submit: ${msgs.join(' | ') || 'no message'}`);
  let st = currentStatus('QT:SF', qt)?.statusId;
  for (let i = 0; i < 24 && st === 62228; i++) {
    await page.waitForTimeout(5000);
    st = currentStatus('QT:SF', qt)?.statusId;
  }
  if (st === 62228) throw new Error(`MOF Finalization: SF still 62228 (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${qt} SF ${st}`] };
}
