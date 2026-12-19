import { openTasks } from '../../core/bpm-tasks';
import { clickButton, openTab, pageMessages, pfIdle, pfSelect, pressAndConfirm } from './pf';
import type { EcCtx } from './ecphase';
import { openTask } from './tasklist';

/**
 * WIP pack V4 (2026-12-17): one action on one open BPM task of a document (QT, LI or LA number), done by the task's own
 * assignee: Revise at an endorsement / approval, Submit a revision. The actions were read from SIT's task history
 * (WFTASK outcomes, last 30 days): Approve Committee / Endorse OC|TEC|FEC Evaluation / Endorse FC Selection / Approve
 * LOI / Approve LOA → REVISE; Revise Committee / Revise LOI / Revise LOA → SUBMIT.
 * The button must be on the form: otherwise the step fails BEFORE any click and lists the buttons (nothing changed).
 */
export async function taskOn(
  ctx: EcCtx,
  doc: string,
  activity: RegExp,
  button: string,
  ok: RegExp,
  { next = false, remark = 'Please revise (QA automation, WIP data prep)', waitMin = 6, tab = '' } = {},
): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  let task = openTasks(doc).find((t) => activity.test(t.activity) && (t.claimedBy || t.assignees[0]));
  for (let i = 0; !task && i < waitMin * 6; i++) {
    await page.waitForTimeout(10_000);
    task = openTasks(doc).find((t) => activity.test(t.activity) && (t.claimedBy || t.assignees[0]));
  }
  if (!task) throw new Error(`${doc}: no open task matching ${activity} after ${waitMin} min (open: ${openTasks(doc).map((t) => t.activity).join(', ') || 'none'}); nothing done`);
  const user = task.claimedBy || task.assignees[0];
  log(`${task.activity} (${doc}) -> ${user}`);
  await ctx.as(user);
  await openTask(page, ctx.baseURL, doc, log);
  // evaluation endorsement screens are wizards: the decision buttons are on the last page
  for (let i = 0; next && i < 12 && (await page.getByRole('button', { name: 'Next', exact: true }).isVisible().catch(() => false)); i++) {
    await clickButton(page, 'Next');
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    const m = await pageMessages(page);
    if (m.length) throw new Error(`Next: ${m.join(' | ')} (nothing pressed)`);
  }
  const visible = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  log(`buttons: ${visible.join(' | ')}`);
  const label = visible.find((v) => v.toLowerCase() === button.toLowerCase());
  if (!label) throw new Error(`No "${button}" button on ${task.activity} of ${doc} (nothing pressed). Buttons: ${visible.join(' | ')}`);
  // the remark box can live on another menu of the form (Specification Endorsement Status on Endorse Scoring)
  if (tab) await openTab(page, tab, false);
  await page.evaluate((r) => {
    for (const t of document.querySelectorAll('textarea')) {
      const ta = t as HTMLTextAreaElement;
      if (ta.offsetWidth && !ta.readOnly && !ta.disabled && !ta.value.trim() && !ta.closest('.ui-dialog')) {
        ta.value = r;
        ta.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }, remark);
  const msgs = await pressAndConfirm(page, label, log);
  // a reason dialog may open on the press: fill it and confirm
  const dlg = page.locator('.ui-dialog[aria-hidden="false"] textarea');
  if (await dlg.count()) {
    await dlg.first().fill(remark);
    const go = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*(Submit|OK|Yes|Ya|Confirm|Save|Hantar)\s*$/i });
    if (await go.count()) await go.first().click();
    await pfIdle(page);
    msgs.push(...(await pageMessages(page)));
  }
  if (!msgs.some((m) => ok.test(m))) throw new Error(`${label} on ${task.activity} of ${doc} not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...msgs, `${task.activity} → ${label} by ${user}`] };
}

/**
 * QC 63450 Pending Cancellation (WIP 041): Desk Officer → Quotation/Tender Maintenance → search → Option → Update →
 * Cancel ("Request Details: Cancellation Qtn/Tender") → Remarks → Submit. Recipe run on SIT 2026-12-07 (QT260000000004711).
 */
export async function requestCancellation(ctx: EcCtx, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await page.goto(`${ctx.baseURL}/web/epapp/quotation-tender-maintenance`);
  await pfIdle(page);
  await page.locator('xpath=//*[contains(normalize-space(text()),"Document No.")]/following::input[@type="text"][1]').first().fill(qt);
  await page.getByRole('button', { name: 'Search', exact: true }).first().click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  const row = page.locator('tbody tr').filter({ hasText: qt }).first();
  if (!(await row.count())) throw new Error(`${qt} not listed in Quotation/Tender Maintenance (nothing done)`);
  await row.getByRole('button', { name: 'Option' }).click();
  await page.locator('.ui-menu:visible li').filter({ hasText: /^\s*Update\s*$/ }).first().click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  const visible = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  if (!visible.includes('Cancel')) throw new Error(`No Cancel button on the maintenance form of ${qt} (nothing pressed). Buttons: ${visible.join(' | ')}`);
  log(`cancel: ${(await pressAndConfirm(page, 'Cancel', log)).join(' | ')}`);
  await pfIdle(page).catch(() => {});
  // Approver Selection (SIT 2026-12-19, QT260000000004973): Finalization Committee, then Secretary Name (filled by AJAX
  // after the committee). Both are mandatory (ERR-100022); the first option is taken and every option is logged.
  for (let i = 0; i < 4; i++) {
    const pick = await page.evaluate(() => {
      for (const sel of document.querySelectorAll('select')) {
        const s = sel as HTMLSelectElement;
        const box = s.closest('.ui-selectonemenu') as HTMLElement | null;
        if (!box || !box.offsetWidth || s.disabled) continue;
        if (s.selectedIndex > 0 && !/select one/i.test(s.options[s.selectedIndex]?.text ?? '')) continue;
        const opt = [...s.options].find((o) => o.value && o.text.trim() && !/select one/i.test(o.text));
        if (opt) return { id: box.id, label: opt.text.trim(), all: [...s.options].map((o) => o.text.trim()).filter((x) => x && !/select one/i.test(x)) };
      }
      return null;
    });
    if (!pick) break;
    log(`approver: ${pick.id} = ${pick.label} (options: ${pick.all.join(' / ')})`);
    await pfSelect(page, pick.id, pick.label);
    await pfIdle(page);
  }
  await page.evaluate((r) => document.querySelectorAll('textarea').forEach((t) => {
    const ta = t as HTMLTextAreaElement;
    if (ta.offsetWidth && !ta.disabled && !ta.readOnly && !ta.value && !ta.closest('.ui-dialog')) { ta.value = r; ta.dispatchEvent(new Event('change', { bubbles: true })); }
  }), 'Cancellation request for QA automation (SIT WIP test document)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  await pfIdle(page).catch(() => {});
  const all = [...msgs, ...(await pageMessages(page))];
  if (!all.some((m) => /success|submitted/i.test(m))) throw new Error(`Cancellation request not confirmed: ${all.join(' | ') || 'no message'}`);
  return { messages: all };
}
