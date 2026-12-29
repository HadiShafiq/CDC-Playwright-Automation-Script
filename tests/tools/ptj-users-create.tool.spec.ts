// PTJ staff creation from the user's "List PTJ & ID.xlsx" (QA_USERS = json made from it, .data/SIT/ptj-staff.json).
//   QA_DRY=1   fill one user's form, list the assignable roles, add the role, stop before Save.
//   otherwise  create the staff of QA_PTJ as that PTJ's admin (QA_ADMIN): skip logins that already exist on SIT and
//              roles a PTJ Admin cannot assign; QA_MAX = at most N users this run. Each new login is checked in PM_USER.
// Results: .data/SIT/ptj-staff-created.json (one entry per login).
import fs from 'node:fs';
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { sitQuery } from '../../support/core/sit-db';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { addRole, assignableRoles, searchRoles, selectPtj, createPtjUser, dumpScreen, fillProfile, openCreateUser, ROLE_NAME, roleCodes, rolesTable, type PtjStaff } from '../../support/modules/pm/ptj-user';
import { openTab } from '../../support/modules/qt/pf';

const EMAIL = 'listptjqa@gmail.com';
// roles the PTJ Admin's role dialog offers (SIT 2026-12-03, admin of PTJ 25010101)
const ASSIGNABLE = new Set(['Acknowledge Officer', 'Committee Appointment Approver', 'Common User', 'Company Profile User', 'Contract Approver', 'Desk Officer', 'Desk Officer Assistant', 'Fulfilment Approver', 'LOA/Contract Signer', 'LOI Signer', 'Market Research User', 'Ministry Contract Administrator', 'Ministry Specification Committee Secretary', 'Ministry Template Administrator', 'Payment Match Officer', 'Plan Officer', 'Plan Verification Officer', 'Publication Approver', 'Quotation Committee Chairperson', 'Quotation Committee Desk Officer', 'Receiving Officer', 'Request Note Approver', 'Requisitioner', 'Specification Initiator']);
// extra roles the system administrator (sys, EP_ADMIN) is offered (SIT 2026-12-03 keyword search); still no SC/EC/OC/TEC/FEC,
// no committee/board member roles: those come from the committee appointment workflow
const SYS_EXTRA = ['Central Contract Administrator', 'Procurement Board Chairperson', 'Desk Officer Procurement Board', 'Desk Officer Procurement Board A', 'Desk Officer Procurement Board B', 'Plan Approval Officer'];
const RESULTS = path.join(__dirname, '..', '..', '.data', 'SIT', 'ptj-staff-created.json');

function dbUser(login: string) {
  const r = sitQuery(`select u.user_id, u.record_status, (select listagg(x.role_code, ',') within group (order by x.role_code) from ngep_sit.pm_user_org o join ngep_sit.pm_user_role x on x.user_org_id = o.user_org_id and x.record_status = 1 where o.user_id = u.user_id and o.record_status = 1) from ngep_sit.pm_user u where u.login_id = '${login.replace(/\D/g, '')}'`)[0];
  return r ? { userId: r[0], status: r[1], roles: r[2] ?? '' } : null;
}

test('ptj-users-create @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'ptj-users-create');
  test.setTimeout(3 * 60 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const log = (m: string) => console.log(m);
  const users: PtjStaff[] = JSON.parse(fs.readFileSync(process.env.QA_USERS!, 'utf8'));
  const ptj = process.env.QA_PTJ!;
  const admin = process.env.QA_ADMIN!;
  const ptjs = ptj === 'all' ? [...new Set(users.map((u) => u.ptj))] : ptj.split(',').map((p) => p.trim());
  const mine = users.filter((u) => ptjs.includes(u.ptj));
  log(`PTJ ${ptj}: ${mine.length} staff, admin ${admin}`);
  const pw = await loadPasswordFor(env.name, admin);
  if (!pw) throw new Error(`no password for ${admin}`);
  await ssoLogin(page, env, admin, pw, log);

  if (process.env.QA_DRY === '1') {
    await openCreateUser(page, env.baseURL);
    await dumpScreen(page, '01-create', log);
    const u = mine.find((x) => x.login === process.env.QA_LOGIN) ?? mine[0];
    const orgEl = page.locator("[id$=\":form:itSelectedPtj\"]");
    if (!(await orgEl.count()) || !(await orgEl.inputValue()).startsWith(u.ptj)) await selectPtj(page, u.ptj, log);
    await fillProfile(page, u, EMAIL, log);
    await dumpScreen(page, '03-profile-filled', log);
    await openTab(page, 'Authorisation');
    log(`assignable roles: ${(await assignableRoles(page)).join(' | ')}`);
    // committee roles under another / shortened name? search the dialog with keywords (SIT 2026-12-03, user's question)
    for (const kw of (process.env.QA_ROLE_KW ?? '').split(',').map((s) => s.trim()).filter(Boolean)) log(`search "${kw}": ${(await searchRoles(page, kw)).join(' | ') || '(none)'}`);
    for (const c of roleCodes(u.roleEn, u.roleBm, u.extra)) await addRole(page, ROLE_NAME[c]);
    log(`roles table: ${(await rolesTable(page)).join(' || ')}`);
    await dumpScreen(page, '05-role-added', log);
    return;
  }

  const results: Record<string, unknown> = fs.existsSync(RESULTS) ? JSON.parse(fs.readFileSync(RESULTS, 'utf8')) : {};
  const keep = () => fs.writeFileSync(RESULTS, JSON.stringify(results, null, 1));
  let done = 0;
  const max = Number(process.env.QA_MAX ?? 1000);
  const badPtj = new Set<string>();
  for (const u of mine) {
    if (done >= max) break;
    if (badPtj.has(u.ptj)) { results[u.login] = { ...u, result: 'ptj-not-searchable' }; keep(); continue; }
    const roles = roleCodes(u.roleEn, u.roleBm, u.extra).map((c) => ROLE_NAME[c]);
    const notMine = roles.filter((r) => !ASSIGNABLE.has(r) && !(admin === 'sys' && SYS_EXTRA.includes(r)));
    const before = dbUser(u.login);
    if (before) { if ((results[u.login] as { result?: string } | undefined)?.result !== 'created') results[u.login] = { ...u, result: 'exists', db: before }; log(`${u.login} exists already (user ${before.userId}, roles ${before.roles}): skipped`); continue; }
    // user 2026-12-03: committee staff (role not assignable by any admin) are created with Common User; the committee role
    // comes when they are appointed through the committee appointment workflow
    const fallback = notMine.length && process.env.QA_FALLBACK === 'COMMON_USER';
    if (notMine.length && !fallback) { log(`${u.login} ${u.roleEn}: role ${notMine.join(', ')} not assignable by a PTJ Admin: skipped`); results[u.login] = { ...u, result: 'role-not-assignable', roles }; keep(); continue; }
    log(`--- ${u.login} ${u.name} (${roles.join(', ')})`);
    let msgs: string[] = [];
    try {
      msgs = await createPtjUser(page, env.baseURL, u, EMAIL, log, fallback ? ['COMMON_USER'] : undefined);
    } catch (e) {
      log(`${u.login} FAILED before save: ${(e as Error).message}`);
      if (/not found in the PTJ search/.test((e as Error).message)) { badPtj.add(u.ptj); results[u.login] = { ...u, result: 'ptj-not-searchable' }; keep(); continue; }
      await dumpScreen(page, `fail-${u.login}`, log);
      results[u.login] = { ...u, result: 'failed', error: (e as Error).message, at: new Date().toISOString() };
      keep();
      throw e;
    }
    const after = dbUser(u.login);
    log(`${u.login} messages: ${msgs.join(' | ')} · DB: ${after ? `user ${after.userId} status ${after.status} roles ${after.roles}` : 'NOT FOUND'}`);
    results[u.login] = { ...u, result: after ? (fallback ? 'created-common-user' : 'created') : 'not-in-db', messages: msgs, db: after, at: new Date().toISOString() };
    keep();
    if (!after) { await dumpScreen(page, `nodb-${u.login}`, log); throw new Error(`${u.login}: saved but not in PM_USER (${msgs.join(' | ')})`); }
    done++;
  }
  log(`PTJ ${ptj}: created ${done} this run`);
});

test.afterEach(async ({ page }) => {
  if (process.env.QA_TOOL === "ptj-users-create") await ssoLogout(page, getEnv()).catch(() => {});
});
