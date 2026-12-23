import type { Page } from '@playwright/test';
import { clickButton, pageMessages, pfIdle, pfSelect, pressAndConfirm, settledEval } from './pf';
import { openTasks } from '../../core/bpm-tasks';
import type { EcCtx } from './ecphase';
import { openTask } from './tasklist';

/**
 * Task "Create Bidding Details" (FC secretary, QT at SF 62204 Pending Bidding Coordination), screen Bidding Schedule
 * Setting (/web/epapp/schedule-bidding, probed read-only on QT260000000004948, 2026-12-20): Bidding Start (date picker,
 * Hour, Minute 00/15/30/45), Duration (Hours) 1 | 2, a Min. Decrement Block per item, Contact Person (Add), Submit.
 * SIT history (QT260000000004937, 18/12/2026): Submit gives SF 62205 Pending Bidding and a bid schedule
 * (sc_bid_schedule) at 63350 Pending Online Bidding until the start; after the end SIT moves SF to 62207 by itself.
 *
 * Live dates only: the start is today + QA_BID_DAYS days (default 7) at QA_BID_HOUR:00 (default 10), or, with
 * QA_BID_DAYS=0, tomorrow 00:00 (SIT refuses today as the start date).
 */
export async function createBiddingDetails(ctx: EcCtx, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const find = () => openTasks(qt).find((t) => /^Create Bidding Details$/.test(t.activity) && (t.claimedBy || t.assignees[0]));
  let task = find();
  for (let i = 0; !task && i < 36; i++) {
    await page.waitForTimeout(10_000);
    task = find();
  }
  if (!task) throw new Error(qt + ': no open Create Bidding Details task after 6 min (open: ' + (openTasks(qt).map((t) => t.activity).join(', ') || 'none') + '); nothing done');
  const user = task.claimedBy || task.assignees[0];
  log('Create Bidding Details (' + qt + ') -> ' + user);
  await ctx.as(user);
  await openTask(page, ctx.baseURL, qt, log);
  await page.locator('[id$="scheduleBidPackageStartDatesb:calDate_input"]').first().waitFor({ timeout: 60_000 });

  const start = bidStart();
  await pickDate(page, start);
  const hourId = await idOf(page, 'select[id$="scheduleBidPackageStartDatesb:calHour"]');
  const minId = await idOf(page, 'select[id$="scheduleBidPackageStartDatesb:calMin"]');
  await pfSelect(page, hourId, String(start.getHours()).padStart(2, '0'));
  await pfSelect(page, minId, String(start.getMinutes()).padStart(2, '0'));
  const durId = (await idOf(page, 'select[id$="bidSchedulePackageDuration_input"]')).replace(/_input$/, '');
  await pfSelect(page, durId, process.env.QA_BID_HOURS ?? '1');
  log(`bidding start ${start.toLocaleString('en-GB')}, duration ${process.env.QA_BID_HOURS ?? '1'} h, end shown ${await page.locator('[id$="scheduleBidPackageEndDate"]').first().inputValue().catch(() => '?')}`);

  const blocks = page.locator('input[type=text][id$=":decrementAmtByPackage"]');
  for (let i = 0; i < (await blocks.count()); i++) {
    const b = blocks.nth(i);
    if ((await b.inputValue()).trim()) continue;
    await b.fill(process.env.QA_BID_DECREMENT ?? '1.00');
    await b.press('Tab');
    await pfIdle(page);
  }
  log(`min. decrement block ${process.env.QA_BID_DECREMENT ?? '1.00'} on ${await blocks.count()} item(s)`);

  log(`contact: ${await ensureContact(page)}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Bidding schedule submit: ${msgs.join(' | ') || 'no message'}`);
  return { messages: msgs };
}

function bidStart(): Date {
  const days = Number(process.env.QA_BID_DAYS ?? 7);
  const d = new Date();
  if (days > 0) {
    d.setDate(d.getDate() + days);
    d.setHours(Number(process.env.QA_BID_HOUR ?? 10), 0, 0, 0);
    return d;
  }
  // SIT's date picker refuses today (23/12/2026, QT260000000005034): the earliest start is tomorrow 00:00
  d.setDate(d.getDate() + 1);
  d.setHours(0, 0, 0, 0);
  return d;
}

const idOf = async (page: Page, css: string) => {
  const id = await settledEval(page, (c: string) => document.querySelector(c)?.id ?? '', css);
  if (!id) throw new Error(`${css} not on the Bidding Schedule Setting screen`);
  return id;
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

async function pickDate(page: Page, d: Date) {
  const input = page.locator('[id$="scheduleBidPackageStartDatesb:calDate_input"]').first();
  await input.locator('xpath=following-sibling::button[contains(@class,"ui-datepicker-trigger")]').click();
  const picker = page.locator('#ui-datepicker-div');
  await picker.waitFor({ state: 'visible' });
  for (let i = 0; i < 24; i++) {
    const title = (await picker.locator('.ui-datepicker-title').innerText()).replace(/\s+/g, ' ').trim();
    if (title.includes(MONTHS[d.getMonth()]) && title.includes(String(d.getFullYear()))) break;
    await picker.locator('.ui-datepicker-next').click();
  }
  const day = picker.locator('td:not(.ui-datepicker-other-month) a', { hasText: new RegExp(`^${d.getDate()}$`) }).first();
  await day.click();
  await pfIdle(page);
  const v = (await input.inputValue()).trim();
  if (!v) throw new Error(`Bidding Start date not set (wanted ${d.toDateString()})`);
}

/** Contact Person Details: a row with a name; Add when the table is empty (a dialog or an inline row: both handled). */
async function ensureContact(page: Page): Promise<string> {
  const rows = async () =>
    settledEval(
      page,
      () => {
        const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && !x.closest('.ui-dialog') && /Telephone No/.test(x.tHead?.innerText || ''));
        const text = (r: HTMLTableRowElement) => [(r as HTMLElement).innerText, ...[...r.querySelectorAll('input[type=text]')].map((i) => (i as HTMLInputElement).value)].join(' ').trim();
        return t ? [...t.tBodies[0].rows].map(text).filter((s) => s && !/No records found/.test(s)) : [];
      },
      undefined,
    );
  if ((await rows()).length) return 'contact person present';
  await page.evaluate(() => {
    document.querySelectorAll('[data-pw-target]').forEach((e) => e.removeAttribute('data-pw-target'));
    const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && !x.closest('.ui-dialog') && /Telephone No/.test(x.tHead?.innerText || ''));
    if (!t) return;
    [...document.querySelectorAll('button')]
      .find((x) => (x as HTMLElement).offsetWidth && (x as HTMLElement).innerText.trim() === 'Add' && t.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING)
      ?.setAttribute('data-pw-target', '1');
  });
  if (!(await page.locator('[data-pw-target="1"]').count())) throw new Error('Contact Person Add button not found');
  await page.locator('[data-pw-target="1"]').click();
  await pfIdle(page);
  // a dialog: tick the first person and confirm; an inline row: fill the empty name / telephone inputs
  const dlg = page.locator('.ui-dialog:visible').first();
  if (await dlg.count()) {
    const box = dlg.locator('.ui-chkbox-box, .ui-radiobutton-box').first();
    if (await box.count()) {
      await box.click();
      await pfIdle(page);
    }
    for (const label of ['Select', 'Add', 'OK', 'Save', 'Submit']) {
      if (await dlg.getByRole('button', { name: label, exact: true }).isVisible().catch(() => false)) {
        await clickButton(page, label, { inDialog: (await dlg.getAttribute('id')) ?? undefined });
        break;
      }
    }
  } else {
    const inputs = page.locator('xpath=//table[.//th[contains(normalize-space(),"Telephone No")]]//tbody//input[@type="text"]');
    for (let i = 0; i < (await inputs.count()); i++) {
      if ((await inputs.nth(i).inputValue()).trim()) continue;
      await inputs.nth(i).fill(i % 2 === 0 ? 'QA Automation' : '0388888888');
      await inputs.nth(i).press('Tab');
      await pfIdle(page);
    }
  }
  const after = await rows();
  if (!after.length) throw new Error(`Contact person not added (${(await pageMessages(page)).join(' | ') || 'no message'})`);
  return `contact person added: ${after[0].replace(/\s+/g, ' ').slice(0, 60)}`;
}

/**
 * WIP 075 (2026-12-23): cancel a pending online bidding → BD 63354, QT 60017 Re-Finalization. Screen Quotation/Tender →
 * Bidding Management (/web/epapp/bidding-management, probed read-only on QT260000000005052): search Document No., the
 * row's Cancel link opens dialog "Cancel Bid" (Remaining Time, Notes to Supplier *, OK | Cancel). A cancel before the
 * start gave QT 60017 on SIT (QT260000000003899 23/10/2026, QT260000000004254 30/10/2026). The user: an SC secretary of
 * the PTJ (881204115188 postponed QT260000000004818 the same way).
 */
export async function cancelBidding(ctx: { page: Page; log: (m: string) => void; baseURL: string }, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await page.goto(`${ctx.baseURL}/web/epapp/bidding-management`);
  await pfIdle(page);
  await page.locator('input[id$="docNoBS"]').fill(qt);
  await page.getByRole('button', { name: 'Search', exact: true }).first().click();
  await pfIdle(page);
  const row = page.locator('tr', { hasText: qt }).filter({ hasText: 'Pending Online Bidding' }).last();
  if (!(await row.count())) throw new Error(`${qt}: no "Pending Online Bidding" row in Bidding Management (nothing done)`);
  log(`bidding: ${(await row.innerText()).replace(/\s+/g, ' ').trim()}`);
  await row.locator('a[id$="cancelButton"]').click();
  await pfIdle(page);
  const dlg = page.locator('.ui-dialog:visible').filter({ hasText: 'Cancel Bid' }).last();
  await dlg.waitFor({ timeout: 20_000 });
  await dlg.locator('textarea[id$="bidPauseOrCancelsupplierNotes"]').fill('Bidding cancelled (QA automation, WIP data preparation)');
  page.once('dialog', (d) => d.accept().catch(() => {}));
  await dlg.getByRole('button', { name: 'OK', exact: true }).click();
  await pfIdle(page);
  // a second confirmation, if SIT asks one (answered once)
  const confirm = page.locator('.ui-confirm-dialog:visible, .ui-dialog:visible').filter({ hasNotText: 'Cancel Bid' }).filter({ has: page.getByRole('button', { name: /^(Yes|OK|Confirm)$/ }) }).last();
  if (await confirm.isVisible().catch(() => false)) {
    log(`confirm: ${(await confirm.innerText()).replace(/\s+/g, ' ').slice(0, 120)}`);
    await confirm.getByRole('button', { name: /^(Yes|OK|Confirm)$/ }).first().click();
    await pfIdle(page);
  }
  const msgs = await pageMessages(page);
  log(`cancel: ${msgs.join(' | ') || 'no message'}`);
  if (msgs.some((m) => /ERR-|error|fail/i.test(m)) && !msgs.some((m) => /success/i.test(m))) throw new Error(`Cancel Bid refused: ${msgs.join(' | ')}`);
  return { messages: msgs };
}
