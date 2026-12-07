// Procurement plan (PL: PP Procurement / PE Expenditure, statuses 30001-30014; 804 coverage, user 2026-12-07).
// READ-ONLY by default: Plan Officer opens Create Plan, picks QA_TYPE (Procurement | Expenditure) and the first plan year,
// and dumps the Plan Detail section (fields, selects, tables, buttons). Nothing is saved.
//   QA_TOOL=pp-plan QA_USER=250101010036 QA_TYPE=Procurement TEST_ENV=SIT npx playwright test tests/tools/pp-plan.tool.spec.ts --project=tools
import os from 'node:os';
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { createPlan, planTask } from '../../support/modules/pp/plan';
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('pp-plan @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'pp-plan');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const user = process.env.QA_USER ?? '250101010036';
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  if (process.env.QA_STEP === 'create') {
    // STATE-CHANGING: create + submit one plan (QA_APPROVERS = Plan Verification, Plan Approval logins)
    const no = await createPlan(page, env.baseURL, (m) => console.log(m), { type: (process.env.QA_TYPE as 'Procurement' | 'Expenditure') ?? 'Procurement', approvers: (process.env.QA_APPROVERS ?? '250101010037,250101010038').split(','), title: `QA AUTO PLAN ${new Date().toISOString().slice(0, 16)}` });
    console.log(`PLAN ${no}`);
    return;
  }
  if (process.env.QA_STEP === 'task') {
    // STATE-CHANGING: QA_USER opens the task of QA_PLAN and presses QA_BUTTON (Submit / Verify / Approve / Revise …)
    await planTask(page, env.baseURL, (m) => console.log(m), process.env.QA_PLAN!, process.env.QA_BUTTON ?? 'Submit', process.env.QA_TAB, process.env.QA_TASK_STATUS ? new RegExp(process.env.QA_TASK_STATUS, 'i') : undefined);
    return;
  }
  await page.goto(`${env.baseURL}/web/epapp/create-procurement-plan`);
  await pfIdle(page);
  const id = async (suffix: string) => page.evaluate((s) => (document.querySelector(`[id$="${s}_input"]`) as HTMLElement | null)?.id.replace(/_input$/, '') ?? '', suffix);
  await pfSelect(page, await id(':somPlanType'), process.env.QA_TYPE ?? 'Procurement');
  await pfIdle(page);
  const years = await page.evaluate(() => [...(document.querySelector('[id$=":somPlanYear_input"]') as HTMLSelectElement).options].map((o) => o.text.trim()).filter((t) => /\d{4}/.test(t)));
  console.log(`plan years offered: ${years.join(', ')}`);
  if (years.length) { await pfSelect(page, await id(':somPlanYear'), process.env.QA_YEAR ?? years[0]); await pfIdle(page); }
  await dumpScreen(page, `create ${process.env.QA_TYPE ?? 'Procurement'}`);
  if (process.env.QA_ADD === '1') {
    // the plan-detail "Add" (adds a row / opens the item form on the page; no Save)
    await page.getByRole('button', { name: 'Add', exact: true }).first().click();
    await pfIdle(page);
    await dumpScreen(page, `after Add ${process.env.QA_TYPE ?? 'Procurement'}`);
    if (process.env.QA_GL === '1') {
      // Expenditure row: the magnifier next to the Account Code of row 0 (Vot B) opens the GL account dialog
      await page.locator('[id$=":dtExpenditurePlanB:0:itSelectedGlAccount"]').locator('xpath=following::*[self::a or self::button or self::img][1]').click();
      await pfIdle(page);
      await dumpScreen(page, 'GL account dialog');
      const typeId = await page.evaluate(() => (document.querySelector('.ui-dialog:not([aria-hidden="true"]) [id$=":somAccType_input"], [id$=":somAccType_input"]') as HTMLElement | null)?.id.replace(/_input$/, '') ?? '');
      if (typeId) { await pfSelect(page, typeId, 'Belanja'); await pfIdle(page); }
      // cascade: class (QA_GLCLASS, default 02 Perkhidmatan dan Bekalan) → first sub class → first series
      for (const [suffix, want] of [[':glAccountCcId:somAccClass', process.env.QA_GLCLASS ?? '02'], [':glAccountCcId:somGoCode', ''], [':glAccountCcId:somGoSoCode', '']] as const) {
        const sid = (await page.evaluate((s) => (document.querySelector(`[id$="${s}_input"]`) as HTMLElement | null)?.id.replace(/_input$/, '') ?? '', suffix));
        const opts = await page.evaluate((s) => [...(document.querySelector(`[id$="${s}_input"]`) as HTMLSelectElement).options].map((o) => o.text.trim()).filter((t) => t && !/Select One/i.test(t)), suffix);
        console.log(`${suffix} options: ${opts.slice(0, 12).join(' / ')}`);
        const pick = want ? (opts.find((o) => o.startsWith(want)) ?? opts[0]) : opts[0];
        if (!pick) break;
        await pfSelect(page, sid, pick);
        await pfIdle(page);
      }
      await dumpScreen(page, 'GL cascade');
    }
  }
  console.log('READ-ONLY: nothing saved');
});
