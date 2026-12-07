// Procurement plan (PL: PP Procurement / PE Expenditure, statuses 30001-30014; 804 coverage, user 2026-12-07).
// READ-ONLY by default: Plan Officer opens Create Plan, picks QA_TYPE (Procurement | Expenditure) and the first plan year,
// and dumps the Plan Detail section (fields, selects, tables, buttons). Nothing is saved.
//   QA_TOOL=pp-plan QA_USER=250101010036 QA_TYPE=Procurement TEST_ENV=SIT npx playwright test tests/tools/pp-plan.tool.spec.ts --project=tools
import os from 'node:os';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { createPlan, planTask } from '../../support/modules/pp/plan';
import { pageMessages, pfIdle, pfSelect } from '../../support/modules/qt/pf';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

export async function dumpScreen(page: Page, tag: string) {
  const info = await page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent;
    const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();
    const label = (e: Element) => { let n: Element | null = e; for (let i = 0; i < 4 && n; i++) { n = n.parentElement; const t = clean((n as HTMLElement | null)?.innerText); if (t) return t.slice(0, 80); } return ''; };
    const inputs = [...document.querySelectorAll('input[type=text], textarea, input:not([type])')].filter(vis).map((i) => `${(i as HTMLInputElement).readOnly ? '(ro) ' : ''}${i.id} = "${(i as HTMLInputElement).value}" | ${label(i)}`);
    const selects = [...document.querySelectorAll('select')].filter((s) => vis(s.closest('.ui-selectonemenu') ?? s)).map((s) => `${s.id} = "${(s as HTMLSelectElement).selectedOptions[0]?.text ?? ''}" [${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).slice(0, 20).join(' / ')}]`);
    const buttons = [...new Set([...document.querySelectorAll('button')].filter(vis).map((b) => `${clean((b as HTMLElement).innerText) || b.id}${(b as HTMLButtonElement).disabled ? ' (disabled)' : ''}`))];
    const tables = [...document.querySelectorAll('table')].filter((t) => vis(t) && t.tHead && clean(t.tHead.innerText)).map((t) => `${clean(t.tHead!.innerText).slice(0, 250)} :: ${[...t.tBodies[0]?.rows ?? []].slice(0, 4).map((r) => clean((r as HTMLElement).innerText).slice(0, 150)).join(' || ')}`);
    const dialogs = [...document.querySelectorAll('.ui-dialog')].filter((d) => vis(d) && d.getAttribute('aria-hidden') !== 'true').map((d) => clean((d as HTMLElement).innerText).slice(0, 400));
    return { inputs, selects, buttons, tables, dialogs, text: clean(document.querySelector('form')?.textContent).slice(0, 900) };
  });
  console.log(`\n===== ${tag} =====\nbuttons: ${info.buttons.join(' | ')}\ninputs:\n  ${info.inputs.join('\n  ')}\nselects:\n  ${info.selects.join('\n  ')}\ntables:\n  ${info.tables.join('\n  ')}\ndialogs: ${info.dialogs.join(' || ')}\ntext: ${info.text}`);
  const shot = path.join(os.tmpdir(), 'qa-probe', `pp-${tag.replace(/\W+/g, '_')}.png`);
  await page.screenshot({ path: shot, fullPage: true });
  console.log(`screenshot: ${shot}\nmessages: ${(await pageMessages(page)).join(' | ')}`);
}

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
    await planTask(page, env.baseURL, (m) => console.log(m), process.env.QA_PLAN!, process.env.QA_BUTTON ?? 'Submit');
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
