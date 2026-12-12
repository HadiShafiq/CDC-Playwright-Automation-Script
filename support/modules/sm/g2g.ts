import fs from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';
import type { Evidence } from '../../../fixtures/test';
import type { EnvConfig } from '../../../config/environments';
import { OnlineRegistrationAction } from '../../../support/cdc/library/2-object/online-registration/action';
import { DROPDOWN_OPTIONS as REG } from '../../../support/cdc/library/2-object/online-registration/data';
import { OrganisationProfileAction } from '../../../support/cdc/library/2-object/webb/epapp/organization-profile/action';
import { DROPDOWN_OPTIONS as ORG } from '../../../support/cdc/library/2-object/webb/epapp/organization-profile/data';
import { extractActivationLink, extractActivationKey, extractOldPassword } from '../../../support/cdc/library/utils/email-helper';
import { loadMailboxes, readOutlook } from '../../../support/mof/outlook';
import { ssoLogin, ssoLogout, displayName, ensureEnglish } from '../../../support/mof/sso';
import { audit } from '../../../support/mof/accounts';
import { waitForAjaxIdle } from '../../../support/primefaces';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../../support/credentials';

/*
 * New G2G (Government-to-Government) supplier account on SIT, until the first login (user 2026-12-12: "register satu
 * account g2g"). Ported from CDC-Playwright tests/01-test-data-script/Automate Account Creation Until First Login/
 * G2G Account/G2G-ACC-01.spec.ts:
 *   G2G-001  System Administrator creates the agency's Organisation Profile (Others > Federal Statutory Body)
 *   G2G-002  Online Registration as G2G Account for that agency → activation e-mail → activate (login ID chosen here)
 *            → first-time-login e-mail → change the password → log in
 * DATA-CHANGING (SIT): an organisation profile and a supplier account (audited in knowledge/data-change-audit.md).
 * E-mails: the Outlook mailboxes of credentials.xlsx (least used first). Accounts: .auth/g2g-accounts.json, kept apart
 * from .auth/mof-accounts.json so the MOF chain (REG-002..) keeps using its own latest account.
 */
const WHO = 'User ("register satu account g2g")';
const FILE = path.resolve(__dirname, '../../..', '.auth', 'g2g-accounts.json');

export interface G2gAccount {
  env: string;
  createdAt: string;
  orgName: string;
  orgType: string;
  adminName: string;
  adminIc: string;
  email: string;
  /** Chosen at activation (8–20 letters/digits). */
  username?: string;
  password?: string;
  notes: string[];
}

interface Ctx { page: Page; env: EnvConfig; evidence: Evidence }

const digits = (n: number) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');
const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function load(): G2gAccount[] { return fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : []; }
function save(a: G2gAccount) {
  const all = load(); const i = all.findIndex((x) => x.env === a.env && x.orgName === a.orgName);
  if (i >= 0) all[i] = a; else all.push(a);
  fs.writeFileSync(FILE, JSON.stringify(all, null, 2) + '\n');
}
function note(a: G2gAccount, n: string) { a.notes.push(`${new Date().toISOString()} ${n}`); save(a); }
const did = (a: G2gAccount | undefined, what: string) => !!a?.notes.some((n) => n.includes(what));
/** The G2G account in progress: G2G_ORG=<name>, else the latest of this environment. */
export function currentG2g(env: string): G2gAccount | undefined {
  const all = load().filter((a) => a.env === env);
  return process.env.G2G_ORG ? all.find((a) => a.orgName === process.env.G2G_ORG) : all.at(-1);
}

async function info(page: Page) {
  return clean((await page.locator('.ui-messages-info-detail, .ui-messages-error-detail, .ui-messages-warn-detail').allInnerTexts().catch(() => [])).join(' | '));
}

// ---------------------------------------------------------------------------------------------------------------
// G2G-001  Organisation Profile of the agency (System Administrator)
// ---------------------------------------------------------------------------------------------------------------
export async function g2g001({ page, env, evidence }: Ctx) {
  const prev = currentG2g(env.name);
  if (prev && !did(prev, 'first login OK') && !process.env.G2G_NEW) {
    evidence.log(`Continuing ${prev.orgName} (organisation profile already saved); G2G_NEW=1 starts a new one`);
    return;
  }
  const user = process.env.G2G_ADMIN_USER || 'sys';
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`No password for ${user} in .auth/credentials.xlsx (System Administrator row)`);
  const now = new Date();
  const stamp = `${String(now.getDate()).padStart(2, '0')}${String(now.getMonth() + 1).padStart(2, '0')}${now.getFullYear()}_${now.toTimeString().slice(0, 8).replace(/:/g, '')}`;
  const orgName = `QA G2G AGENCY ${stamp}`;
  const boxes = await loadMailboxes(env.name);
  const used = (e: string) => load().filter((a) => a.email.toLowerCase() === e.toLowerCase()).length;
  const box = boxes.find((b) => b.email === process.env.G2G_MAILBOX) ?? [...boxes].sort((a, b) => used(a.email) - used(b.email))[0];
  if (!box) throw new Error('No Outlook mailbox rows (Role "Outlook mailbox") in .auth/credentials.xlsx');

  await ssoLogin(page, env, user, pw, evidence.log);
  await ensureEnglish(page);
  const org = new OrganisationProfileAction(page, 'en');
  await org.goToOrganisationProfile();
  await org.clickCreate();
  await org.selectOrgTypeCategory(ORG.ORG_CATEGORY.OTHERS);
  await org.selectOrgType(ORG.ORG_TYPE.FEDERAL_STATUTORY_BODY);
  await org.fillOrgName(orgName);
  await org.fillOrgAddress('No 1, Jalan Ujana 1', 'Taman Damai', 'Kota Kinabalu');
  await org.selectOrgState(ORG.STATE.SABAH);
  await org.selectOrgDistrict(ORG.DISTRICT.BEAUFORT);
  await org.selectOrgCity(ORG.CITY.BEAUFORT);
  await org.fillOrgPostcode('89800');
  await org.clickViewMap();
  await org.closeMapDialog();
  await org.fillTelNo('87', digits(7));
  await org.goToContactPersonTab();
  await org.fillContactName(`QA Contact ${digits(4)}`);
  await org.fillContactEmail(box.email);
  await org.fillContactPhone('87', digits(7));
  await org.fillContactMobile('12', digits(7));
  await org.clickOk();
  await evidence.capture('organisation_profile', { step: 'Organisation Profile filled (Others > Federal Statutory Body)', expected: 'Ready to save' });
  await org.saveAndGetOrgName(orgName);
  await waitForAjaxIdle(page);
  const msg = await info(page);
  evidence.log(`After Save: ${msg}`);
  await evidence.capture('organisation_saved', { step: 'Save → Yes', expected: 'Organisation profile saved', actual: msg });
  if (!/success|saved|berjaya/i.test(msg)) throw new Error(`Organisation profile not confirmed: ${msg || 'no message'}`);
  const acct: G2gAccount = { env: env.name, createdAt: now.toISOString(), orgName, orgType: 'Federal Statutory Body', adminName: '', adminIc: '', email: box.email, notes: [] };
  note(acct, 'organisation profile saved');
  audit(env.name, WHO, 'G2G-001 Organisation Profile (System Administrator)', `**New organisation ${orgName}** (Others > Federal Statutory Body)`, 'Create + Save', 'G2G-002 Online Registration');
  await ssoLogout(page, env);
  evidence.actual(`Organisation profile ${orgName} saved`);
}

// ---------------------------------------------------------------------------------------------------------------
// G2G-002  Online Registration (G2G Account) → activation → first login
// ---------------------------------------------------------------------------------------------------------------
export async function g2g002({ page, env, evidence }: Ctx) {
  const acct = currentG2g(env.name);
  if (!acct || !did(acct, 'organisation profile saved')) throw new Error('No saved G2G organisation profile: run G2G-001 first');
  if (did(acct, 'first login OK')) { evidence.actual(`Already done: ${acct.username} (${acct.orgName})`); return; }

  if (!did(acct, 'registration submitted')) {
    acct.adminName = `QA G2G Admin ${digits(4)}`;
    acct.adminIc = `880101${digits(6)}`;
    const reg = new OnlineRegistrationAction(page, 'en');
    await reg.goToHome();
    await reg.selectLanguage();
    await reg.goToOnlineRegistration();
    await reg.selectAccountTypeG2G();
    await reg.checkTnCG2G();
    await reg.selectG2GOrgType('FEDERAL_STATUTORY_BODY');
    await reg.fillAgencyName(acct.orgName);
    await reg.searchAgency();
    await reg.selectFirstAgencyResult();
    await reg.fillCompanyAddress('No 1, Jalan Ujana 1', 'Taman Indah', 'Kota Kinabalu');
    await reg.selectBusinessState(REG.STATE.SABAH);
    await reg.selectBusinessDistrict(REG.DISTRICT.BEAUFORT);
    await reg.selectBusinessCity(REG.CITY.BEAUFORT);
    await reg.fillBusinessPostcode('89800');
    await reg.clickViewMap();
    await reg.closeMapDialog();
    await reg.fillPhoneNumber('60', '87', digits(7));
    await reg.clickAddBank();
    await reg.selectBankName('AGROBANK');
    await reg.fillBankAccNo(digits(12));
    await reg.checkBankHQ();
    await evidence.capture('g2g_agency', { step: 'G2G Account, Federal Statutory Body, agency selected, address and bank filled', expected: 'Next page' });
    await reg.clickNext();

    await reg.fillSuppFullName(acct.adminName);
    await reg.selectSuppSalutation(REG.SALUTATION.CIK);
    await reg.fillSuppDOB();
    await reg.clickBumiputeraRadio();
    await reg.clickG2GMuslimCell();
    await reg.fillG2GSuppIdNo(acct.adminIc);
    await reg.fillSuppAddress('No 1, Jalan Pusat 2');
    await reg.selectSuppState(REG.STATE.SABAH);
    await reg.selectSuppDistrict(REG.DISTRICT.BEAUFORT);
    await reg.selectSuppCity(REG.CITY.BEAUFORT);
    await reg.fillSuppPostcode('89800');
    await reg.fillG2GSuppPosition('Pegawai Perolehan');
    await reg.fillG2GSuppDepartment('Bahagian Perolehan');
    await reg.fillG2GSuppUnit('Unit Perolehan');
    await reg.fillSuppMobileNo('60', '12', digits(7));
    await reg.fillSuppEmail(acct.email);
    await reg.checkSuppAddr();
    await evidence.capture('g2g_admin', { step: 'Supplier Administrator filled', expected: 'Ready to submit' });
    await reg.clickSubmit();
    await reg.checkboxProceed();
    await reg.clickProceed();
    await waitForAjaxIdle(page);
    const msg = await info(page);
    evidence.log(`After Proceed: ${msg}`);
    await evidence.capture('g2g_submitted', { step: 'Submit → Proceed', expected: 'Your application to register as G2G Account supplier has been accepted', actual: msg });
    if (!/register as G2G Account supplier has been accepted/i.test(msg)) throw new Error(`G2G registration not confirmed: ${msg || 'no message'}`);
    note(acct, 'registration submitted');
    audit(env.name, WHO, 'G2G-002 Online Registration (G2G Account)', `**G2G registration submitted for ${acct.orgName}**, admin ${acct.adminName} (e-mail ${acct.email})`, 'Submit + Proceed', 'Activation by e-mail');
  }

  const box = (await loadMailboxes(env.name)).find((b) => b.email.toLowerCase() === acct.email.toLowerCase());
  if (!box) throw new Error(`Mailbox ${acct.email} is not in .auth/credentials.xlsx`);
  // the mailboxes are reused: only a mail naming this registration counts (login ID known after activation)
  const readMail = (subject: RegExp, must: RegExp) => {
    const ours = [acct.orgName, acct.adminName, acct.username].filter(Boolean).map((s) => esc(s!)).join('|');
    return readOutlook(box, subject, evidence.log, { mustContain: new RegExp(`^(?=[\\s\\S]*(?:${ours}))[\\s\\S]*(?:${must.source})`, 'i') });
  };

  if (!did(acct, 'activated')) {
    evidence.log(`Waiting for the activation e-mail in ${acct.email}`);
    const mail = await readMail(/Activation|Pengaktifan/i, /supplier-user-activation/);
    const link = extractActivationLink(mail.html);
    const key = extractActivationKey(mail.html) || extractActivationKey(mail.text);
    // login ID: 8–20 letters/digits, unique
    acct.username = acct.username ?? `qag2g${Date.now().toString().slice(-9)}`;
    acct.password = acct.password ?? (process.env.G2G_NEW_PASSWORD || (await loadSharedOfficerPassword(env.name)));
    if (!acct.password) throw new Error('No new-account password: set G2G_NEW_PASSWORD or the Username "*" row of .auth/credentials.xlsx');
    save(acct);
    await page.goto(link);
    await page.waitForLoadState('domcontentloaded');
    await page.locator('[id$="j_idt20"]').fill(key);
    await page.locator('[id$="loginId"]').fill(acct.username);
    await page.locator('button[onclick*="confirmDlg.show"]').click();
    await page.getByRole('button', { name: /^(Yes|Ya)$/ }).click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await waitForAjaxIdle(page);
    const msg = await info(page);
    evidence.log(`After activation: ${msg}`);
    await evidence.capture('g2g_activated', { step: `Activation key + login ID ${acct.username}`, expected: 'Please check your e-mail for the first time login password', actual: msg });
    if (!/first time login password|kata laluan log masuk kali pertama|activated|diaktifkan/i.test(msg)) throw new Error(`Activation not confirmed: ${msg || 'no message'}`);
    note(acct, `activated as ${acct.username}`);
  }

  if (!did(acct, 'password changed')) {
    await page.goto(`${env.baseURL}/NGeP-portlet/rest/pm/createliferay`).catch(() => {});
    evidence.log(`Waiting for the first-time-login e-mail in ${acct.email}`);
    const mail = await readMail(/First|Login|Log Masuk|Kata Laluan|Password/i, /Temporary\s+Password|Kata Laluan Sementara/i);
    const temp = extractOldPassword(mail.text);
    await page.goto(`${env.baseURL}/web/epapp/dashboard`);
    await waitForAjaxIdle(page);
    await page.getByRole('textbox', { name: /ID Log Masuk|Login ID/ }).fill(acct.username!);
    await page.getByRole('textbox', { name: /Kata Laluan|Password/ }).fill(temp);
    await page.getByRole('button', { name: /^(Log Masuk|Login)$/ }).click();
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.getByRole('textbox', { name: /Old Password|Kata Laluan Lama/ }).fill(temp);
    await page.getByRole('textbox', { name: /^(New Password|Kata Laluan Baharu)$/ }).fill(acct.password!);
    await page.getByRole('textbox', { name: /Re-?Type New Password|Taip Semula/ }).fill(acct.password!);
    await page.getByRole('link', { name: /^(Submit|Serah|Hantar)$/ }).click();
    await page.waitForLoadState('networkidle').catch(() => {});
    evidence.log(`After password change: ${(await info(page)) || new URL(page.url()).pathname}`);
    note(acct, 'password changed');
  }

  await ssoLogout(page, env);
  await ssoLogin(page, env, acct.username!, acct.password!, evidence.log);
  const name = await displayName(page).catch(() => '');
  await evidence.capture('g2g_dashboard', { step: 'Login with the new password', expected: 'Supplier dashboard', actual: `Welcome, ${name}` });
  note(acct, `first login OK, display name "${name}"`);
  audit(env.name, WHO, `G2G-002 activation + first login of ${acct.username}`, `**G2G account ${acct.username} (${acct.orgName}) activated and password changed**; saved in .auth/g2g-accounts.json`, 'Activate, change password', 'n/a');
  evidence.actual(`G2G account ${acct.username} for ${acct.orgName} registered, activated and logged in`);
}
