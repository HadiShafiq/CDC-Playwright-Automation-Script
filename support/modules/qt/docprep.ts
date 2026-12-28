import type { Page } from '@playwright/test';
import { sitQuery } from '../../core/sit-db';
import { clickButton, openTab, pageMessages, pfIdle, pfSelect, pressAndConfirm, settledEval } from './pf';
import { addCategory, addCommitteeMember, QT_SIT, selectApprover, type StageCtx } from './stages';
import { openTask } from './tasklist';

/**
 * QT-007 (60004 → 60030 BPK / 60005): desk officer prepares the documents for publishing and submits.
 * QT-008 (60030 → 60005): BPK approver claims, decides Approve per row, submits.
 * Ported from ngep-runner stages/docprep.mjs and stages/bpk.mjs.
 */
const ROLES = [/^Chair/i, /^Secret/i, /^Member/i, /^Member/i];

async function setPublishDate(page: Page, inDays = 1) {
  await openTab(page, 'Publishing Detail');
  const input = page.locator('[id$=":noticePublish_input"]');
  if ((await input.inputValue()).trim()) return `publish date already ${await input.inputValue()}`;
  const target = new Date(Date.now() + inDays * 86400000);
  await input.locator('xpath=following-sibling::button[contains(@class, "ui-datepicker-trigger")]').click();
  const picker = page.locator('#ui-datepicker-div');
  await picker.waitFor({ state: 'visible' });
  for (let i = 0; i < 12; i++) {
    const [mon, yr] = (await picker.locator('.ui-datepicker-title').innerText()).trim().split(/\s+/);
    const shown = new Date(`${mon} 1, ${yr}`);
    if (shown.getFullYear() === target.getFullYear() && shown.getMonth() === target.getMonth()) break;
    await picker.locator('.ui-datepicker-next').click();
  }
  const days = picker.locator('td:not(.ui-datepicker-other-month):not(.ui-datepicker-unselectable):not(.ui-state-disabled) a');
  let picked = false;
  for (let i = 0; i < (await days.count()); i++) {
    if (Number((await days.nth(i).innerText()).trim()) >= target.getDate()) {
      await days.nth(i).click();
      picked = true;
      break;
    }
  }
  if (!picked) throw new Error(`No selectable publish date on or after ${target.toDateString()}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  return `publish ${await input.inputValue()}, closing ${await page.locator('[id$=":closingDate"]').inputValue()} ${await page.locator('[id$=":closingTime"]').inputValue()}`;
}

async function setProposalValidity(page: Page, days: string) {
  await openTab(page, 'Quotation / Tender Details');
  const box = page.locator('[id$=":proposalvalidity"]');
  if (!(await box.count())) throw new Error('Proposal Validity field not found');
  if ((await box.inputValue()).replace(/_/g, '').trim()) return `validity already ${await box.inputValue()}`;
  const enter = async (v: string) => {
    await box.click();
    await box.fill('');
    await box.pressSequentially(v, { delay: 60 });
    await box.blur();
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
  };
  await enter(days);
  const msgs = await pageMessages(page);
  const max = msgs.join(' ').match(/ERR-760044[^\d]*?(\d+)|(\d+)[^\d]*ERR-760044/);
  if (max) await enter(max[1] || max[2]); // capped by rule QTPVD: use the stated maximum
  // the input mask sometimes drops a typed key ("90" saved as "9"): a validity under the QTPVD minimum (90 days) makes
  // SIT require BPK approval (QT260000000004687-4690, 4702, 4709, 4711 on 2026-12-04..06), so check and retype once
  else if ((await box.inputValue()).replace(/_/g, '').trim() !== days) await enter(days);
  const got = (await box.inputValue()).replace(/_/g, '').trim();
  if (!max && got !== days) throw new Error(`Proposal Validity is "${got}", expected ${days}`);
  return `validity ${(await box.inputValue()).replace(/_/g, '')} days`;
}

async function setQualificationScope(page: Page, categoryCode: string, openForWanted: string | RegExp = 'All', localityCoverage = 'State') {
  await openTab(page, 'Supplier Qualification Criteria');
  const out: string[] = [];
  const codes = () =>
    page.evaluate(() => {
      const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && !x.closest('.ui-dialog') && /Category Code/.test(x.tHead?.innerText || ''));
      return t ? [...t.tBodies[0].rows].map((r) => (r.cells[1] as HTMLElement | undefined)?.innerText.trim() ?? '').filter((c) => /^\d{6}$/.test(c)) : [];
    });
  if (!(await codes()).includes(categoryCode)) {
    await addCategory(page, categoryCode);
    out.push(`category ${categoryCode} added`);
  }
  const others = (await codes()).filter((c) => c !== categoryCode);
  if (others.length) {
    const table = page.locator('xpath=//table[thead//*[normalize-space()="Category Code"]]').first();
    for (const c of others) {
      await table.locator('tbody tr', { hasText: c }).first().locator('.ui-chkbox-box').first().click({ force: true });
      await pfIdle(page);
    }
    await page.evaluate(() => {
      document.querySelectorAll('[data-pw-target]').forEach((e) => e.removeAttribute('data-pw-target'));
      const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && !x.closest('.ui-dialog') && /Category Code/.test(x.tHead?.innerText || ''))!;
      [...document.querySelectorAll('button')].find((x) => (x as HTMLElement).offsetWidth && (x as HTMLElement).innerText.trim() === 'Delete' && !(x as HTMLButtonElement).disabled && t.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING)?.setAttribute('data-pw-target', '1');
    });
    await page.locator('[data-pw-target="1"]').click();
    await pfIdle(page);
    await page.locator('.ui-dialog:not([aria-hidden="true"]) button', { hasText: /^\s*Yes\s*$/ }).first().click();
    await pfIdle(page);
    out.push(`removed ${others.join(', ')}`);
  }
  // "Open For" decides BPK: All (SC_QT.OPEN_FOR = A) needs BPK approval (60030); the no-BPK path (QT260000000004373,
  // 60004 → 60005) has OPEN_FOR = B. A RegExp picks the option by label (read from the row) or fails listing them.
  const openForLabels = await page.evaluate(() => [...document.querySelectorAll('tr')].filter((tr) => /Open For/.test((tr as HTMLElement).innerText) && tr.querySelector('input[type=radio]')).flatMap((tr) => [...tr.querySelectorAll('label')].map((l) => (l as HTMLElement).innerText.trim()).filter(Boolean)).slice(0, 12));
  const openFor = typeof openForWanted === 'string' ? openForWanted : openForLabels.find((l) => openForWanted.test(l));
  if (!openFor) throw new Error(`No "Open For" option matching ${openForWanted} (options: ${openForLabels.join(' | ')})`);
  const checked = await page.evaluate(() => [...document.querySelectorAll('input[type=radio]')].filter((r) => (r as HTMLInputElement).checked && /Open For/.test((r.closest('tr') as HTMLElement | null)?.innerText || '')).map((r) => (r.closest('td') as HTMLElement | null)?.innerText.trim() || '')[0] || '');
  if (!checked.includes(openFor)) {
    await page.locator(`xpath=//tr[.//*[contains(normalize-space(), "Open For")]]//label[normalize-space()="${openFor}"]`).first().click();
    await pfIdle(page);
    await page.waitForTimeout(800);
    const warn = await page.evaluate(() => {
      const d = document.querySelector('[id$=":doEditdlg"]') as HTMLElement | null;
      return d && d.offsetWidth && d.getAttribute('aria-hidden') !== 'true' ? d.id : null;
    });
    if (warn) await clickButton(page, 'Yes', { inDialog: warn });
    out.push(`open for ${openFor}`);
  }
  const loc = await page.evaluate(() => {
    const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && /Location/.test(x.tHead?.innerText || ''));
    return !!t && !/No records found/.test((t.tBodies[0] as HTMLElement).innerText);
  });
  const hasLocality = await page.locator('[id$=":locLevels_input"]').count();
  if (!loc && hasLocality) {
    const id = await page.evaluate(() => (document.querySelector('[id$=":locLevels_input"]') as HTMLElement).id.replace(/_input$/, ''));
    await pfSelect(page, id, localityCoverage);
    await page.evaluate(() => {
      document.querySelectorAll('[data-pw-target]').forEach((e) => e.removeAttribute('data-pw-target'));
      const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && /Location/.test(x.tHead?.innerText || ''))!;
      [...document.querySelectorAll('button')].find((x) => (x as HTMLElement).offsetWidth && (x as HTMLElement).innerText.trim() === 'Add' && t.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING)!.setAttribute('data-pw-target', '1');
    });
    await page.locator('[data-pw-target="1"]').click();
    await pfIdle(page);
    const dlg = await page.evaluate(() => (document.querySelector('[id$=":popupCheckAll_input"]') as HTMLElement).closest('.ui-dialog')!.id);
    await page.locator(`[id="${dlg}"] [id$=":popupCheckAll"] .ui-chkbox-box`).click({ force: true });
    await pfIdle(page);
    await clickButton(page, 'OK', { inDialog: dlg });
    out.push(`locality ${localityCoverage}, all locations`);
  } else if (!loc) out.push('no locality coverage on this QT');
  await clickButton(page, 'Save');
  await page.waitForTimeout(1000);
  out.push(`save: ${(await pageMessages(page)).join(' ')}`);
  return out.join(', ');
}

async function ensureContactPerson(page: Page) {
  await openTab(page, 'Publishing Detail');
  const rows = await page.evaluate(() => {
    const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && /Telephone No/.test(x.tHead?.innerText || ''));
    return t ? [...t.tBodies[0].rows].map((r) => [...r.querySelectorAll('input[type=text]')].map((i) => (i as HTMLInputElement).value).join('|')) : [];
  });
  if (rows.some((r) => r.split('|')[0].trim())) return 'contact person present';
  await page.evaluate(() => {
    document.querySelectorAll('[data-pw-target]').forEach((e) => e.removeAttribute('data-pw-target'));
    const t = [...document.querySelectorAll('table')].find((x) => (x as HTMLElement).offsetWidth && /Telephone No/.test(x.tHead?.innerText || ''));
    if (!t) return;
    [...document.querySelectorAll('button')].find((x) => (x as HTMLElement).offsetWidth && (x as HTMLElement).innerText.trim() === 'Add' && t.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING)?.setAttribute('data-pw-target', '1');
  });
  if (await page.locator('[data-pw-target="1"]').count()) {
    await page.locator('[data-pw-target="1"]').click();
    await pfIdle(page);
  }
  return 'contact person row added';
}

export async function prepareDocuments(ctx: StageCtx, qt: string, { openFor = 'All' as string | RegExp } = {}): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  const tier = sitQuery(`select evaluation_type from ngep_sit.sc_qt where qt_no = '${qt}'`)[0]?.[0];
  await openTask(page, ctx.baseURL, qt, log);
  await openTab(page, 'Committee Appointment');
  const labels = await page.evaluate(() => [...document.querySelectorAll('li.ui-tabmenuitem')].filter((li) => (li as HTMLElement).offsetWidth).map((li) => (li as HTMLElement).innerText.trim()));
  const find = (re: RegExp) => {
    const hit = labels.find((l) => re.test(l) && /Committee/i.test(l));
    if (!hit) throw new Error(`No committee tab matching ${re}; tabs shown: ${labels.join(' | ')}`);
    return hit;
  };
  const tabs: [string, string][] = String(tier) === '2' ? [[find(/Opening/i), 'OC'], [find(/Technical/i), 'TEC'], [find(/Financial/i), 'FEC']] : [['Evaluation Committee', 'EC']];
  for (const [tab, key] of tabs) for (const [i, ic] of QT_SIT.committees[key].entries()) log(`${tab}: ${await addCommitteeMember(page, ic, ROLES[i], tab)}`);
  log(`publication approver: ${await selectApprover(page, QT_SIT.publicationApprover, 'Publication Approval', QT_SIT.users.PUBLICATION_APPROVER)}`);
  log(`validity: ${await setProposalValidity(page, '90')}`);
  log(`scope: ${await setQualificationScope(page, QT_SIT.categoryCode, openFor)}`);
  // QA_PUBLISH_DAYS (WIP 017, 2026-12-24): a later publish date keeps the QT at 60007 Pending Notice Publishing longer (the
  // SIT scheduler publishes at the date: QT260000000004903 went 60007 → 60009 the next day)
  log(`schedule: ${await setPublishDate(page, Number(process.env.QA_PUBLISH_DAYS ?? 1))}`);
  log(`contact: ${await ensureContactPerson(page)}`);
  // WIP 019 (pack V4): Site Visit = Yes → a Briefing / Site Visit row (QT 60008 after publishing). QA_BRIEFING_DAYS (user
  // 2026-12-28): with a later publish date the briefing goes after it too
  if (process.env.QA_QT_BRIEFING === '1') log(await addBriefing(page, Number(process.env.QA_BRIEFING_DAYS ?? 3)));
  await clickButton(page, 'Save');
  await page.waitForTimeout(1000);
  log(`save: ${(await pageMessages(page)).join(' | ')}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Document submit not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: msgs };
}

/** BPK decision on every document row: Approve (QT-008) or a revision decision (QT-108, /Revis|Kaji Semula/). */
export async function bpkApprove(ctx: StageCtx, qt: string, decision: RegExp = /^Approve/i): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  const claim = page.getByRole('button', { name: 'Claim', exact: true });
  await claim.or(page.getByRole('button', { name: 'Submit', exact: true })).first().waitFor({ timeout: 30000 });
  if (await claim.isVisible()) {
    await claim.click();
    await page.getByRole('button', { name: 'Submit', exact: true }).waitFor({ timeout: 30000 });
    await page.waitForTimeout(3000);
    await pfIdle(page);
  }
  const sels = await settledEval(page, () => [...document.querySelectorAll('select')].filter((s) => /Decision/.test((s.closest('table') as HTMLTableElement | null)?.tHead?.innerText || '')).map((s) => ({ id: s.id.replace(/_input$/, ''), opts: [...s.options].map((o) => o.text.trim()) })), undefined);
  for (const s of sels) {
    const opt = s.opts.find((o) => decision.test(o));
    if (!opt) throw new Error(`No decision matching ${decision} offered: ${s.opts.join(' | ')}`);
    await pfSelect(page, s.id, opt);
  }
  await page.waitForTimeout(2000);
  await settledEval(page, (r: string) => document.querySelectorAll('textarea').forEach((t) => {
    if ((t as HTMLElement).offsetWidth && !t.disabled && !t.value) {
      t.value = r;
      t.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }), /Approve/i.test(decision.source) ? 'Approved (QA automation)' : 'Please revise (QA automation)');
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|approved|submitted|revis/i.test(m))) throw new Error(`BPK submit: ${msgs.join(' | ') || 'no message'}`);
  return { messages: msgs };
}

/** Pick a date in an open PrimeFaces calendar (#ui-datepicker-div): the first selectable day on or after the target. */
async function pickCalendarDay(page: Page, target: Date) {
  const picker = page.locator('#ui-datepicker-div');
  await picker.waitFor({ state: 'visible' });
  for (let i = 0; i < 12; i++) {
    const [mon, yr] = (await picker.locator('.ui-datepicker-title').innerText()).trim().split(/\s+/);
    const shown = new Date(`${mon} 1, ${yr}`);
    if (shown.getFullYear() > target.getFullYear() || (shown.getFullYear() === target.getFullYear() && shown.getMonth() >= target.getMonth())) break;
    await picker.locator('.ui-datepicker-next').click();
  }
  const days = picker.locator('td:not(.ui-datepicker-other-month):not(.ui-datepicker-unselectable):not(.ui-state-disabled) a');
  for (let i = 0; i < (await days.count()); i++) {
    if (Number((await days.nth(i).innerText()).trim()) >= target.getDate()) {
      await days.nth(i).click();
      await page.waitForLoadState('networkidle').catch(() => {});
      await pfIdle(page);
      return;
    }
  }
  throw new Error(`No selectable day on or after ${target.toDateString()}`);
}

/**
 * Briefing / Site Visit tab (BSV → QT 60008 Pending Briefing / Site Visit Registration after publishing; DAR/PTJ updates
 * on a published BSV QT). Briefing Details → Add → dialog (SIT 2026-12-07, QT260000000004538): Description, Date (live
 * date + inDays, first hour offered), Location, State / District / City (first options, cascading), Address 1, Post Code,
 * Coordinating Officer, Maximum Attendance → OK. Saved by the page Save / Submit that follows.
 */
export async function addBriefing(page: Page, inDays = 3) {
  await openTab(page, 'Briefing / Site Visit');
  await pfIdle(page);
  const rows = await page.evaluate(() => [...document.querySelectorAll('table')].filter((t) => (t as HTMLElement).offsetWidth && /Coordinating Officer/.test(t.tHead?.innerText || '')).map((t) => [...t.tBodies[0].rows].filter((r) => !/No records/.test(r.innerText)).length));
  if ((rows[0] ?? 0) > 0) return `briefing already has ${rows[0]} row(s)`;

  await page.getByRole('button', { name: 'Add', exact: true }).first().click();
  await pfIdle(page);
  const dlg = page.locator('.ui-dialog:visible').filter({ has: page.locator('[id$="briefdesc"]') }).last();
  await dlg.locator('[id$="briefdesc"]').fill('Taklimat QA automation');
  await dlg.locator('[id$="calDate_input"]').locator('xpath=following-sibling::button[contains(@class,"ui-datepicker-trigger")]').click();
  await pickCalendarDay(page, new Date(Date.now() + inDays * 86400000));
  const pickFirst = async (suffix: string, prefer?: RegExp) => {
    // calHour / calMin are plain <select>s; State / District / City are PrimeFaces selectOneMenus (<id>_input)
    const plain = dlg.locator(`select[id$=":${suffix}"]`);
    if (await plain.count()) {
      const opts = (await plain.locator('option').allInnerTexts()).map((t) => t.trim()).filter((t) => t && !/Select One/i.test(t));
      if (!opts.length) throw new Error(`briefing dialog: ${suffix} offers no option`);
      const pick = opts.find((o) => prefer?.test(o)) ?? opts[0];
      await plain.selectOption({ label: pick });
      await pfIdle(page);
      return pick;
    }
    const id = await dlg.evaluate((d, s) => (d.querySelector(`[id$="${s}_input"]`) as HTMLElement | null)?.id.replace(/_input$/, '') ?? '', suffix);
    if (!id) throw new Error(`briefing dialog: no ${suffix}`);
    for (let i = 0; i < 10; i++) {
      const opts = await page.evaluate((x) => [...(document.getElementById(`${x}_input`) as HTMLSelectElement).options].map((o) => o.text.trim()).filter((t) => t && !/Select One/i.test(t)), id);
      // SIT has test states ("Audit Test 020426") without districts: prefer a real one
      const pick = opts.find((o) => prefer?.test(o)) ?? opts.find((o) => !/test/i.test(o));
      if (pick) { await pfSelect(page, id, pick); await pfIdle(page); return pick; }
      await page.waitForTimeout(500);
    }
    throw new Error(`briefing dialog: ${suffix} offers no option`);
  };
  const hour = await pickFirst('calHour', /^10$/);
  const min = await pickFirst('calMin', /^00$/);
  await dlg.locator('[id$="brieflocation"]').fill('Bilik Mesyuarat QA');
  const state = await pickFirst('briefstate', /^Selangor$/i);
  const district = await pickFirst('briefdistrict');
  const city = await pickFirst('briefcity');
  await dlg.locator('[id$="add1"]').fill('Jalan QA Automation');
  await dlg.locator('[id$="briefpost"]').fill('62000');
  await dlg.locator('[id$="briefofficer"]').fill('Pegawai QA');
  await dlg.locator('xpath=.//*[normalize-space(text())="Maximum Attendance"]/following::input[@type="text"][1]').fill('10').catch(() => {});
  const date = await dlg.locator('[id$="calDate_input"]').inputValue();
  await dlg.getByRole('button', { name: 'OK', exact: true }).click();
  await pfIdle(page);
  const msgs = await pageMessages(page);
  if (await dlg.isVisible().catch(() => false)) throw new Error(`briefing dialog stayed open: ${msgs.join(' | ') || 'no message'}`);
  return `briefing ${date} ${hour}:${min}, ${state}/${district}/${city}${msgs.length ? ` (${msgs.join(' | ')})` : ''}`;
}

/**
 * Revise QT Schedule (QT at 60006, DO): add a Briefing (BSV), re-pick the publish date (the old one has passed), Save,
 * Submit → 60005 Pending Document Approval for Publication. Used for the BSV / DAR / PTJ statuses (2026-12-07).
 */
export async function reviseWithBriefing(ctx: StageCtx, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  await pfIdle(page);
  await openTab(page, 'Publishing Detail');
  const input = page.locator('[id$=":noticePublish_input"]');
  const old = (await input.inputValue()).trim();
  const [d, m, y] = old.split(/[/ ]/).map(Number);
  if (!old || new Date(y, m - 1, d) <= new Date()) {
    await input.locator('xpath=following-sibling::button[contains(@class, "ui-datepicker-trigger")]').click();
    await pickCalendarDay(page, new Date(Date.now() + 86400000));
  }
  log(`publish ${await input.inputValue()} (was ${old}), closing ${await page.locator('[id$=":closingDate"]').inputValue()}`);
  log(await addBriefing(page, 3));
  await clickButton(page, 'Save');
  await page.waitForTimeout(1000);
  log(`save: ${(await pageMessages(page)).join(' | ')}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (!msgs.some((m) => /success|submitted/i.test(m))) throw new Error(`Revision submit not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: msgs };
}
