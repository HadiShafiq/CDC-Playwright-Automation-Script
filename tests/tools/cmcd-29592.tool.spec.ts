// CR 29592 evidence (Catalogue / Codification Reports).
// SIT by default. UAT only with QA_ALLOW_UAT=1: a one-off user decision (2026-12-07) for this CR's UAT Evidence Pack -
// same login ID as the pack, password = the SIT "Officer (any)" row (the user says UAT uses the same password).
//
// QA_MODE=tooltip : READ-ONLY. "List of Pending Item Code Assignment": hover the Document No. info icon, screenshot EN + BM.
//                   Never clicks Generate.
// QA_MODE=queue   : READ-ONLY. Queue Generate Reports: page until each request id in QA_REQS ("115536:EN,115538:BM") is
//                   found, outline its row in red, screenshot, and download that row's report file.
//   TEST_ENV=sit QA_TOOL=cmcd29592 QA_MODE=tooltip QA_USER=<login id> npx playwright test tests/tools/cmcd-29592.tool.spec.ts --project=tools
import fs from 'node:fs';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { closeAnnouncement, ssoLogin, ssoLogout } from '../../support/mof/sso';
import { waitForAjaxIdle } from '../../support/primefaces';

type Lang = 'EN' | 'BM';
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);

// Switches the portal language; the language select lives on the dashboard only.
async function setLang(page: Page, lang: 'en_US' | 'ms_MY') {
  const sel = page.locator('#_82_languageId');
  if (!(await sel.count())) {
    await page.goto('/web/epapp/dashboard');
    await page.waitForLoadState('load');
    await waitForAjaxIdle(page);
    await closeAnnouncement(page).catch(() => {});
  }
  if ((await sel.count()) && (await sel.inputValue()) !== lang) {
    await sel.selectOption(lang);
    await page.waitForLoadState('load');
    await waitForAjaxIdle(page);
    await closeAnnouncement(page).catch(() => {});
  }
}

/** Opens the Reports menu and clicks the entry matching `name`; logs the visible menu links when it is missing. */
async function openReportsEntry(page: Page, lang: Lang, name: RegExp) {
  const menu = page.getByRole('menuitem', { name: lang === 'EN' ? /^Reports/ : /^Laporan/ }).first();
  await menu.hover();
  await menu.click();
  const link = page.getByRole('link', { name }).first();
  if (!(await link.isVisible().catch(() => false))) {
    const links = await page.evaluate(() =>
      [...document.querySelectorAll('a')].filter((a) => (a as HTMLElement).offsetParent).map((a) => (a.textContent ?? '').replace(/\s+/g, ' ').trim()).filter(Boolean),
    );
    console.log(`[${lang}] visible links: ${JSON.stringify(links.slice(0, 80))}`);
  }
  await link.click();
  await page.waitForLoadState('load');
  await waitForAjaxIdle(page);
}

async function openPendingItemCodeAssignment(page: Page, lang: Lang) {
  await openReportsEntry(page, lang, lang === 'EN' ? /^Catalogue \/ Codification/ : /^Laporan Katalog \/ Kodifikasi/);
  await page.locator('[id$="form:reportName_label"]').click();
  await page
    .locator('[id$="form:reportName_panel"]')
    .getByText(lang === 'EN' ? 'List of Pending Item Code Assignment' : 'Senarai Menunggu Penetapan Kod Item', { exact: true })
    .click();
  await waitForAjaxIdle(page);
}

async function tooltip(page: Page, outDir: string) {
  for (const lang of ['EN', 'BM'] as const) {
    await setLang(page, lang === 'EN' ? 'en_US' : 'ms_MY');
    await openPendingItemCodeAssignment(page, lang);
    const row = page.locator('tr', { has: page.getByText(lang === 'EN' ? 'Document No.' : 'No. Dokumen', { exact: true }) }).last();
    await row.locator('[class*="info"], [id*="info"], img, .ui-icon, i').first().hover();
    const tip = page.locator('.ui-tooltip').filter({ hasText: /CQ\d/ }).first();
    await tip.waitFor({ state: 'visible', timeout: 10_000 });
    // PrimeFaces fades the tooltip in: wait until it is fully opaque, or the screenshot shows it half transparent
    await tip.evaluate(
      (e) =>
        new Promise<void>((ok) => {
          const t0 = Date.now();
          const tick = () => (getComputedStyle(e).opacity === '1' || Date.now() - t0 > 5000 ? ok() : requestAnimationFrame(tick));
          tick();
        }),
    );
    console.log(`[${lang}] tooltip: "${(await tip.innerText()).trim()}"`);
    const fn = path.join(outDir, `CR29592_LPCAR_${lang}_Step16_DocumentNo_Tooltip.png`);
    await page.screenshot({ path: fn });
    console.log(`[${lang}] screenshot ${fn}`);
  }
}

async function queue(page: Page, outDir: string) {
  const reqs = (process.env.QA_REQS ?? '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => {
    const [id, lang] = s.split(':');
    return { id, lang: (lang === 'BM' ? 'BM' : 'EN') as Lang };
  });
  if (!reqs.length) throw new Error('Give QA_REQS, e.g. "115536:EN,115538:BM"');
  for (const { id, lang } of reqs) {
    await setLang(page, lang === 'EN' ? 'en_US' : 'ms_MY');
    await openReportsEntry(page, lang, lang === 'EN' ? /Queue Generate Report/i : /Penggiliran Penjanaan Laporan/i);
    const table = page.locator('[id$="form:rptRequestTable"]');
    await table.waitFor();
    // PrimeFaces data cells are role "gridcell": match the td text instead of a role
    const row = table.locator('tbody tr').filter({ has: page.locator('td', { hasText: new RegExp(`^\\s*${id}\\s*$`) }) });
    const pageIds = () =>
      table.locator('tbody tr').evaluateAll((rows) => rows.map((r) => [...r.querySelectorAll('td')].map((td) => (td.textContent ?? '').trim()).find((t) => /^\d{6}$/.test(t)) ?? '?'));
    for (let p = 1; p <= 400 && !(await row.count()); p++) {
      const ids = await pageIds();
      console.log(`[${lang}] page ${p}: ${ids[0]} .. ${ids[ids.length - 1]}`);
      if (ids.length && ids.every((x) => /^\d+$/.test(x) && Number(x) < Number(id))) break; // newest first: passed it
      const next = table.locator('.ui-paginator-next').first();
      if (await next.evaluate((e) => e.classList.contains('ui-state-disabled'))) break;
      await next.click();
      await waitForAjaxIdle(page);
    }
    if (!(await row.count())) {
      console.log(`[${lang}] request ${id}: NOT FOUND in the queue`);
      continue;
    }
    const cells = (await row.first().locator('td').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
    console.log(`[${lang}] request ${id}: ${JSON.stringify(cells)}`);
    await row.first().scrollIntoViewIfNeeded();
    // red box: the table CSS overrides row/cell borders, so lay an absolutely positioned box over the row
    await row.first().evaluate((e) => {
      const r = e.getBoundingClientRect();
      const box = document.createElement('div');
      box.id = 'qa-red-box';
      Object.assign(box.style, {
        position: 'absolute', left: `${r.left + scrollX - 2}px`, top: `${r.top + scrollY - 2}px`,
        width: `${r.width + 4}px`, height: `${r.height + 4}px`, border: '3px solid red', boxSizing: 'border-box',
        pointerEvents: 'none', zIndex: '99999',
      });
      document.body.appendChild(box);
    });
    const shot = path.join(outDir, `CR29592_LPCAR_${lang}_Step19_Queue_${id}.png`);
    await page.screenshot({ path: shot });
    console.log(`[${lang}] screenshot ${shot}`);
    await page.evaluate(() => document.getElementById('qa-red-box')?.remove());
    // the report file of that row (Action column)
    const action = row.first().locator('td').last().locator('a, button').first();
    if (!(await action.count())) {
      console.log(`[${lang}] request ${id}: no download action (status not ready?)`);
      continue;
    }
    const got = await Promise.race([
      page.waitForEvent('download', { timeout: 60_000 }).then((d) => ({ d })),
      page.context().waitForEvent('page', { timeout: 60_000 }).then((p) => ({ p })),
      action.click().then(() => new Promise<never>(() => {})),
    ]).catch((e) => ({ e }));
    if ('d' in got) {
      const fn = path.join(outDir, `CR29592_LPCAR_${lang}_Step22_Report_${id}_${got.d.suggestedFilename()}`);
      await got.d.saveAs(fn);
      console.log(`[${lang}] report saved ${fn}`);
    } else if ('p' in got) {
      await got.p.waitForLoadState('load').catch(() => {});
      const url = got.p.url();
      const res = await page.request.get(url);
      const fn = path.join(outDir, `CR29592_LPCAR_${lang}_Step22_Report_${id}.pdf`);
      fs.writeFileSync(fn, await res.body());
      console.log(`[${lang}] report opened in a tab, saved ${fn} (${res.headers()['content-type']})`);
      await got.p.close();
    } else {
      console.log(`[${lang}] request ${id}: download failed: ${String((got as { e: unknown }).e)}`);
    }
  }
}

test('cmcd29592 @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'cmcd29592');
  test.setTimeout(20 * 60_000);
  const env = getEnv();
  if (env.name === 'UAT' && process.env.QA_ALLOW_UAT !== '1') throw new Error('UAT needs QA_ALLOW_UAT=1 (one-off user decision)');
  const user = process.env.QA_USER ?? '';
  if (!user) throw new Error('Give QA_USER (login ID)');
  const pw =
    (await loadPasswordFor(env.name, user)) ??
    (await loadSharedOfficerPassword(env.name)) ??
    (env.name === 'UAT' ? await loadSharedOfficerPassword('SIT') : undefined);
  if (!pw) throw new Error('No password in .auth/credentials.xlsx for this user or "Officer (any)"');
  const mode = process.env.QA_MODE ?? 'tooltip';
  const outDir = path.resolve(__dirname, '..', '..', 'evidence', env.name, 'CR29592', mode, stamp);
  fs.mkdirSync(outDir, { recursive: true });

  await ssoLogin(page, env, user, pw, (m) => console.log(m.replace(user, '<user>')));
  try {
    if (mode === 'tooltip') await tooltip(page, outDir);
    else if (mode === 'queue') await queue(page, outDir);
    else throw new Error(`Unknown QA_MODE ${mode}`);
  } finally {
    await setLang(page, 'en_US').catch(() => {});
    await ssoLogout(page, env).catch(() => {});
  }
});
