import { expect, type Locator, type Page } from '@playwright/test';
import type { EnvConfig } from '../../../config/environments';
import { clickAndSettle, waitForAjaxIdle } from '../../primefaces';

/**
 * Supplier view of the Notice Board: search a QT, Check Qualification, open its invitation in Notifications.
 * READ-ONLY by design: nothing here opens "prepare / update the proposal" or submits anything. (Opening an
 * invitation marks that message as read.)
 */
export type Lang = 'EN' | 'BM';

const TEXT = {
  EN: { code: 'en_US', menu: 'Notice Board', content: /^Content$/, search: /^Search$/, qualified: /you are Qualified to participate/, disqualified: /you are Disqualified/ },
  BM: { code: 'ms_MY', menu: 'Papan Kenyataan', content: /^Kandungan$/, search: /^Cari$/, qualified: /anda Layak untuk menyertai/, disqualified: /anda Tidak Layak/ },
} as const;

export interface Qualification {
  title: string;
  /** Text of each criteria row and its icon. */
  criteria: { text: string; icon: 'tick' | 'cross' | 'none' }[];
  message: string;
  result: 'Qualified' | 'Disqualified' | 'unknown';
  hasProposalLink: boolean;
}

/** Any portal announcement (UAT shows other titles than SIT's TERKINI): it covers the menu until OK is pressed. */
async function closeAnyAnnouncement(page: Page) {
  const ok = page.locator('.yui3-widget-modal:visible').getByRole('button', { name: 'OK', exact: true }).first();
  if (await ok.isVisible().catch(() => false)) await clickAndSettle(ok);
}

export async function setLanguage(page: Page, env: EnvConfig, lang: Lang) {
  await page.goto(`${env.baseURL}/web/epapp/dashboard`);
  await waitForAjaxIdle(page);
  await closeAnyAnnouncement(page);
  const select = page.locator('#_82_languageId');
  if ((await select.inputValue()) !== TEXT[lang].code) {
    await select.selectOption(TEXT[lang].code);
    await expect(page.getByRole('menuitem', { name: TEXT[lang].menu })).toBeVisible({ timeout: 60_000 });
    await waitForAjaxIdle(page);
    await closeAnyAnnouncement(page);
  }
}

export async function checkQualification(page: Page, lang: Lang, qtNo: string): Promise<Qualification> {
  await page.getByRole('menuitem', { name: TEXT[lang].menu }).click();
  const rows = page.locator('[id*="nbsearchresults_data"] tr[data-ri]');
  await rows.first().waitFor({ timeout: 60_000 });
  // Quotation / Tender No. is the first box of the search form in both languages (its id is generated).
  await page.locator('input[type="text"][id^="_scNoticeBoard_WAR_NGePportlet_:form"]:visible').first().fill(qtNo);
  await clickAndSettle(page.locator('[id$=":nbSearchButton"]'));
  await expect(rows, `the search for ${qtNo} must find exactly one record`).toHaveCount(1);
  await rows.first().locator('[id*="chkQualIcon"]').click();
  await page.locator('[id*="nbCheckSupplierQualification"]').click();
  const message = page.getByText(/Base on checking as of today|Berdasarkan semakan hingga hari ini/).first();
  await message.waitFor({ timeout: 60_000 });
  await waitForAjaxIdle(page);
  await expect(page.locator('td.header-info-text').filter({ hasText: /^\s*QT\d+\s*$/ }), 'record on the result page').toHaveText(qtNo);

  const body = await page.locator('body').innerText();
  const text = body.match(/(?:Base on checking|Berdasarkan semakan).*/)?.[0].trim() ?? '';
  const criteria = await criteriaRows(page).evaluateAll((trs) =>
    trs.map((tr) => {
      const src = tr.querySelector('img[id*="supplierQulification"]')?.getAttribute('src') ?? ''; // (sic) the application's id
      const icon = src.includes('tick') ? 'tick' : src.includes('cancel') ? 'cross' : 'none';
      return { text: (tr as HTMLElement).innerText.replace(/\s+/g, ' ').trim(), icon } as Qualification['criteria'][number];
    }),
  );
  return {
    title: body.match(/(?:Procurement Title|Tajuk Perolehan)\s+(.+)/)?.[1].trim() ?? '',
    criteria,
    message: text,
    result: TEXT[lang].disqualified.test(text) ? 'Disqualified' : TEXT[lang].qualified.test(text) ? 'Qualified' : 'unknown',
    hasProposalLink: (await page.getByRole('link', { name: /prepare \/ update the proposal|sediakan \/ kemaskini cadangan tawaran/ }).count()) > 0,
  };
}

export const criteriaRows = (page: Page): Locator => page.locator('tr').filter({ has: page.locator(':scope > td img[id*="supplierQulification"]') });

/** Opens the invitation of `qtNo`; returns its subject, or undefined when there is none (nothing is opened then). */
export async function openInvitation(page: Page, lang: Lang, qtNo: string): Promise<string | undefined> {
  await page.locator('[id$="_userNotifications"]').getByRole('link').click();
  const form = '_pmNotifications_WAR_NGePportlet_:form';
  await waitForAjaxIdle(page);
  // A click before the widget is ready does nothing, so open the list again until the option shows.
  const option = page.locator('li:visible').filter({ hasText: TEXT[lang].content }).first();
  await expect(async () => {
    if (!(await option.isVisible())) await page.locator(`[id="${form}:searchItem"]`).click({ timeout: 5_000 });
    await expect(option).toBeVisible({ timeout: 2_000 });
  }).toPass({ timeout: 30_000 });
  await clickAndSettle(option);
  const box = page.locator(`[id="${form}:searchValue"]`);
  await box.fill(qtNo);
  await clickAndSettle(page.getByRole('button', { name: TEXT[lang].search }).first());
  // Choosing the search type redraws the box: if the text was lost the list is NOT filtered, and the first
  // message would be somebody else's document (happened 2026-12-16).
  await expect(box, 'search text kept').toHaveValue(qtNo);
  const links = page.locator('[id*="btnNotifyLink"]');
  const match = links.filter({ hasText: qtNo });
  if (!(await match.count())) return undefined;
  const subject = (await match.first().innerText()).trim();
  await clickAndSettle(match.first());
  await expect(page.locator('[id*="pnldetail"]').first()).toContainText(qtNo);
  return subject;
}
