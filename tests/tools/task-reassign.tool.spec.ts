// Hand the open BPM task of a document to another officer of the same PTJ, through the screen (user request 2026-12-16):
// Profile Management > Organisation and User Administration > Task Reassignment, as that PTJ's PTJ Admin.
//   TEST_ENV=SIT QA_TOOL=task-reassign QA_USER=<PTJ admin> QA_FROM=<login> QA_TO=<login> QA_DOCS=LA..,LA.. [QA_DRY=1]
//     npx playwright test tests/tools/task-reassign.tool.spec.ts --project=tools --workers=1 --reporter=list
// Only an open task still held by QA_FROM is moved (SIT DB, before and after), the document status must not change, and
// the first document that is not confirmed stops the rest. Never touches the Remove / Remove All buttons of the screen.
import { expect, test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { openTasks } from '../../support/core/bpm-tasks';
import { sitQuery } from '../../support/core/sit-db';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pageMessages, pfIdle } from '../../support/modules/qt/pf';

const laStatus = (no: string) => sitQuery(`select w.status_id from ngep_sit.sc_loa l join ngep_sit.sc_workflow_status w on w.doc_id = l.loa_id
  and w.doc_type = 'LA' and w.is_current = 1 where l.loa_no = '${no}'`).map((r) => r[0]).join(',');

test.afterEach(async ({ page }) => { if (process.env.QA_TOOL === 'task-reassign') await ssoLogout(page, getEnv()).catch(() => {}); });

test('task-reassign @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'task-reassign');
  test.setTimeout(30 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const [user, from, to] = ['QA_USER', 'QA_FROM', 'QA_TO'].map((k) => (process.env[k] ?? '').trim());
  const docs = (process.env.QA_DOCS ?? '').split(',').map((d) => d.trim()).filter(Boolean);
  if (![user, from, to].every((x) => /^\w+$/.test(x)) || !docs.length || !docs.every((d) => /^LA\d{15}$/.test(d))) throw new Error('QA_USER, QA_FROM, QA_TO and QA_DOCS (LA numbers) are required');
  const password = await loadPasswordFor(env.name, user);
  if (!password) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, password, (m) => console.log(m));
  for (const doc of docs) {
    const before = openTasks(doc);
    if (before.length === 1 && before[0].assignees.join() === to) { console.log(`${doc}: already with ${to}, skipped`); continue; }
    if (before.length !== 1 || before[0].assignees.join() !== from) throw new Error(`${doc}: expected one open task held by ${from}, found ${JSON.stringify(before.map((t) => [t.activity, t.assignees]))}`);
    const status = laStatus(doc);
    await page.goto(`${env.baseURL}/web/epapp/task-reassignment`);
    await pfIdle(page);
    await page.locator('[id$="form:docNo"]').fill(doc);
    await page.locator('[id$="form:cbSearchTask"]').click();
    await pfIdle(page);
    // the search first lists the holder(s) of the task; the task itself shows after picking one
    const holder = page.locator('select[id$=":reassigneeList"]');
    await expect(holder.locator(`option[value="${from}"]`)).toHaveCount(1, { timeout: 30_000 });
    await holder.selectOption(from);
    await pfIdle(page);
    const row = page.locator('[id$="form:dtTaskAssignResult_data"] tr', { hasText: doc });
    await expect(row).toHaveCount(1, { timeout: 30_000 });
    await row.locator('.ui-chkbox-box').first().click();
    await pfIdle(page);
    await page.locator('[id$="form:bulkReassignBtnId"]').click();
    await pfIdle(page);
    const dialog = page.locator('[id$="form:dlTaskReassignment"]');
    const target = dialog.locator('[id$="form:dtTaskReassign_data"] tr').filter({ has: page.getByText(to, { exact: true }) });
    await expect(target).toHaveCount(1, { timeout: 30_000 });
    const name = (await target.innerText()).replace(/\s+/g, ' ');
    if (process.env.QA_DRY === '1') { console.log(`${doc}: DRY, could go to ${name}; nothing assigned`); continue; }
    await target.locator('td').first().click();
    await pfIdle(page);
    await expect(target).toHaveAttribute('aria-selected', 'true');
    await dialog.getByRole('button', { name: 'Assign', exact: true }).click();
    await pfIdle(page);
    const sure = page.locator('.ui-dialog:visible').filter({ hasText: 'Are you sure to perform task reassignment' }).last();
    await sure.getByRole('button', { name: 'Yes', exact: true }).click();
    await pfIdle(page);
    await page.waitForTimeout(2000);
    const asked = await page.locator('.ui-dialog:visible').evaluateAll((ds) => ds.map((d) => (d as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 250)));
    console.log(`${doc}: Assign + Yes pressed for ${name}; messages ${JSON.stringify(await pageMessages(page))}; dialogs ${JSON.stringify(asked)}`);
    await page.screenshot({ path: test.info().outputPath(`${doc}.png`), fullPage: true });
    const end = Date.now() + 60_000;
    let now = openTasks(doc);
    while (Date.now() < end && !(now.length === 1 && now[0].assignees.join() === to)) { await page.waitForTimeout(5000); now = openTasks(doc); }
    const after = laStatus(doc);
    if (!(now.length === 1 && now[0].assignees.join() === to) || after !== status) throw new Error(`${doc}: NOT confirmed. Task ${JSON.stringify(now.map((t) => [t.activity, t.assignees]))}, status ${status} -> ${after}; stopped, check before any retry`);
    console.log(`${doc}: "${now[0].activity}" ${from} -> ${to} (SIT DB), status still ${after}`);
  }
});
