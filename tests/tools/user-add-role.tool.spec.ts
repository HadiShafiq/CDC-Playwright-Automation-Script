// Add one role to an EXISTING SIT user as the system administrator (user 2026-12-28: "boleh tambah roles desk officer guna
// acc sys saya benarkan" — Desk Officer Procurement Board B for 520107000012, PTJ 52010700, so the Add Procurement Board
// Secretary search offers him). SIT only.
//   QA_TOOL=user-add-role QA_LOGIN=520107000012 QA_ROLE="Desk Officer Procurement Board B" [QA_DRY=1]
// QA_DRY=1 opens the user, adds the role on screen and stops before Save (screens dumped). Otherwise Save, then the
// role is checked in PM_USER_ROLE (read-only).
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { sitQuery } from '../../support/core/sit-db';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { addRole, dumpScreen, rolesTable, saveUser } from '../../support/modules/pm/ptj-user';
import { clickButton, openTab, pageMessages, pfIdle, pfSelect } from '../../support/modules/qt/pf';

const roles = (login: string) =>
  sitQuery(`select listagg(x.role_code, ',') within group (order by x.role_code) from ngep_sit.pm_user u join ngep_sit.pm_user_org o on o.user_id = u.user_id and o.record_status = 1
    join ngep_sit.pm_user_role x on x.user_org_id = o.user_org_id and x.record_status = 1 where u.login_id = '${login.replace(/\D/g, '')}'`)[0]?.[0] ?? '';

test('user-add-role @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'user-add-role');
  test.setTimeout(20 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const log = (m: string) => console.log(m);
  const login = process.env.QA_LOGIN!;
  const role = process.env.QA_ROLE!;
  if (!/^\d{12}$/.test(login) || !role) throw new Error('QA_LOGIN (12 digits) and QA_ROLE are required');
  log(`${login} roles before: ${roles(login)}`);
  const pw = await loadPasswordFor(env.name, 'sys');
  if (!pw) throw new Error('no password for sys');
  await ssoLogin(page, env, 'sys', pw, log);

  await page.goto(`${env.baseURL}/web/epapp/user`);
  await pfIdle(page);
  await dumpScreen(page, '01-user-search', log);
  // search (SIT 2026-12-28): Organisation Category Federal Government (default) + Organisation Type "Pusat Tanggungjawab
  // (PTJ)" are mandatory, plus one other field: Identification No. = the login
  const typeId = await page.evaluate(() => [...document.querySelectorAll('select')].find((x) => [...(x as HTMLSelectElement).options].some((o) => /Pusat Tanggungjawab/i.test(o.text)))?.id.replace(/_input$/, '') ?? '');
  if (!typeId) throw new Error('user search: no Organisation Type menu offering Pusat Tanggungjawab (PTJ)');
  const ptjOpt = await page.evaluate((id) => [...(document.getElementById(id + '_input') as HTMLSelectElement).options].find((o) => /Pusat Tanggungjawab/i.test(o.text))!.text.trim(), typeId);
  await pfSelect(page, typeId, ptjOpt);
  await pfIdle(page);
  await page.locator('xpath=//*[normalize-space(text())="Identification No."]/following::input[@type="text"][1]').first().fill(login);
  await clickButton(page, 'Search');
  await pfIdle(page);
  await dumpScreen(page, '02-search-result', log);
  const row = page.locator('tbody tr[data-ri]').filter({ hasText: login }).first();
  if (!(await row.count())) throw new Error(`${login} not found by the user search (nothing changed)`);
  // open the record: the link in the row (login or name), else the row's Edit/Update button
  // the row's Role icon only lists the roles: the Action column's pencil (last link of the row) opens the record
  const link = row.locator('a').last();
  if (!(await link.count())) throw new Error(`${login}: no Action link in the result row (nothing changed)`);
  await link.click();
  await pfIdle(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await dumpScreen(page, '03-user-open', log);
  const edit = page.getByRole('button', { name: /^(Edit|Update)$/ }).or(page.getByRole('link', { name: /^(Edit|Update)$/ }));
  if (await edit.filter({ visible: true }).count()) { await edit.filter({ visible: true }).first().click(); await pfIdle(page); log('edit mode'); }
  await openTab(page, 'Authorisation');
  await pfIdle(page);
  const before = await rolesTable(page);
  log(`roles table: ${before.join(' || ')}`);
  if (before.some((r) => r.replace(/\s+(Active|Inactive)$/i, "").trim().toUpperCase() === role.toUpperCase())) { log(`${role} already listed: nothing to do`); return; }
  await addRole(page, role);
  log(`roles table after add: ${(await rolesTable(page)).join(' || ')}`);
  await dumpScreen(page, '04-role-added', log);
  if (process.env.QA_DRY === '1') { log('DRY: stopped before Save (nothing saved)'); return; }
  // this screen saves with "Update" (SIT 2026-12-28), then an "Are you sure" Yes when asked
  await page.getByRole('button', { name: 'Update', exact: true }).or(page.getByRole('link', { name: 'Update', exact: true })).filter({ visible: true }).first().click();
  await pfIdle(page);
  const yes = page.locator('.ui-dialog:visible, .ui-confirm-dialog:visible').getByRole('button', { name: /^(Yes|OK)$/ });
  if (await yes.count()) { log(`confirm: ${(await page.locator('.ui-dialog:visible').first().innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 150)} -> Yes`); await yes.first().click(); await pfIdle(page); }
  await page.waitForLoadState('networkidle').catch(() => {});
  const msgs = await pageMessages(page);
  void saveUser;
  log(`save: ${msgs.join(' | ') || 'no message'}`);
  const after = roles(login);
  log(`${login} roles after (SIT DB): ${after}`);
  if (/^Desk Officer Procurement Board B$/i.test(role) ? !/PBB_SECRETARY/.test(after) : /^Desk Officer Procurement Board$/i.test(role) && !/PPB_SECRETARY/.test(after)) throw new Error(`role not in PM_USER_ROLE after Save (${after}); messages: ${msgs.join(' | ')}`);
  void pageMessages;
});

test.afterEach(async ({ page }) => {
  if (process.env.QA_TOOL === 'user-add-role') await ssoLogout(page, getEnv()).catch(() => {});
});
