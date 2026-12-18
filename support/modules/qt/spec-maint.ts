import { pageMessages, pfIdle, pressAndConfirm } from './pf';
import type { StageCtx } from './stages';

/**
 * Specification Maintenance (SE) on a QT that is past its specification sign-off (e.g. 60005): the Specification
 * Committee secretary searches the QT, opens it with the row's pencil and submits it → SE 63551, one "Endorse Scoring"
 * task per member (recipe proven with tests/tools/qt-maint on QT260000000004712, 2026-12-07).
 */
export async function submitSpecMaintenance(ctx: StageCtx, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await page.goto(`${ctx.baseURL}/web/epapp/specification-maintenance`);
  await pfIdle(page);
  // the search box has no label element: the first text input after "… Document No."
  await page.locator('xpath=//*[contains(normalize-space(text()),"Document No.")]/following::input[@type="text"][1]').first().fill(qt);
  await page.getByRole('button', { name: 'Search', exact: true }).first().click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  const row = page.locator('tbody tr').filter({ hasText: qt }).last();
  await row.waitFor({ timeout: 30_000 });
  await row.locator('img[title*="update" i], img[title*="pencil" i]').first().click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  if (!(await page.locator('body').innerText()).includes(qt)) throw new Error(`Specification Maintenance opened another document than ${qt} (nothing submitted)`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  const all = [...new Set([...msgs, ...(await pageMessages(page))])];
  if (!all.some((m) => /success|submitted/i.test(m))) throw new Error(`Specification Maintenance submit: ${all.join(' | ') || 'no message'}`);
  return { messages: all };
}
