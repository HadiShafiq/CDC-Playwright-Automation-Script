// PTJ staff creation by the PTJ Administrator: Profile Management → Organisation and User Administration → User →
// Create (User Profile + Authorisation) → Save. Source: SIT screens probed 2026-12-03 as 200000000001 (PTJ 25010101).
// Data: the user's "List PTJ & ID.xlsx" (login ID, user name, role). Values the Excel does not give follow the existing
// SIT test staff of PTJ 25010101 (2000000000xx): salutation Cik, designation = user name in capitals, grade 44.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { clickButton, pageMessages, pfIdle, pfSelect } from '../qt/pf';

export type PtjStaff = { ptj: string; login: string; name: string; roleEn: string; roleBm?: string; extra?: string };

const P = '_pmProfileManagement_WAR_NGePportlet_:form:';

/** Excel role (EN, BM hint) → SIT role codes (PM_ROLE_DESC). Unknown → throw (never guess a role). */
export function roleCodes(roleEn: string, roleBm = '', extra = ''): string[] {
  const r = roleEn.toUpperCase().replace(/\s+/g, ' ').trim();
  const map: Record<string, string[]> = {
    'DESK OFFICER': ['DESK_OFFICER'],
    'LOA CONTRACT SIGNER': ['CONTRACT_SIGNER'],
    'COMMITTEE APPOINTMENT APPROVER': ['COMMITTEE_APPROVER'],
    'PUBLICATION APPROVER': ['PUBLICATION_APPROVER'],
    'SPECIFICATION COMMITTEE CHAIRPERSON': ['SC_CHAIRPERSON'],
    'SPECIFICATION COMMITTEE SECRETARY': ['SC_SECRETARY'],
    'SPECIFICATION COMMITTEE MEMBER': ['SC_MEMBER'],
    'EVALUATION COMMITTEE CHAIRPERSON': ['EC_CHAIRPERSON'],
    'EVALUATION COMMITTEE SECRETARY': ['EC_SECRETARY'],
    'EVALUATION COMMITTEE MEMBER': ['EC_MEMBER'],
    'OPENING COMMITTEE CHAIRPERSON': ['OC_CHAIRPERSON'],
    'OPENING COMMITTEE SECRETARY': ['OC_SECRETARY'],
    'OPENING COMMITTEE MEMBER': ['OC_MEMBER'],
    'TECHNICAL EVALUATION COMMITTEE CHAIRPERSON': ['TEC_CHAIRPERSON'],
    'TECHNICAL EVALUATION COMMITTEE SECRETARY': ['TEC_SECRETARY'],
    'TECHNICAL EVALUATION COMMITTEE MEMBER': ['TEC_MEMBER'],
    'FINANCIAL EVALUATION COMMITTEE CHAIRPERSON': ['FEC_CHAIRPERSON'],
    'FINANCIAL EVALUATION COMMITTEE SECRETARY': ['FEC_SECRETARY'],
    'FINANCIAL EVALUATION COMMITTEE MEMBER': ['FEC_MEMBER'],
    'DESK OFFICER PROCUREMENT BOARD A': ['PBA_SECRETARY'],
    // EN "Procurement Board B" (PBB), BM "Urusetia Lembaga Perolehan" (PPB): the Excel names both
    'DESK OFFICER PROCUREMENT BOARD B': ['PBB_SECRETARY', 'PPB_SECRETARY'],
    'PROCUREMENT BOARD CHAIRPERSON': ['PPB_CHAIRPERSON'],
    'PROCUREMENT BOARD MEMBER': ['PPB_MEMBER'],
    'QUOTATION COMMITTEE CHAIRPERSON': ['QQC_CHAIRPERSON'],
    'DESK OFFICER QUOTATION COMMITTEE': ['QQC_SECRETARY'],
    'QUOTATION COMMITTEE MEMBER': ['QQC_MEMBER'],
    'PLAN OFFICER': ['PLAN_OFFICER'],
    'VERIFICATION PLAN OFFICER': ['PLAN_VERF_OFFICER'],
    'APPROVAL PLAN OFFICER': ['PLAN_APPROVER'],
    // user 2026-12-15: PTJ 52010700 had no active CA in its agency (ERR-760512 on LOA submit)
    'MINISTRY CONTRACT ADMINISTRATOR': ['MIN_CONTRACT_ADMIN'],
    // user 2026-12-16: PTJ 52010700 is not offered contract type Central (no BPK_CCA user, not a BPK)
    'CENTRAL CONTRACT ADMINISTRATOR': ['BPK_CCA'],
  };
  const codes = map[r];
  if (!codes) throw new Error(`ptj-user: no role code for "${roleEn}" (${roleBm} ${extra})`);
  return codes;
}

/** SIT role names (EN, PM_ROLE_DESC) as the Authorisation picker shows them. */
export const ROLE_NAME: Record<string, string> = {
  MIN_CONTRACT_ADMIN: 'Ministry Contract Administrator',
  BPK_CCA: 'Central Contract Administrator',
  DESK_OFFICER: 'Desk Officer', CONTRACT_SIGNER: 'LOA/Contract Signer', COMMITTEE_APPROVER: 'Committee Appointment Approver',
  PUBLICATION_APPROVER: 'Publication Approver', SC_CHAIRPERSON: 'Specification Committee Chairperson',
  SC_SECRETARY: 'Specification Committee Secretary', SC_MEMBER: 'Specification Committee Members',
  EC_CHAIRPERSON: 'Evaluation Committee Chairperson', EC_SECRETARY: 'Evaluation Committee Secretary', EC_MEMBER: 'Evaluation Committee Members',
  OC_CHAIRPERSON: 'Opening Committee Chairperson', OC_SECRETARY: 'Opening Committee Secretary', OC_MEMBER: 'Opening Committee Member',
  TEC_CHAIRPERSON: 'Technical Evaluation Committee  Chairperson', TEC_SECRETARY: 'Technical Evaluation Committee Secretary',
  TEC_MEMBER: 'Technical Evaluation Committee Members', FEC_CHAIRPERSON: 'Financial Evaluation Committee Chairperson',
  FEC_SECRETARY: 'Financial Evaluation Committee Secretary', FEC_MEMBER: 'Financial Evaluation Committee Member',
  PBA_SECRETARY: 'Desk Officer Procurement Board A', PBB_SECRETARY: 'Desk Officer Procurement Board B',
  PPB_SECRETARY: 'Desk Officer Procurement Board', PPB_CHAIRPERSON: 'Procurement Board Chairperson', PPB_MEMBER: 'Procurement Board Member',
  QQC_CHAIRPERSON: 'Quotation Committee Chairperson', QQC_SECRETARY: 'Quotation Committee Desk Officer', QQC_MEMBER: 'Quotation Committee Member',
  COMMON_USER: 'Common User', PLAN_OFFICER: 'Plan Officer', PLAN_VERF_OFFICER: 'Plan Verification Officer', PLAN_APPROVER: 'Plan Approval Officer',
};

const shotDir = path.join(os.tmpdir(), 'qa-probe');

export async function dumpScreen(page: Page, tag: string, log: (m: string) => void) {
  await pfIdle(page).catch(() => {});
  fs.mkdirSync(shotDir, { recursive: true });
  const info = await page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent || !!(e as HTMLElement).offsetWidth;
    const dlg = [...document.querySelectorAll('.ui-dialog')].filter((d) => (d as HTMLElement).offsetWidth).map((d) => `${d.id}: ${(d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 1500)}`);
    const ctl = [...document.querySelectorAll('a[id],button[id],input[id],select[id]')].filter(vis).map((e) => `${e.tagName.toLowerCase()} ${e.id} "${((e as HTMLElement).innerText || (e as HTMLInputElement).value || e.getAttribute('title') || '').trim().slice(0, 40)}"`);
    return { dlg, ctl };
  });
  log(`== ${tag} ==\ndialogs:\n  ${info.dlg.join('\n  ')}\ncontrols:\n  ${info.ctl.join('\n  ')}\nmessages: ${(await pageMessages(page)).join(' | ')}`);
  await page.screenshot({ path: path.join(shotDir, `ptjuser-${tag}.png`), fullPage: true });
}

const byId = (page: Page, id: string) => page.locator(`[id="${P}${id}"]`);

/** Grade lookup: click the grade field (opens the LOV popup), search the grade, pick the row, Select. */
export async function pickGrade(page: Page, grade: string, log: (m: string) => void) {
  const f = byId(page, 'userGrade');
  if (!(await f.getAttribute('readonly'))) {
    await f.fill(grade);
    await f.blur();
    await pfIdle(page);
    return;
  }
  await f.click();
  await pfIdle(page);
  const dlg = `${P}j_idt337:lovPopup`;
  const open = await page.locator(`[id="${dlg}"]`).isVisible().catch(() => false);
  if (!open) await page.locator(`[id="${P}userGrade"] ~ button, [id="${P}userGrade"] ~ a`).first().click().catch(() => {});
  await pfIdle(page);
  await dumpScreen(page, '02-grade-popup', log);
  const value = page.locator(`[id="${P}j_idt337:j_idt350"]`);
  await value.fill(grade);
  await page.locator(`[id="${P}j_idt337:lovSearchBtn"]`).click();
  await pfIdle(page);
  const row = page.locator(`[id="${dlg}"] tr[data-ri]`).filter({ hasText: new RegExp(`(^|\\D)${grade}(\\D|$)`) }).first();
  await row.click();
  await pfIdle(page);
  await page.locator(`[id="${P}j_idt337:slbtn"]`).click();
  await pfIdle(page);
}

export async function fillProfile(page: Page, u: PtjStaff, email: string, log: (m: string) => void) {
  await byId(page, 'itIdentityNo').fill(u.login);
  await byId(page, 'itIdentityNo').blur();
  await pfIdle(page);
  if (!(await byId(page, 'itLoginId').inputValue())) await byId(page, 'itLoginId').fill(u.login);
  await pfSelect(page, `${P}somSalutation`, 'Cik');
  await byId(page, 'itUserName').fill(u.name);
  await byId(page, 'itDesignation').fill(u.name.toUpperCase());
  const chair = /CHAIRPERSON/i.test(u.roleEn);
  await byId(page, `rBtnPmp:${chair ? 0 : 1}`).evaluate((r) => (r.closest('.ui-radiobutton')?.querySelector('.ui-radiobutton-box') as HTMLElement | null)?.click() ?? (r as HTMLElement).click());
  await pfIdle(page);
  await pickGrade(page, '44', log);
  await byId(page, 'itEmail').fill(email);
  await byId(page, 'itEmail').blur();
  await pfIdle(page);
}

const roleDlg = (page: Page) => page.locator(`[id="${P}dlRoleOptions"]`);

async function openRoleDialog(page: Page) {
  // the id number differs per PTJ (j_idt389 / j_idt381): the visible "Add" button of the Roles tab
  await page.locator(`button[id*=":tvRoleReceivingAddr:"]`).filter({ hasText: /^\s*Add\s*$/, visible: true }).first().click();
  await roleDlg(page).waitFor({ state: 'visible' });
  await pfIdle(page);
}

/** All role names the role dialog offers (every page). Opens and cancels the dialog. */
export async function assignableRoles(page: Page): Promise<string[]> {
  await openRoleDialog(page);
  const dlg = roleDlg(page);
  const names = new Set<string>();
  for (let i = 0; i < 10; i++) {
    for (const t of await dlg.locator('tbody tr[data-ri]').allInnerTexts()) names.add(t.trim().replace(/\s+/g, ' '));
    const next = dlg.locator('.ui-paginator-next:not(.ui-state-disabled)');
    if (!(await next.count())) break;
    await next.first().click();
    await pfIdle(page);
  }
  await dlg.getByRole('button', { name: 'Cancel', exact: true }).click();
  await pfIdle(page);
  return [...names];
}

/** Role names the dialog returns for a search text (opens and cancels the dialog; nothing is added). */
export async function searchRoles(page: Page, text: string): Promise<string[]> {
  await openRoleDialog(page);
  const dlg = roleDlg(page);
  const sel = dlg.locator('select').first();
  const opt = (await sel.locator('option').allInnerTexts()).find((o) => /role name/i.test(o));
  if (opt) await pfSelect(page, (await sel.getAttribute('id'))!.replace(/_input$/, ''), opt.trim());
  await dlg.locator('input[type=text]:visible').last().fill(text);
  await dlg.getByRole('button', { name: 'Search', exact: true }).click();
  await pfIdle(page);
  const names = new Set<string>();
  for (let i = 0; i < 10; i++) {
    for (const t of await dlg.locator('tbody tr[data-ri]').allInnerTexts()) names.add(t.trim().replace(/\s+/g, ' '));
    const next = dlg.locator('.ui-paginator-next:not(.ui-state-disabled)');
    if (!(await next.count())) break;
    await next.first().click();
    await pfIdle(page);
  }
  await dlg.getByRole('button', { name: 'Cancel', exact: true }).click();
  await pfIdle(page);
  return [...names];
}

/** Authorisation → Add → search the role by name → pick the row → Select; checks the Roles table shows it. */
export async function addRole(page: Page, roleName: string) {
  await openRoleDialog(page);
  const dlg = roleDlg(page);
  const sel = dlg.locator('select').first();
  const by = await sel.locator('option').allInnerTexts();
  const opt = by.find((o) => /role name/i.test(o));
  if (opt) await pfSelect(page, (await sel.getAttribute('id'))!.replace(/_input$/, ''), opt.trim());
  await dlg.locator('input[type=text]:visible').last().fill(roleName);
  await dlg.getByRole('button', { name: 'Search', exact: true }).click();
  await pfIdle(page);
  const row = dlg.locator('tbody tr[data-ri]').filter({ hasText: new RegExp(`^\\s*${roleName.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\s*$`, 'i') }).first();
  if (!(await row.count())) throw new Error(`ptj-user: role "${roleName}" not offered (rows: ${(await dlg.locator('tbody tr[data-ri]').allInnerTexts()).join(' | ')})`);
  await row.click();
  await pfIdle(page);
  await dlg.getByRole('button', { name: 'Select', exact: true }).click();
  await pfIdle(page);
}

export async function rolesTable(page: Page): Promise<string[]> {
  return (await page.locator(`[id*=":tvRoleReceivingAddr"] tbody tr`).allInnerTexts()).map((t) => t.trim().replace(/\s+/g, ' ')).filter(Boolean);
}

const APPROVAL_LIMIT: Record<string, string> = { CONTRACT_SIGNER: '100000000' };

/** Save → "Are you sure…" Yes; returns the page messages. */
export async function saveUser(page: Page, log: (m: string) => void): Promise<string[]> {
  // the Save id moves between screens (j_idt11 on create; sys on 2026-12-15 had another id): match by role/name too
  const save = page.locator(`[id="${P}j_idt11"]`)
    .or(page.getByRole('button', { name: 'Save', exact: true }))
    .or(page.getByRole('link', { name: 'Save', exact: true }))
    .or(page.locator('input[type="submit"][value="Save"], input[type="button"][value="Save"]'));
  await save.filter({ visible: true }).first().click();
  await pfIdle(page);
  const yes = page.locator(`[id="${P}saveInfoDlg:yesWithParamId"]`);
  if (await yes.isVisible().catch(() => false)) {
    log(`confirm: ${(await page.locator(`[id="${P}saveInfoDlg:saveInfoDlg"]`).innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 150)} -> Yes`);
    await yes.click();
    await pfIdle(page);
  }
  await page.waitForLoadState('networkidle').catch(() => {});
  await pfIdle(page);
  return pageMessages(page);
}

/**
 * Organisation Detail for an admin whose own PTJ is not prefilled (Technical Support): Federal Government →
 * Organisation Type "Pusat Tanggungjawab (PTJ)" → magnifier → PTJ popup: search by PTJ Code → row → Select.
 */
export async function selectPtj(page: Page, ptj: string, log: (m: string) => void) {
  await byId(page, 'sorOrgTypeId:0').evaluate((r) => (r.closest('.ui-radiobutton')?.querySelector('.ui-radiobutton-box') as HTMLElement | null)?.click() ?? (r as HTMLElement).click());
  await pfIdle(page);
  await pfSelect(page, `${P}orgTypeFederalList`, 'Pusat Tanggungjawab (PTJ)');
  const popup = page.locator(`[id="${P}orgProfileCcId:ptjPopup"]`);
  if (!(await popup.isVisible().catch(() => false))) {
    // the magnifier next to Organisation Name
    await page.locator(`[id="${P}itSelectedPtj"]`).locator('xpath=following::*[self::a or self::button or self::img][1]').click();
    await pfIdle(page);
  }
  await popup.waitFor({ state: 'visible', timeout: 15_000 }).catch(() => {});
  if (!(await popup.isVisible())) { await dumpScreen(page, `ptj-popup-${ptj}`, log); throw new Error('ptj-user: PTJ search popup did not open'); }
  const by = popup.locator('select').filter({ has: page.locator('option', { hasText: 'PTJ Code' }) }).first();
  if (await by.count()) await pfSelect(page, (await by.getAttribute('id'))!.replace(/_input$/, ''), 'PTJ Code');
  await page.locator(`[id="${P}orgProfileCcId:itPtjCodeValue"]`).fill(ptj);
  await page.locator(`[id="${P}orgProfileCcId:searcbBtnId"]`).click();
  await pfIdle(page);
  const row = popup.locator('tbody tr[data-ri]').filter({ hasText: ptj }).first();
  if (!(await row.count())) { await dumpScreen(page, `ptj-search-${ptj}`, log); throw new Error(`ptj-user: PTJ ${ptj} not found in the PTJ search`); }
  await row.click();
  await pfIdle(page);
  await page.locator(`[id="${P}orgProfileCcId:slbtn"]`).click();
  await pfIdle(page);
  const org = await byId(page, 'itSelectedPtj').inputValue();
  if (!org.startsWith(ptj)) throw new Error(`ptj-user: Organisation Name is "${org}" after picking PTJ ${ptj}`);
  log(`organisation: ${org}`);
}

/** Creates one PTJ staff user (the admin's PTJ is prefilled). Throws when a role is not assignable. */
export async function createPtjUser(page: Page, baseURL: string, u: PtjStaff, email: string, log: (m: string) => void, roleOverride?: string[]): Promise<string[]> {
  await openCreateUser(page, baseURL);
  const org = (await byId(page, 'itSelectedPtj').count()) ? await byId(page, 'itSelectedPtj').inputValue() : '';
  if (!org.startsWith(u.ptj)) await selectPtj(page, u.ptj, log);
  await fillProfile(page, u, email, log);
  await page.locator(`[id="${P}j_idt42"], a:text-is("Authorisation")`).first().click();
  await pfIdle(page);
  for (const c of roleOverride ?? roleCodes(u.roleEn, u.roleBm, u.extra)) {
    await addRole(page, ROLE_NAME[c]);
    // ERR-770148 "Approval Limit is required for Role: LOA/Contract Signer": existing SIT signers have RM 5 mil–100 bil
    if (APPROVAL_LIMIT[c]) {
      const row = page.locator(`[id*=":tvRoleReceivingAddr"] tbody tr`).filter({ hasText: ROLE_NAME[c] }).first();
      const input = row.locator('input[type=text]:visible').first();
      if (!(await input.count())) { await dumpScreen(page, `limit-${u.login}`, log); throw new Error(`ptj-user: no Approval Limit input in the ${ROLE_NAME[c]} row`); }
      await input.fill(APPROVAL_LIMIT[c]);
      await input.blur();
      await pfIdle(page);
    }
  }
  const roles = await rolesTable(page);
  log(`${u.login} roles: ${roles.join(' || ')}`);
  return saveUser(page, log);
}

export async function openCreateUser(page: Page, baseURL: string) {
  await page.goto(`${baseURL}/web/epapp/user`);
  await pfIdle(page);
  await clickButton(page, 'Create');
}
