// A QT task from the Task List (804 coverage, 2026-12-07): open it as QA_USER and dump the side tabs QA_TABS (comma list).
// READ-ONLY by default. Used to map the Briefing / Site Visit tab (BSV → 60008, DAR 63557-63561, PTJ 60300-60302).
//   QA_TOOL=qt-task QA_QT=QT260000000004538 QA_USER=881204115188 QA_TABS="Briefing / Site Visit" TEST_ENV=SIT npx playwright test tests/tools/qt-task.tool.spec.ts --project=tools
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { addBriefing, reviseWithBriefing } from '../../support/modules/qt/docprep';
import { openTab, pageMessages, pfIdle } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';
import { dumpScreen } from '../../support/modules/screen-dump';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-task @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-task');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const qt = process.env.QA_QT!, user = process.env.QA_USER!;
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  if (process.env.QA_STEP === 'tech') {
    // STATE-CHANGING: Technical Support Option QA_ACTION (Publish, Close …) as QA_USER (830830112233)
    const { techAction } = await import('../../support/modules/qt/supplier');
    const r = await techAction({ page, baseURL: env.baseURL, log: (m: string) => console.log(m) } as never, qt, process.env.QA_ACTION ?? 'Publish');
    console.log(`tech: ${r.messages.join(' | ')}`);
    return;
  }
  if (process.env.QA_STEP === 'revise-bsv') {
    // STATE-CHANGING: Revise QT Schedule with a Briefing → Submit (60006 → 60005)
    const r = await reviseWithBriefing({ page, baseURL: env.baseURL, log: (m: string) => console.log(m) } as never, qt);
    console.log(`revise: ${r.messages.join(' | ')}`);
    return;
  }
  await openTask(page, env.baseURL, qt, (m) => console.log(m), 8, process.env.QA_TASK_STATUS ? new RegExp(process.env.QA_TASK_STATUS, 'i') : undefined);
  await pfIdle(page);
  console.log(`url ${page.url().replace(env.baseURL, '')}`);
  console.log(`tabs: ${(await page.locator('li.ui-tabmenuitem:visible').allInnerTexts()).map((t) => t.trim()).join(' | ')}`);
  await dumpScreen(page, `qt-task ${qt} task ${process.env.QA_TASK_STATUS ?? ''}`);
  if (process.env.QA_TASK_PRESS) {
    // STATE-CHANGING: press QA_TASK_PRESS (e.g. Submit on Finalize Attendance) and confirm
    const { pressAndConfirm } = await import('../../support/modules/qt/pf');
    if (process.env.QA_REMARK) await page.locator('textarea:visible:not([readonly]):not([disabled])').last().fill(process.env.QA_REMARK);
    console.log(`press ${process.env.QA_TASK_PRESS}:${JSON.stringify(await pressAndConfirm(page, process.env.QA_TASK_PRESS))}`);
    await dumpScreen(page, `qt-task ${qt} after ${process.env.QA_TASK_PRESS}`);
    return;
  }
  for (const t of (process.env.QA_TABS ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
    await openTab(page, t);
    await pfIdle(page);
    await dumpScreen(page, `qt-task ${qt} ${t}`);
  }
  // QA_BRIEF=1: fill the Briefing dialog with addBriefing and stop (UI only, the page is not saved)
  if (process.env.QA_BRIEF) {
    console.log(await addBriefing(page, 3));
    console.log(`messages: ${(await pageMessages(page)).join(' | ')}`);
    await dumpScreen(page, `qt-task ${qt} briefing`);
  }
  // QA_ADD=1: press the first visible "Add" (Briefing Details) and dump its dialog (UI only, nothing saved)
  if (process.env.QA_ADD) {
    await page.getByRole('button', { name: 'Add', exact: true }).first().click();
    await pfIdle(page);
    await dumpScreen(page, `qt-task ${qt} add`);
    const dlg = page.locator('.ui-dialog:visible').last();
    console.log(`dialog fields: ${JSON.stringify(await dlg.evaluate((d) => [...d.querySelectorAll('label, input, select, textarea, button')].filter((e) => (e as HTMLElement).offsetParent).map((e) => e.tagName === 'LABEL' ? `L:${(e as HTMLElement).innerText.trim()}` : `${e.tagName.toLowerCase()}#${e.id.split(':').pop()}${e.tagName === 'SELECT' ? ` [${[...(e as HTMLSelectElement).options].map((o) => o.text.trim()).join('/')}]` : ''}${(e as HTMLElement).innerText?.trim() ? ` "${(e as HTMLElement).innerText.trim().slice(0, 30)}"` : ''}`)).catch(() => 'no dialog'))}`);
  }
  // QA_LATE=1 (Finalize Attendance, after the briefing date): press the briefing row's Action icon and dump the dialog
  // (BSA 63500 late registration; nothing saved here)
  if (process.env.QA_LATE) {
    const row = page.locator('tr[data-ri]:visible').filter({ hasText: 'Taklimat QA automation' }).first();
    await row.locator('a, button, img').last().click();
    await pfIdle(page);
    await dumpScreen(page, `qt-task ${qt} late registration`);
    console.log(`messages: ${(await pageMessages(page)).join(' | ')}`);
    if (!process.env.QA_LATE_SUPPLIER && process.env.QA_PRESS) {
      // STATE-CHANGING: press QA_PRESS (Complete) on the saved late registration page
      const { pressAndConfirm } = await import('../../support/modules/qt/pf');
      console.log(`press ${process.env.QA_PRESS}: ${JSON.stringify(await pressAndConfirm(page, process.env.QA_PRESS))}`);
      await dumpScreen(page, `qt-task ${qt} late after ${process.env.QA_PRESS}`);
      return;
    }
    await page.getByRole('button', { name: 'Add', exact: true }).click();
    await pfIdle(page);
    const dlg = page.locator('.ui-dialog:visible').last();
    console.log(`add dialog: ${(await dlg.innerText().catch(() => 'none')).replace(/\s+/g, ' ').slice(0, 600)}`);
    console.log(`add selects: ${JSON.stringify(await dlg.locator('select').evaluateAll((ss) => ss.map((s) => [...(s as HTMLSelectElement).options].map((o) => o.text.trim()))).catch(() => []))}`);
    await dumpScreen(page, `qt-task ${qt} late add`);
    // QA_LATE_SUPPLIER: search by company name and Select it (UI only); QA_PRESS=Save|Complete then presses that button
    if (process.env.QA_LATE_SUPPLIER) {
      const { pfSelect } = await import('../../support/modules/qt/pf');
      const selId = (await dlg.locator('select').first().getAttribute('id'))!.replace(/_input$/, '');
      await pfSelect(page, selId, 'Business / Company Name');
      await pfIdle(page);
      await dlg.locator('input[type=text]:not([id$="_focus"])').first().fill(process.env.QA_LATE_SUPPLIER);
      await dlg.getByRole('button', { name: 'Search', exact: true }).click();
      await pfIdle(page);
      await dlg.locator('tr[data-ri]').filter({ hasText: process.env.QA_LATE_SUPPLIER }).first().locator('.ui-chkbox-box').click();
      await pfIdle(page);
      await dlg.getByRole('button', { name: 'Select', exact: true }).click();
      await pfIdle(page);
      await dumpScreen(page, `qt-task ${qt} late selected`);
      console.log(`messages: ${(await pageMessages(page)).join(' | ')}`);
      if (process.env.QA_PRESS) {
        // STATE-CHANGING: tick Attendance for the first authorized personnel, then press QA_PRESS
        const att = page.locator('table:has(th:has-text("Attendance")) tbody tr[data-ri]:visible').first();
        await att.locator('td').last().locator('div.ui-chkbox-box').first().click();
        await pfIdle(page);
        const { pressAndConfirm } = await import('../../support/modules/qt/pf');
        const msgs = await pressAndConfirm(page, process.env.QA_PRESS);
        console.log(`press ${process.env.QA_PRESS}: ${JSON.stringify(msgs)}`);
        await dumpScreen(page, `qt-task ${qt} late after ${process.env.QA_PRESS}`);
        return;
      }
    }
  }
  console.log('READ-ONLY: nothing saved');
});
