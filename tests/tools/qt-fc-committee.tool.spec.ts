// Tender finalization (SF 62201, "Finalize FC Selection"): ERR-760280 "At least 1 member to represent JKR have to attend
// committee meeting" (SIT QT260000000004708, 2026-12-07). Opens the Procurement Board menu → "Update Committee" and reads
// the screen (QA_DRY=1, default: no change). With QA_APPLY=1 sets the Agency Representative of member QA_IC to "Jkr",
// (or QA_REP, e.g. "Treasury Secretary General / Representative" for BPK), saves and logs every message (no Submit of the finalization).
//   QA_TOOL=qt-fc-committee QA_QT=QT260000000004708 QA_USER=511205010033 [QA_APPLY=1 QA_IC=511205010034] TEST_ENV=SIT npx playwright test tests/tools/qt-fc-committee.tool.spec.ts
import os from 'node:os';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { clickButton, openTab, pageMessages, pfIdle, pfSelect } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

async function dump(page: Page, tag: string) {
  const info = await page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent;
    const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();
    const dialogs = [...document.querySelectorAll('.ui-dialog')].filter((d) => vis(d) && d.getAttribute('aria-hidden') !== 'true').map((d) => `${d.id}: ${clean((d as HTMLElement).innerText).slice(0, 600)}`);
    const selects = [...document.querySelectorAll('select')].filter((s) => vis(s.closest('.ui-selectonemenu') ?? s)).map((s) => `${s.id} = "${(s as HTMLSelectElement).selectedOptions[0]?.text ?? ''}" [${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).slice(0, 15).join(' / ')}] row: ${clean((s.closest('tr') as HTMLElement | null)?.innerText).slice(0, 120)}`);
    const buttons = [...document.querySelectorAll('button')].filter(vis).map((b) => `${clean((b as HTMLElement).innerText) || b.id}${(b as HTMLButtonElement).disabled ? ' (disabled)' : ''}`);
    const tables = [...document.querySelectorAll('table')].filter((t) => vis(t) && t.tHead).map((t) => `${clean(t.tHead!.innerText).slice(0, 200)} :: ${[...t.tBodies[0]?.rows ?? []].slice(0, 6).map((r) => clean((r as HTMLElement).innerText).slice(0, 160)).join(' || ')}`);
    return { url: location.pathname, dialogs, selects, buttons: [...new Set(buttons)], tables };
  });
  console.log(`\n===== ${tag} =====\nurl ${info.url}\nbuttons: ${info.buttons.join(' | ')}\ndialogs:\n  ${info.dialogs.join('\n  ')}\nselects:\n  ${info.selects.join('\n  ')}\ntables:\n  ${info.tables.join('\n  ')}`);
  const shot = path.join(os.tmpdir(), 'qa-probe', `fc-committee-${tag.replace(/\W+/g, '_')}.png`);
  await page.screenshot({ path: shot, fullPage: true });
  console.log(`screenshot: ${shot}`);
  console.log(`messages: ${(await pageMessages(page)).join(' | ')}`);
}

test('qt-fc-committee @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-fc-committee');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const qt = process.env.QA_QT!, user = process.env.QA_USER!;
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  await openTask(page, env.baseURL, qt, (m) => console.log(m));
  await openTab(page, 'Procurement Board');
  await pfIdle(page);
  await dump(page, 'procurement board');
  await clickButton(page, 'Update Committee');
  await pfIdle(page).catch(() => {});
  await page.waitForLoadState('networkidle').catch(() => {});
  await dump(page, 'after Update Committee');
  if (process.env.QA_APPLY !== '1') { console.log('DRY: nothing changed'); return; }
  const ic = process.env.QA_IC!;
  const sel = await page.evaluate((x) => {
    const row = [...document.querySelectorAll('tr')].find((r) => (r as HTMLElement).innerText.includes(x) && r.querySelector('select'));
    // the Agency Representative select (the row also has the meeting Role select)
    return row ? [...row.querySelectorAll('select')].filter((s) => [...(s as HTMLSelectElement).options].some((o) => o.text.trim() === 'Jkr')).map((s) => s.id.replace(/_input$/, '')) : [];
  }, ic);
  console.log(`agency representative select in ${ic}'s row: ${sel.join(', ')}`);
  if (sel.length !== 1) throw new Error(`expected one Agency Representative select in the row of ${ic}, found ${sel.length}`);
  await pfSelect(page, sel[0], process.env.QA_REP ?? 'Jkr'); // ERR-760280 needs a JKR member, ERR-760281 a BPK one ("Treasury Secretary General / Representative")
  await pfIdle(page);
  await dump(page, 'after Jkr');
  // "Remark is mandatory. (ERR-100022)" on Update (SIT 2026-12-07): fill the empty visible remark box(es)
  const filled = await page.evaluate((r) => {
    let n = 0;
    document.querySelectorAll('textarea').forEach((t) => {
      const ta = t as HTMLTextAreaElement;
      if (ta.offsetWidth && !ta.disabled && !ta.readOnly && !ta.value && !ta.closest('.ui-dialog')) { ta.value = r; ta.dispatchEvent(new Event('change', { bubbles: true })); n++; }
    });
    return n;
  }, 'Wakil JKR dikemas kini (ujian automasi QA)');
  console.log(`remark boxes filled: ${filled}`);
  await clickButton(page, 'Update');
  await pfIdle(page).catch(() => {});
  await page.waitForLoadState('networkidle').catch(() => {});
  await dump(page, 'after Update');
});
