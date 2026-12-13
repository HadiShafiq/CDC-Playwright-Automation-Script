import type { ModuleCtx } from '../index';
import path from 'node:path';
import { dialogUpload } from '../ct/amendment';
import { pageMessages, pfIdle, pressAndConfirm } from '../qt/pf';

const SUPPORTING_PDF = path.resolve(__dirname, '..', '..', '..', 'fixtures', 'files', 'File_pdf_for_testing.pdf');

/**
 * Cancel a PR LOA (SQ > RN > LOA, flow dloa-from-dp-rn) from Direct Purchase Maintenance (UI backlog 2026-12-13).
 * SIT facts: the row shows an "Option" button only while the LOA is at 62500/62501/62502 (none at 62506), and its menu
 * has "Cancel" (read on LA260000000004148, 62501). Every PR LOA ever cancelled on SIT went 62521 Pending Cancellation
 * (task "Approve Cancellation" to the LOA approver); a Manual (NG) LOA draft goes straight to 62509 instead.
 *
 * Option > Cancel opens the "Letter Of Acceptance" request page (LA260000000004378, 2026-12-13): Type of Request "Letter of
 * Acceptance Cancellation", Approver Name (preselected), Remarks, Attach File(s), buttons << Back | Cancel (= confirm). The menu
 * item is disabled for anyone but the LOA's Prepared By officer (881204115188 saw it greyed): run with --officer <preparer>.
 *
 * QA_LA_PROBE=1: clicks Option > Cancel, reports the dialog/page it opens (fields, buttons), then leaves WITHOUT confirming.
 */
export async function laMaintenanceCancel(ctx: ModuleCtx, la: string, remark = 'Cancelled (QA automation, UI backlog 62521)'): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await page.goto(`${ctx.baseURL}/web/epapp/direct-purchase-maintenance`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  // the Document No. label has no "for" on this screen: the input is in the next cell
  await page.locator('td:has(label:text-is("Document No.")) + td input').first().fill(la);
  await page.getByRole('button', { name: /^(Search|Cari)$/ }).first().click();
  await pfIdle(page);
  const row = page.locator('tbody[id$="_data"] tr', { hasText: la }).first();
  await row.waitFor({ state: 'visible', timeout: 30_000 });
  const option = row.locator('button, a').filter({ hasText: /Option/i }).first();
  if (!(await option.count())) {
    const text = (await row.innerText()).replace(/\s+/g, ' ');
    throw new Error(`${la}: no Option button on Direct Purchase Maintenance (status not 62500/62501/62502?): ${text}`);
  }
  await option.click();
  const cancel = page.locator('.ui-menu:visible a, .ui-tieredmenu:visible a, .ui-slidemenu:visible a', { hasText: /^\s*(Cancel|Batal)\s*$/ }).first();
  await cancel.waitFor({ state: 'visible', timeout: 10_000 });
  if (await cancel.evaluate((a) => a.classList.contains('ui-state-disabled') || !!a.closest('.ui-state-disabled'))) throw new Error(`${la}: Option > Cancel is disabled for this user (only the LOA's Prepared By officer can cancel); nothing pressed`);
  await cancel.click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  const what = await page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetWidth && getComputedStyle(e as HTMLElement).visibility !== 'hidden';
    const dlg = [...document.querySelectorAll('.ui-dialog')].filter((d) => vis(d) && d.getAttribute('aria-hidden') !== 'true');
    const scope: ParentNode = dlg[0] ?? document;
    return {
      url: location.pathname,
      dialog: dlg.map((d) => (d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 300)),
      buttons: [...scope.querySelectorAll('button')].filter(vis).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean),
      boxes: [...scope.querySelectorAll('textarea, input[type=text]')].filter(vis).map((b) => `${(b as HTMLElement).id.split(':').pop()}${(b as HTMLInputElement).readOnly ? '(ro)' : ''}`),
    };
  });
  log(`${la} after Option > Cancel: ${JSON.stringify(what)}`);
  await ctx.evidence.capture('Option > Cancel', { step: `Cancel ${la}`, actual: JSON.stringify(what).slice(0, 200), page }).catch(() => {});
  if (process.env.QA_LA_PROBE === '1') throw new Error(`PROBE (QA_LA_PROBE=1): Option > Cancel opened on ${la}; nothing confirmed. ${JSON.stringify(what)}`);
  // reason / remark: every empty editable textarea of the dialog (or page)
  const scope = page.locator('.ui-dialog[aria-hidden="false"]').first();
  const boxes = ((await scope.count()) ? scope : page.locator('body')).locator('textarea:visible:not([readonly]):not([disabled])');
  for (let i = 0; i < (await boxes.count()); i++) if (!(await boxes.nth(i).inputValue()).trim()) await boxes.nth(i).fill(remark);
  // Supporting Document is mandatory (ERR-100022 "Attachment is mandatory.", LA260000000004378 2026-12-13)
  await dialogUpload(page, '', SUPPORTING_PDF, log, page.getByRole('button', { name: 'Attach File(s)' }).first());
  await pfIdle(page);
  const go = what.buttons.find((b) => /^(Cancel|Batal|Submit|Hantar)$/i.test(b));
  if (!go) throw new Error(`${la}: no confirm button after Option > Cancel (nothing confirmed). Buttons: ${what.buttons.join(' | ')}`);
  const msgs = await pressAndConfirm(page, go, log);
  msgs.push(...(await pageMessages(page)));
  if (!msgs.some((m) => /success|cancel|batal/i.test(m))) throw new Error(`Cancel of ${la} not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: [...new Set(msgs)] };
}
