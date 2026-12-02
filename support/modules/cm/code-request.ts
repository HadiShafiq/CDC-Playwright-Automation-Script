import type { Page } from '@playwright/test';
import { closeAnnouncement, ssoLogin, ssoLogout } from '../../mof/sso';
import { currentAccount } from '../../mof/accounts';
import { currentStatus } from '../../core/doc-status';
import { sitQuery } from '../../core/sit-db';
import { openTasks } from '../../core/bpm-tasks';
import { pageMessages, pfIdle, pressAndConfirm } from '../qt/pf';
import type { StageCtx } from '../qt/stages';
import { openTask } from '../qt/tasklist';

/*
 * CM code requests (cm_request_code, workflow cm_workflow_status): CU item code request (RNC…) and CE extension code
 * request (RNE…). SIT DB 2026-12-02: requests carry SUPPLIER_ID, i.e. a supplier asks from the catalogue screens.
 * SIT paths: CU (null) → 15011 Pending Item Code Review → 15015 | 15012 | 15014 | 15017; 15014 → 15015 | 15012 | 15017;
 * 15015 → 15016 → 15015. CE (null) → 15001 → 15004 | 15002 | 15009; 15004 → 15003 | 15008; 15008 → 15004 | 15009.
 * BPM tasks: CU "Request UNSPSC Code" → "Review Request" (group); CE "Request Extension Code" → "Review Extension Code" →
 * "Approve and Publish Extension Code" → "Publish Result Notification".
 */

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

type Ctx = StageCtx & { env?: { name: string } };

/** Our MOF supplier logs in (account from .auth/mof-accounts.json). */
async function supplierLogin(ctx: Ctx) {
  const env = (ctx as unknown as { env: Parameters<typeof ssoLogin>[1] }).env;
  const acct = currentAccount(env.name);
  if (!acct) throw new Error('No MOF account in .auth/mof-accounts.json');
  await ssoLogout(ctx.page, env).catch(() => {});
  await ssoLogin(ctx.page, env, acct.username, acct.password, ctx.log);
  await closeAnnouncement(ctx.page).catch(() => {});
  return acct;
}

async function visibleTexts(page: Page, sel: string) {
  return (await page.locator(sel).filter({ visible: true }).allInnerTexts()).map(clean).filter(Boolean);
}

/** QA_CM_PROBE=1 exploration: Upload Catalogue screens of the supplier, nothing added or saved. */
export async function probeCatalogue(ctx: Ctx): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await supplierLogin(ctx);
  await page.goto(`${ctx.baseURL}/web/epapp/dashboard`);
  await pfIdle(page);
  log(`dashboard links: ${(await visibleTexts(page, 'a')).filter((t) => /catalog|katalog|code|kod|request/i.test(t)).join(' | ')}`);
  await page.locator('a').filter({ hasText: /Upload Catalogue|Muat Naik Katalog/ }).first().click();
  await pfIdle(page);
  await page.waitForTimeout(2500);
  log(`upload catalogue buttons: ${(await visibleTexts(page, 'button, a.ui-commandlink')).join(' | ')}`);
  await page.screenshot({ path: 'test-results/cm-probe-1.png', fullPage: true });
  const addNew = page.getByRole('button', { name: 'Add new item' });
  if (await addNew.isVisible().catch(() => false)) {
    await addNew.click();
    await pfIdle(page);
    await page.waitForTimeout(2000);
  }
  log(`select item buttons: ${(await visibleTexts(page, 'button, a')).filter((t) => t.length < 60).join(' | ')}`);
  await page.screenshot({ path: 'test-results/cm-probe-2.png', fullPage: true });
  await page.locator('[id$=":autocompleteId_input"]').fill('14111512');
  await page.waitForTimeout(1500);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Search' }).click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  await page.locator('tbody[id$="_data"] tr a').filter({ hasText: '14111512' }).first().click();
  await pfIdle(page);
  await page.waitForTimeout(2500);
  log(`choose item buttons: ${(await visibleTexts(page, 'button, a')).filter((t) => t.length < 60).join(' | ')}`);
  await page.screenshot({ path: 'test-results/cm-probe-3.png', fullPage: true });
  await page.getByRole('button', { name: 'Request Extension Code' }).click();
  await pfIdle(page);
  await page.waitForTimeout(2500);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  log(`CE row: ${JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('tbody[id$="_data"] tr td')].map((td) => `${td.querySelector('input,select,textarea,a,button')?.outerHTML.slice(0, 160) ?? ''} ${(td as HTMLElement).innerText.trim()}`)))}`);
  await page.screenshot({ path: 'test-results/cm-probe-4-ce.png', fullPage: true });
  await page.waitForTimeout(1000);
  await page.goto(`${ctx.baseURL}/web/epapp/dashboard`).catch(async () => { await page.waitForTimeout(3000); await page.goto(`${ctx.baseURL}/web/epapp/dashboard`); });
  await pfIdle(page);
  await page.locator('a').filter({ hasText: /Upload Catalogue|Muat Naik Katalog/ }).first().click();
  await pfIdle(page);
  await page.waitForTimeout(2500);
  await page.getByRole('button', { name: 'Request Item' }).click();
  await pfIdle(page);
  await page.waitForTimeout(2500);
  await page.screenshot({ path: 'test-results/cm-probe-5-cu.png', fullPage: true });
  throw new Error('CM probe (diagnosis stop: nothing added or saved)');
}

const stamp = () => new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 16).replace(/[-T:]/g, '');
const sqlNow = () => new Date(Date.now() + 8 * 3600_000 - 120_000).toISOString().slice(0, 19).replace('T', ' ');

async function openUploadCatalogue(ctx: Ctx) {
  const { page } = ctx;
  await page.goto(`${ctx.baseURL}/web/epapp/dashboard`);
  await pfIdle(page);
  // a supplier with open tasks lands on the Task List (SIT 2026-12-02): Overview first
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(3000);
  await page.waitForLoadState('networkidle').catch(() => {});
  const link = page.locator('a').filter({ hasText: /Upload Catalogue|Muat Naik Katalog/ }).filter({ visible: true }).first();
  if (/task-list/.test(page.url()) || !(await link.isVisible({ timeout: 5_000 }).catch(() => false))) {
    await page.locator('a', { hasText: /^\s*Overview\s*$/ }).first().click();
    await pfIdle(page);
  }
  await link.click();
  await pfIdle(page);
  await page.getByRole('button', { name: 'Request Item' }).or(page.getByRole('button', { name: 'Add new item' })).first().waitFor({ timeout: 60_000 });
  const addNew = page.getByRole('button', { name: 'Add new item' });
  if (await addNew.isVisible().catch(() => false)) {
    await addNew.click();
    await pfIdle(page);
  }
}

const field = (page: Page, label: string, tag = 'input') =>
  page.locator(`xpath=//*[normalize-space(text())="${label}"]/following::${tag}[not(@type="hidden")][1]`).first();

/** Submit and read the request number: from the message, else our newest request since the start. */
async function submitRequest(ctx: Ctx, wf: 'CU' | 'CE', login: string, since: string): Promise<{ messages: string[]; outputs: Record<string, string> }> {
  const { page, log } = ctx;
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`${wf} submit: ${msgs.join(' | ') || 'no message'}`);
  if (msgs.some((m) => /ERR-/.test(m))) throw new Error(`${wf} submit: ${msgs.join(' | ')}`);
  let no = msgs.join(' ').match(/\bRN[CE]\d{6}-\d{4}\b/)?.[0];
  for (let i = 0; i < 12 && !no; i++) {
    await page.waitForTimeout(5000);
    no = newestRequest(login, wf, since);
  }
  if (!no) throw new Error(`${wf} submit: no request number (${msgs.join(' | ') || 'no message'})`);
  const target = wf === 'CU' ? 15011 : 15001;
  let st = requestStatus(no, wf);
  for (let i = 0; i < 12 && st !== target; i++) {
    await page.waitForTimeout(5000);
    st = requestStatus(no, wf);
  }
  return { messages: [...msgs, `${no} ${wf} ${st ?? '(no status)'}`].map(clean), outputs: { RC: no } };
}

/**
 * CM-001 (CU, supplier): Upload Catalogue → Request Item → ITEM CODE REQUEST FORM: Item type Product, Item Name,
 * Request Description, Type, Brand, Measurement, Color → Submit → 15011 Pending Item Code Review. Probed 2026-12-02.
 */
export async function requestItemCode(ctx: Ctx): Promise<{ messages: string[]; outputs: Record<string, string> }> {
  const { page } = ctx;
  const since = sqlNow();
  const acct = await supplierLogin(ctx);
  await openUploadCatalogue(ctx);
  await page.getByRole('button', { name: 'Request Item' }).click();
  await pfIdle(page);
  await field(page, 'Item Name').waitFor({ timeout: 60_000 });
  const s = stamp();
  await field(page, 'Item Name').fill(`QA ITEM ${s}`);
  await field(page, 'Request Description', 'textarea').fill(`QA automation item code request ${s}`);
  for (const [label, v] of [['Type', 'QA TYPE'], ['Brand', 'QA BRAND'], ['Measurement', '1 UNIT'], ['Color', 'WHITE']]) {
    await field(page, label).fill(v);
    await field(page, label).blur();
  }
  await pfIdle(page);
  return submitRequest(ctx, 'CU', acct.username, since);
}

/**
 * CM-011 (CE, supplier): Upload Catalogue → search UNSPSC (default 14111512) → item → Choose Item → Request Extension
 * Code → Add → dialog "Request Extension Code": tick Request New for Type, Brand, Measurement, Color and type the new
 * values → OK → Submit → 15001 Pending Extension Code Review. Probed 2026-12-02.
 */
export async function requestExtensionCode(ctx: Ctx, unspsc = process.env.QA_CM_UNSPSC ?? '14111512'): Promise<{ messages: string[]; outputs: Record<string, string> }> {
  const { page, log } = ctx;
  const since = sqlNow();
  const acct = await supplierLogin(ctx);
  await openUploadCatalogue(ctx);
  await page.locator('[id$=":autocompleteId_input"]').fill(unspsc);
  await page.waitForTimeout(1500);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Search' }).click();
  await pfIdle(page);
  await page.locator('tbody[id$="_data"] tr a').filter({ hasText: unspsc }).first().click();
  await pfIdle(page);
  await page.getByRole('button', { name: 'Request Extension Code' }).click();
  await pfIdle(page);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await pfIdle(page);
  const dlg = page.locator('.ui-dialog:visible').filter({ hasText: 'Request Extension Code' }).first();
  await dlg.waitFor({ timeout: 30_000 });
  const s = stamp().slice(-6);
  for (const [label, v] of [['Type', `QA TYPE ${s}`], ['Brand', `QA BRAND ${s}`], ['Measurement', `${s} MM`], ['Color', `QA WHITE ${s}`]]) {
    const row = dlg.locator(`xpath=.//*[normalize-space(text())="${label}"]/ancestor::tr[1]`).first();
    const box = row.locator('.ui-chkbox-box').first();
    if (!/ui-state-active/.test((await box.getAttribute('class')) ?? '')) {
      await box.click();
      await pfIdle(page);
    }
    // the text box after "Request New" becomes editable once ticked
    const inputs = row.locator('input[type=text]:not([readonly]):not([disabled])');
    await inputs.last().fill(v);
    await inputs.last().blur();
    await pfIdle(page);
  }
  await dlg.getByRole('button', { name: 'OK', exact: true }).click();
  await pfIdle(page);
  const rows = page.locator('tbody[id$="_data"] tr').filter({ hasText: `QA TYPE ${s}` });
  if (!(await rows.count())) throw new Error(`CE: the requested row was not added (${(await pageMessages(page)).join(' | ') || 'no message'})`);
  log(`CE row added: ${clean(await rows.first().innerText())}`);
  return submitRequest(ctx, 'CE', acct.username, since);
}

/** Catalogue reviewer (BPM group "Review Request"): a test account; never 660000000005 ("DO NOT USE BY MMZ"). */
export const CM_REVIEWER = process.env.QA_CM_REVIEWER ?? '250000998002';

type AsCtx = Ctx & { as: (u: string) => Promise<void> };

/** QA_CM_PROBE=1: open the reviewer task of `no` and read the Item Code Search dialog; nothing submitted. */
export async function probeReview(ctx: AsCtx, no: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await ctx.as(CM_REVIEWER);
  await openTask(page, ctx.baseURL, no, log);
  log(`review buttons: ${(await visibleTexts(page, 'button')).join(' | ')}`);
  await page.screenshot({ path: 'test-results/cm-review-1.png', fullPage: true });
  const search = page.getByRole('button', { name: 'Item Code Search' });
  if (await search.count()) {
    await search.click();
    await pfIdle(page);
    await page.waitForTimeout(2000);
    log(`search dialog: ${(await visibleTexts(page, '.ui-dialog:visible button, .ui-dialog:visible label')).join(' | ')}`);
    await page.screenshot({ path: 'test-results/cm-review-2.png', fullPage: true });
  }
  throw new Error('CM review probe (diagnosis stop: nothing submitted)');
}

/**
 * CM-002.. (CU review, catalogue officer CM_REVIEWER from the "Review Request" group task): `pick` = search an existing
 * item code (default 14111512) and add it to SEARCH AND RECOMMEND first; then press `button` (Reject needs a remark).
 * Screen "Review UNSPSC Request" probed 2026-12-02 on RNC021226-0003: Submit | Recommend To Supplier | Reject | Item
 * Code Search (opens SEARCH: Item Type, Item Code, Item Name → Search → RESULT, << Back).
 */
export async function reviewItemCode(ctx: AsCtx, no: string, button: 'Reject' | 'Recommend To Supplier' | 'Submit', pick: boolean, from = 15011): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = requestStatus(no, 'CU');
  if (before !== from) throw new Error(`${no} CU is at ${before ?? 'none'}, not ${from}`);
  await ctx.as(CM_REVIEWER);
  await openTask(page, ctx.baseURL, no, log);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
  if (pick) await pickItemCode(ctx);
  const box = page.locator('textarea:visible:enabled:not([readonly])').last();
  if (await box.count()) await box.fill(`${button} (QA automation)`);
  const msgs = await pressAndConfirm(page, button, log);
  log(`CU ${button}: ${msgs.join(' | ') || 'no message'}`);
  let st = requestStatus(no, 'CU');
  for (let i = 0; i < 24 && st === from; i++) {
    await page.waitForTimeout(5000);
    st = requestStatus(no, 'CU');
  }
  if (st === from) throw new Error(`CU ${button}: still ${from} (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${no} CU ${st}`].map(clean) };
}

/** Item Code Search → item code → Search → the result row → back on the review form with the code recommended. */
async function pickItemCode(ctx: AsCtx, code = process.env.QA_CM_UNSPSC ?? '14111512', ce = false) {
  const { page, log } = ctx;
  // CE review: the magnifier next to UNSPSC Code opens the same search (2026-12-02)
  if (ce) {
    await page.locator('xpath=//*[normalize-space(text())="UNSPSC Code"]/following::*[self::a or self::button or self::img][1]').first().click();
    await pfIdle(page);
  }
  await page.getByRole('button', { name: 'Item Code Search' }).click();
  await pfIdle(page);
  await field(page, 'Item Code').waitFor({ timeout: 30_000 });
  await field(page, 'Item Code').fill(code);
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await pfIdle(page);
  const hit = page.locator('tbody[id$="_data"] tr').filter({ hasText: code }).first();
  await hit.waitFor({ timeout: 30_000 });
  const link = hit.locator('a').first();
  await ((await link.count()) ? link : hit.locator('td').first()).click();
  await pfIdle(page);
  await page.waitForTimeout(4000);
  await pfIdle(page);
  log(`after picking ${code}: url ${new URL(page.url()).pathname}; buttons ${(await visibleTexts(page, 'button')).join(' | ')}; dialogs ${(await visibleTexts(page, '.ui-dialog:visible .ui-dialog-title')).join(' | ') || '-'}`);
  await page.screenshot({ path: 'test-results/cm-pick-after.png', fullPage: true });
  // the code's page: Extension Attribute selects (Type, Brand, Measurement, Color) → Search → RESULT row → Action
  // ("N A" in each select gives the generic row, as on the supplier's Upload Catalogue; SIT 2026-12-02)
  const menus = page.locator('div.ui-selectonemenu').filter({ visible: true });
  for (let i = 1; i < (await menus.count()); i++) {
    await menus.nth(i).click();
    const panel = page.locator('.ui-selectonemenu-panel:visible li');
    const na = panel.filter({ hasText: /^\s*N\s*\/?\s*A\s*$/ });
    await ((await na.count()) ? na.first() : panel.nth(1)).click();
    await pfIdle(page);
  }
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await pfIdle(page);
  await page.waitForTimeout(1500);
  const res = page.locator('tbody[id$="_data"] > tr').filter({ hasText: /N\s*\/?\s*A/ }).filter({ visible: true }).last();
  log(`extension result: ${clean(await res.innerText().catch(() => ''))}`);
  // Action = a green "+" icon in the last cell
  const act = res.locator('td').last().locator('a, button, img, span[onclick], [class*="icon"]').first();
  if (await act.count()) {
    await act.click();
    await pfIdle(page);
    await page.waitForTimeout(2000);
    for (const d of await page.locator('.ui-dialog:visible').all()) {
      const ok = d.getByRole('button', { name: /^(OK|Yes|Ya|Select)$/ });
      if (await ok.count()) {
        await ok.first().click();
        await pfIdle(page);
      }
    }
  }
  log(`after action: buttons ${(await visibleTexts(page, 'button')).join(' | ')}`);
  await page.screenshot({ path: 'test-results/cm-pick-action.png', fullPage: true });
  for (const d of await page.locator('.ui-dialog:visible').all()) {
    const ok = d.getByRole('button', { name: /^(OK|Yes|Ya|Select)$/ });
    if (await ok.count()) {
      await ok.first().click();
      await pfIdle(page);
    }
  }
  const back = page.getByRole('button', { name: /<< Back/ });
  if (await back.isVisible().catch(() => false) && !(await page.getByRole('button', { name: 'Recommend To Supplier' }).isVisible().catch(() => false))) {
    await back.click();
    await pfIdle(page);
  }
  const rec = page.locator('xpath=//*[normalize-space(text())="Recommended Item Code"]/ancestor::table[1]//tbody/tr').first();
  log(`recommended: ${clean((await rec.innerText().catch(() => '')) || '(none)')}`);
  if (!(await rec.innerText().catch(() => '')).includes(code)) {
    await page.screenshot({ path: 'test-results/cm-pick.png', fullPage: true });
    throw new Error(`Item code ${code} was not added to SEARCH AND RECOMMEND`);
  }
}

/** Accounts never used (other teams' named "DO NOT USE" accounts, SIT 2026-12-02). */
const NEVER = new Set(['660000000005']);

/** The officer for the open task of `no`: its claimer, else the first group member we may use (CM_REVIEWER first). */
function officerFor(no: string, activity?: string): string {
  const t = openTasks(no, activity)[0];
  if (!t) throw new Error(`${no}: no open BPM task${activity ? ` "${activity}"` : ''}`);
  if (t.claimedBy) {
    if (NEVER.has(t.claimedBy)) throw new Error(`${no}: task "${t.activity}" is claimed by ${t.claimedBy} (not ours to use)`);
    return t.claimedBy;
  }
  const pool = t.assignees.filter((u) => !NEVER.has(u));
  return pool.includes(CM_REVIEWER) ? CM_REVIEWER : pool.includes('250000998001') ? '250000998001' : (pool[0] ?? (() => { throw new Error(`${no}: no usable assignee for "${t.activity}"`); })());
}

/**
 * CM-012.. (CE tasks): the officer of the open task opens it, optionally sets every "Existing Extension" select to N A
 * (Recommend To Supplier needs a recommended extension), writes a remark and presses `button`; the status must leave
 * `from`. Screen "Review Extension Request" probed 2026-12-02 on RNE021226-0001: Submit | Recommend To Supplier | Reject.
 */
export async function extensionTask(ctx: AsCtx, no: string, button: string, from: number, existing = false): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = requestStatus(no, 'CE');
  if (before !== from) throw new Error(`${no} CE is at ${before ?? 'none'}, not ${from}`);
  const officer = officerFor(no);
  await ctx.as(officer);
  await openTask(page, ctx.baseURL, no, log);
  await page.getByRole('button', { name: button, exact: true }).first().waitFor({ timeout: 60_000 });
  if (existing) {
    const menus = page.locator('xpath=//*[normalize-space(text())="Existing Extension"]/ancestor::table[1]//div[contains(@class,"ui-selectonemenu")]');
    // Recommend stays disabled with N A (SIT 2026-12-02): pick a real existing value (the first after Select One / N A)
    const picked: string[] = [];
    for (let i = 0; i < (await menus.count()); i++) {
      if (!(await menus.nth(i).isVisible())) continue;
      await menus.nth(i).click();
      const items = page.locator('.ui-selectonemenu-panel:visible li');
      const texts = (await items.allInnerTexts()).map(clean);
      const k = texts.findIndex((t) => t && !/select one|^N\s*\/?\s*A$/i.test(t));
      await items.nth(k >= 0 ? k : texts.length - 1).click();
      await pfIdle(page);
      picked.push(texts[k] ?? '?');
    }
    // still disabled with every existing value chosen (SIT 2026-12-02): clear the supplier's new values (recommend =
    // use the existing ones instead)
    const rec = page.getByRole('button', { name: 'Recommend To Supplier' });
    if (!(await rec.isEnabled())) {
      const inputs = page.locator('xpath=//*[normalize-space(text())="Supplier Input"]/ancestor::table[1]//input[@type="text"]');
      for (let i = 0; i < (await inputs.count()); i++) {
        const f = inputs.nth(i);
        if (!(await f.isVisible()) || !(await f.isEditable())) continue;
        await f.fill('');
        await f.blur();
        await pfIdle(page);
      }
      log(`supplier inputs cleared; Recommend enabled: ${await rec.isEnabled()}`);
    }
    if (!(await rec.isEnabled())) {
      const code = (await page.locator('xpath=//*[normalize-space(text())="UNSPSC Code"]/following::input[1]').first().inputValue()).trim();
      await pickItemCode(ctx, code, true);
    }
    log(`existing extension: ${picked.join(' | ')}; Recommend enabled: ${await page.getByRole('button', { name: 'Recommend To Supplier' }).isEnabled()}`);
  }
  const box = page.locator('textarea:visible:enabled:not([readonly])').last();
  if (await box.count()) await box.fill(`${button} (QA automation)`);
  const msgs = await pressAndConfirm(page, button, log);
  log(`CE ${button}: ${msgs.join(' | ') || 'no message'}`);
  let st = requestStatus(no, 'CE');
  for (let i = 0; i < 24 && st === from; i++) {
    await page.waitForTimeout(5000);
    st = requestStatus(no, 'CE');
  }
  if (st === from) throw new Error(`CE ${button}: still ${from} (${msgs.join(' | ') || 'no message'}; ${(await pageMessages(page)).join(' | ')})`);
  return { messages: [...msgs, `${no} CE ${st}`].map(clean) };
}

/**
 * CM-006 (CU 15014 → 15015, Codification Administrator, task "Create Temporary Code"): CREATE UNSPSC CODE with the
 * existing segment 14000000 / family 14110000 / class 14111500 and a NEW commodity (first free 14111590..99, titles
 * "QA …") → Submit. Creates catalogue master data: allowed by the user 2026-12-02 ("teruskan"). Probed on RNC021226-0006.
 */
export async function createTemporaryCode(ctx: AsCtx, no: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const before = requestStatus(no, 'CU');
  if (before !== 15014 && before !== 15016) throw new Error(`${no} CU is at ${before ?? 'none'}, not 15014/15016`);
  const used = new Set(sitQuery(`select unspsc_code from ngep_sit.cm_unspsc where unspsc_code between '14111590' and '14111599'`).map((r) => r[0]));
  const code = ['14111590', '14111591', '14111592', '14111593', '14111594', '14111595', '14111596', '14111597', '14111598', '14111599'].find((c) => !used.has(c));
  if (!code) throw new Error('no free commodity code in 14111590..99');
  await ctx.as(officerFor(no));
  await openTask(page, ctx.baseURL, no, log);
  await page.getByRole('button', { name: 'Submit', exact: true }).first().waitFor({ timeout: 60_000 });
  const levels: [string, string, string, string][] = [
    ['Segment', '14000000', 'BAHAN DAN PRODUK BERASASKAN KERTAS', 'PAPER MATERIALS AND PRODUCTS'],
    ['Family', '14110000', 'PRODUK BERASASKAN KERTAS', 'PAPER PRODUCTS'],
    ['Class', '14111500', 'KERTAS PERCETAKAN DAN KERTAS TULIS', 'PRINTING AND WRITING PAPER'],
    ['Commodity', code, `QA KERTAS UJIAN ${code}`, `QA TEST PAPER ${code}`],
  ];
  for (const [label, c, bm, en] of levels) {
    if (label !== 'Commodity') { void bm; void en; }
    const row = page.locator(`xpath=//td[normalize-space()="${label}"]/ancestor::tr[1]`).first();
    const inputs = row.locator('input[type=text]');
    if (label !== 'Commodity') {
      // an existing level must come from its lookup (typing it: "14000000 Code is existing record", SIT 2026-12-02)
      if (!(await inputs.nth(0).inputValue()).trim() || !(await inputs.nth(1).inputValue()).trim()) {
        await inputs.nth(0).fill('');
        await row.locator('a, button, img, span[onclick]').filter({ visible: true }).first().click();
        await pfIdle(page);
        const dlg = page.locator('.ui-dialog:visible').last();
        await dlg.waitFor({ timeout: 20_000 });
        await page.waitForTimeout(1000);
        log(`${label} lookup: ${clean((await dlg.innerText()).slice(0, 200))}`);
        const box = dlg.locator('input[type=text]:visible').first();
        if (await box.count()) {
          await box.fill(c);
          const search = dlg.getByRole('button', { name: /Search|Cari/ });
          if (await search.count()) await search.first().click();
          else await box.press('Enter');
          await pfIdle(page);
          await page.waitForTimeout(1000);
        }
        const hit = dlg.locator('tbody tr').filter({ hasText: c }).first();
        await hit.waitFor({ timeout: 20_000 });
        const a = hit.locator('a').first();
        await ((await a.count()) ? a : hit.locator('td').first()).click();
        await pfIdle(page);
        const sel = dlg.getByRole('button', { name: /^(Select|OK|Pilih)$/ });
        if (await dlg.isVisible().catch(() => false) && (await sel.count())) {
          await sel.first().click();
          await pfIdle(page);
        }
        await page.waitForTimeout(800);
      }
    } else if (!(await inputs.nth(0).inputValue()).trim()) {
      await inputs.nth(0).fill(c);
      await inputs.nth(0).blur();
      await pfIdle(page);
      await page.waitForTimeout(800);
    }
    for (const [i, v] of [[1, bm], [2, en], [3, `QA automation (${no})`]] as [number, string][]) {
      const f = inputs.nth(i);
      if ((await f.count()) && (await f.isEditable()) && !(await f.inputValue()).trim()) await f.fill(v);
    }
    log(`${label}: ${(await Promise.all([0, 1, 2].map((i) => inputs.nth(i).inputValue().catch(() => '')))).join(' / ')}`);
  }
  const box = page.locator('textarea:visible:enabled:not([readonly])').last();
  if (await box.count()) await box.fill('Temporary item code created (QA automation)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  log(`CU create code: ${msgs.join(' | ') || 'no message'}`);
  if (msgs.some((m) => /ERR-/.test(m))) throw new Error(`CU create code: ${msgs.join(' | ')}`);
  let st = requestStatus(no, 'CU');
  for (let i = 0; i < 24 && st === before; i++) {
    await page.waitForTimeout(5000);
    st = requestStatus(no, 'CU');
  }
  if (st === before) throw new Error(`CU create code: still ${before} (${msgs.join(' | ') || 'no message'})`);
  return { messages: [...msgs, `${no} CU ${st} (code ${code})`].map(clean) };
}

/**
 * CM-007 / CM-017 (supplier): the result notification task of a code request ("Item code recommendation notification",
 * "Publish Result Notification") → its acknowledge button. While such a task is open the supplier's Overview lands on
 * the Task List (SIT 2026-12-02), so it is cleared before new requests.
 */
export async function ackNotification(ctx: Ctx, no: string, wf: 'CU' | 'CE'): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await supplierLogin(ctx);
  const before = requestStatus(no, wf);
  await openTask(page, ctx.baseURL, no, log);
  await page.waitForTimeout(2000);
  const buttons = await visibleTexts(page, 'button');
  log(`notification buttons: ${buttons.join(' | ')}`);
  await page.screenshot({ path: 'test-results/cm-notification.png', fullPage: true });
  const name = buttons.find((b) => /^(Finish|Acknowledge|Acknowledgement|Submit|OK|Confirm|Complete|Close)$/i.test(b));
  if (!name) throw new Error(`${no}: no acknowledge button (buttons: ${buttons.join(' | ')})`);
  const msgs = await pressAndConfirm(page, name, log);
  log(`${wf} ${name}: ${msgs.join(' | ') || 'no message'}`);
  await page.waitForTimeout(5000);
  const open = openTasks(no).filter((t) => /Notification/i.test(t.activity));
  return { messages: [...msgs, `${no} ${wf} ${requestStatus(no, wf) ?? '?'} (was ${before ?? '?'}); notification task ${open.length ? 'still open' : 'closed'}`].map(clean) };
}

/** Current status of a code request (CU or CE). */
export function requestStatus(no: string, wf: 'CU' | 'CE'): number | undefined {
  return currentStatus(`RC:${wf}`, no)?.statusId;
}

/** Our supplier's newest code request of a type, after `since` (YYYY-MM-DD HH24:MI:SS). */
export function newestRequest(supplierLogin: string, wf: 'CU' | 'CE', since: string): string | undefined {
  return sitQuery(`select r.doc_no from ngep_sit.cm_request_code r join ngep_sit.pm_user u on u.user_id = r.created_by
    where u.login_id = '${supplierLogin.replace(/'/g, '')}' and r.doc_no like '${wf === 'CU' ? 'RNC' : 'RNE'}%'
    and r.created_date >= to_date('${since}', 'YYYY-MM-DD HH24:MI:SS') order by r.created_date desc`)[0]?.[0];
}

export { pageMessages };
