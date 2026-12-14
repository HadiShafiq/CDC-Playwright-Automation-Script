import type { Page } from '@playwright/test';
import { currentStatus } from '../../core/doc-status';
import { sitQuery } from '../../core/sit-db';
import type { ModuleCtx, ModuleResult } from '../index';
import { taskAction } from '../la/actions';
import { pageMessages, pfIdle } from '../qt/pf';

/**
 * Stop Delivery Instruction (SD, UI backlog FL/SD 2026-12-14). The SUPPLIER of an order at Pending Partial Fulfilment
 * (PO 41010 / CO 41510; SIT: every SD of 2026 was made at 41010, one on a CO at 41510) opens Fulfilment Maintenance →
 * the order → Option → Stop Delivery Instruction (KAT-052: Justification, Explanation, "Stop Fulfilment", then "Sign").
 * SIT history (all years): created at 47000 106x, 47000 > 47900 17x, 47005 > 47810 15x, 47100 > 47900 44x.
 */
type Action = 'Probe' | 'Save' | 'Submit';

const sdNo = (msgs: string[]) => msgs.join(' ').match(/SD\d{10,}/)?.[0];

async function pfChoose(page: Page, label: string, option: string) {
  const menu = page.locator(`xpath=(//label[normalize-space(.)='${label}'] | //*[normalize-space(text())='${label}'])/following::div[contains(@class,'ui-selectonemenu')][1]`).first();
  await menu.locator('.ui-selectonemenu-trigger').click();
  const items = page.locator('li.ui-selectonemenu-item:visible');
  const item = items.filter({ hasText: option }).first();
  if (!(await item.count())) {
    const opts = (await items.allInnerTexts()).map((t) => t.trim());
    throw new Error(`"${option}" not in "${label}"; options: ${opts.join(' | ') || 'none visible'}`);
  }
  await item.click();
  await pfIdle(page);
}

/** The supplier opens the order's Stop Delivery Instruction form and saves / submits it (Probe: read the form only). */
export async function sdCreate(ctx: ModuleCtx, order: string, action: Action): Promise<ModuleResult> {
  const { page, baseURL, log } = ctx;
  const contract = order.startsWith('CO');
  await page.goto(`${baseURL}/web/epapp/fullfillment`);
  await pfIdle(page);
  await page.getByRole('link', { name: 'Fulfilment Maintenance' }).locator('visible=true').first().click();
  await pfIdle(page);
  await pfChoose(page, 'Transaction Type', contract ? 'P2 - Contract Order' : 'P1 - Purchase Order');
  // the Document Type list has no "Contract Order": a CO is a "Purchase Order" under P2 (CO260000000007049)
  await pfChoose(page, 'Document Type', 'Purchase Order');
  await page.locator(`xpath=(//label[normalize-space(.)='Document No.'] | //*[normalize-space(text())='Document No.'])/following::input[not(@type='hidden')][1]`).first().fill(order);
  await page.getByRole('button', { name: 'Search', exact: true }).first().click();
  await pfIdle(page);
  const row = page.locator('tr', { hasText: order }).locator('visible=true').last();
  await row.waitFor({ timeout: 30_000 }).catch(() => { throw new Error(`${order} not found in Fulfilment Maintenance (${status(order)})`); });
  await row.getByRole('button').last().click();
  const menu = page.locator('.ui-menuitem-link:visible');
  await menu.first().waitFor({ timeout: 10_000 }).catch(() => {});
  const offered = (await menu.allInnerTexts()).map((t) => t.trim());
  log(`${order} Option menu: ${offered.join(' | ')}`);
  if (!offered.includes('Stop Delivery Instruction')) throw new Error(`"Stop Delivery Instruction" not offered for ${order} (${status(order)}); menu: ${offered.join(', ') || 'none'}`);
  // the menu item opens the form as a new page (no AJAX): wait for its buttons
  await Promise.all([page.waitForLoadState('domcontentloaded'), menu.filter({ hasText: 'Stop Delivery Instruction' }).first().click()]);
  await page.getByRole('button', { name: /Stop Fulfilment|Save|Back/ }).first().waitFor({ timeout: 60_000 });
  await pfIdle(page);

  const buttons = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  log(`${order} Stop Delivery form buttons: ${buttons.join(' | ')}`);
  if (action === 'Probe') throw new Error(`PROBE: nothing pressed on ${order}; buttons: ${buttons.join(' | ')}`);

  // Justification: the first real option; Explanation: free text (KAT-052)
  const just = page.locator('xpath=//label[contains(normalize-space(.),"Justification")]/following::div[contains(@class,"ui-selectonemenu")][1]').first();
  if (await just.count()) {
    await just.locator('.ui-selectonemenu-trigger').click();
    const opts = page.locator('li.ui-selectonemenu-item:visible');
    const n = await opts.count();
    for (let i = 0; i < n; i++) {
      const t = (await opts.nth(i).innerText()).trim();
      if (t && !/select/i.test(t)) { await opts.nth(i).click(); log(`Justification: ${t}`); break; }
    }
    await pfIdle(page);
  }
  // only editable boxes: the form also shows the order's title as a disabled textarea (CO260000000007049)
  const boxes = page.locator("xpath=//input[contains(@id, ':form:otherId')] | //textarea[not(@readonly) and not(@disabled)]").locator('visible=true');
  for (let i = 0; i < (await boxes.count()); i++) {
    const b = boxes.nth(i);
    if (await b.isEditable() && !(await b.inputValue()).trim()) await b.fill(`QA automation: stop delivery (${action}, UI backlog FL/SD)`);
  }

  const press = action === 'Save' ? 'Save' : 'Stop Fulfilment';
  if (!buttons.includes(press)) throw new Error(`no "${press}" button on the ${order} Stop Delivery form; buttons: ${buttons.join(' | ')}`);
  await page.getByRole('button', { name: press, exact: true }).locator('visible=true').first().click();
  await pfIdle(page);
  // Submit asks for a signature / confirmation (KAT-052: the 2nd "Sign" button)
  for (const name of ['Sign', 'Yes', 'OK', 'Confirm']) {
    const b = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: new RegExp(`^\\s*${name}\\s*$`) });
    if (await b.count()) { await b.last().click(); await pfIdle(page); break; }
  }
  const msgs = await pageMessages(page);
  log(`${order} Stop Delivery ${action}: ${msgs.join(' | ') || 'no message'}`);
  const errors = msgs.filter((m) => /ERR-|mandatory|invalid|not allowed/i.test(m));
  if (errors.length) throw new Error(`rejected: ${errors.join(' | ').slice(0, 300)}`);
  // the message may not carry the number: take the order's newest instruction from the SIT DB (read-only)
  const sd = sdNo(msgs) ?? sitQuery(`select max(s.stop_instr_no) keep (dense_rank last order by s.created_date) from ngep_sit.fl_stop_instr s
    join ngep_sit.fl_fulfilment_order o on o.fulfilment_order_id = s.fulfilment_order_id where o.doc_no = '${order}'`)[0]?.[0];
  return { messages: msgs, outputs: sd ? { SD: sd } : {} };
}

const status = (no: string) => {
  const s = currentStatus(no.startsWith('CO') ? 'CO' : 'PO', no);
  return s ? `${s.statusId} ${s.en}` : 'status unknown';
};

/** 47000 > 47900: the supplier cancels the saved instruction (its task, keyed by the SD number). */
export const sdCancel = (ctx: ModuleCtx, sd: string) =>
  taskAction(ctx, sd, ['Cancel'], /success|cancel/i, 'Cancelled (QA automation, UI backlog 47900)');

/** 47005 > 47810: the approver rejects the instruction (task Review SD). */
export const sdReject = (ctx: ModuleCtx, sd: string) =>
  taskAction(ctx, sd, ['Reject'], /success|reject/i, 'Rejected (QA automation, UI backlog 47810)');
