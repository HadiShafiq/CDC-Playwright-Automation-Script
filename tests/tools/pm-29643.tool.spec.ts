// CR 29643 evidence (PM System Parameters > Constant Rules, rule SMRP). SIT only.
// QA_MODE=explore : READ-ONLY. Log in, open Constant Rules, select the rule, dump labels + screenshots.
//   TEST_ENV=SIT QA_TOOL=pm29643 QA_MODE=explore QA_USER=<login id> npx playwright test tests/tools/pm-29643.tool.spec.ts --project=tools
import fs from 'node:fs';
import path from 'node:path';
import { test, type Locator, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { closeAnnouncement, ssoLogin, ssoLogout } from '../../support/mof/sso';
import { waitForAjaxIdle } from '../../support/primefaces';

const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);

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

const visibleLinks = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('a, [role=menuitem]')]
      .filter((a) => (a as HTMLElement).offsetParent)
      .map((a) => (a.textContent ?? '').replace(/\s+/g, ' ').trim())
      .filter(Boolean),
  );

const RT = '[id$="form:settingTabId:ruleTypeTableID"]';
const VT = '[id$="form:settingTabId:ruleTypeValueTableID"]';

async function gotoFirstPage(page: Page, table: string) {
  const first = page.locator(`${table} .ui-paginator-first`).first();
  if ((await first.count()) && !(await first.evaluate((e) => e.classList.contains('ui-state-disabled')))) {
    await first.click();
    await waitForAjaxIdle(page);
  }
}

async function nextPage(page: Page, table: string) {
  const next = page.locator(`${table} .ui-paginator-next`).first();
  if (!(await next.count()) || (await next.evaluate((e) => e.classList.contains('ui-state-disabled')))) return false;
  await next.click();
  await waitForAjaxIdle(page);
  return true;
}

/** Every Rule Type row over all pages: [rule type, data type]. */
async function allRuleTypes(page: Page) {
  await gotoFirstPage(page, RT);
  const out: string[][] = [];
  do {
    out.push(...(await page.locator(`${RT} tbody tr`).evaluateAll((rs) => rs.map((r) => [...r.querySelectorAll('td')].map((td) => (td.textContent ?? '').trim())))));
  } while (await nextPage(page, RT));
  await gotoFirstPage(page, RT);
  return out;
}

/** Pages to the rule and clicks its row; returns the page number. */
async function selectRule(page: Page, name: RegExp) {
  await gotoFirstPage(page, RT);
  for (let p = 1; p <= 20; p++) {
    const row = page.locator(`${RT} tbody tr`).filter({ has: page.locator('td', { hasText: name }) });
    if (await row.count()) {
      await row.first().locator('td').first().click();
      await waitForAjaxIdle(page);
      return p;
    }
    if (!(await nextPage(page, RT))) break;
  }
  throw new Error(`Rule ${name} not found`);
}

/** Value rows on the current value page: value, eff, exp, enabled flags. */
async function valueRows(page: Page) {
  return page.locator(`${VT} tbody tr`).evaluateAll((rs) =>
    rs.map((r) => {
      const q = (s: string) => r.querySelector(s) as HTMLInputElement | null;
      const v = q('input[id$="numberValueId"]');
      const ef = q('input[id$="ruleValeffDateId_input"]');
      const ex = q('input[id$="ruleConfigexpDateId_input"]');
      const del = r.querySelector('td:last-child a, td:last-child button, td:last-child span, td:last-child img') as HTMLElement | null;
      return {
        value: v?.value ?? (r.querySelector('td')?.textContent ?? '').trim(),
        valueEditable: !!v && !v.disabled && !v.readOnly,
        eff: ef?.value ?? '', effEditable: !!ef && !ef.disabled && !ef.readOnly,
        exp: ex?.value ?? '', expEditable: !!ex && !ex.disabled && !ex.readOnly,
        effPicker: !!r.querySelector('[id$="ruleValeffDateId"] .ui-datepicker-trigger'),
        expPicker: !!r.querySelector('[id$="ruleConfigexpDateId"] .ui-datepicker-trigger'),
        del: del ? `${del.tagName}.${del.className} ${del.getAttribute('disabled') ?? ''} ${del.getAttribute('aria-disabled') ?? ''}` : '',
      };
    }),
  );
}

type Lang = 'EN' | 'BM';
const L = {
  EN: { sp: 'System Parameters', tab: /Constant Rules/, rule: /Restriction Period to Update Personnel/ },
  BM: { sp: 'Parameter Sistem', tab: /Penetapan Peraturan/, rule: /Tempoh Sekatan Kemaskini Seksyen Maklumat Personel/ },
};

async function openConstantRules(page: Page, lang: Lang) {
  await setLang(page, lang === 'EN' ? 'en_US' : 'ms_MY');
  await page.goto('/web/epapp/system-configuration');
  await page.waitForLoadState('load');
  await waitForAjaxIdle(page);
  await closeAnnouncement(page).catch(() => {});
  await page.getByText(L[lang].sp, { exact: true }).first().click();
  await page.waitForLoadState('load');
  await waitForAjaxIdle(page);
  await page.getByRole('tab', { name: L[lang].tab }).first().click();
  await waitForAjaxIdle(page);
}

async function messages(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll('.ui-messages, .ui-growl, .ui-message, .ui-confirm-dialog, .ui-dialog')]
      .filter((e) => (e as HTMLElement).offsetParent || getComputedStyle(e).display !== 'none')
      .map((e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim())
      .filter(Boolean),
  );
}

async function probe(page: Page, outDir: string) {
  await openConstantRules(page, 'EN');
  await selectRule(page, L.EN.rule);
  await page.locator('[id$="form:settingTabId:addTypeValueButton"]').click();
  await waitForAjaxIdle(page);
  await page.screenshot({ path: path.join(outDir, '10_after_add.png'), fullPage: true });
  console.log('VALUES after add:', JSON.stringify(await valueRows(page)));
  console.log('PAGER:', await page.locator(`${VT} .ui-paginator-current, ${VT}_paginator_bottom`).first().innerText().catch(() => ''));
  await page.locator('[id$="form:settingTabId:ruleCatalogSaveBtn"]').click();
  await waitForAjaxIdle(page);
  await page.screenshot({ path: path.join(outDir, '11_after_save_click.png'), fullPage: true });
  console.log('MSG after save click:', JSON.stringify(await messages(page)));
}

// ---------- execution ----------
const SAVE = '[id$="form:settingTabId:ruleCatalogSaveBtn"]';
const ADD = '[id$="form:settingTabId:addTypeValueButton"]';
const SAVE_YES = '[id$="form:settingTabId:saveInfoDlg:yesWithLoadId"]';
const DEL_YES = '[id$="form:settingTabId:ruleValueDeleteId:yesWithResetId"]';
const DEL_NO = '[id$="form:settingTabId:ruleValueDeleteId:noWithoutActionId"]';

type Rec = { id: string; lang: Lang; observed: string; shots: string[] };
const results: Rec[] = [];
let OUT = '';
let SHOT_N = 0;

async function shownMessages(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll('.ui-messages-error, .ui-messages-info, .ui-messages-warn, .ui-messages-fatal')]
      .filter((e) => (e as HTMLElement).offsetParent)
      .map((e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim())
      .filter(Boolean),
  ).then((a) => [...new Set(a)]);
}

async function redBox(page: Page, sel: Locator | null) {
  await page.evaluate(() => document.querySelectorAll('.qa-red-box').forEach((e) => e.remove()));
  if (!sel || !(await sel.count())) return;
  for (const el of await sel.all()) {
    await el.scrollIntoViewIfNeeded().catch(() => {});
    await el.evaluate((e) => {
      const r = e.getBoundingClientRect();
      const box = document.createElement('div');
      box.className = 'qa-red-box';
      Object.assign(box.style, {
        position: 'absolute', left: `${r.left + scrollX - 3}px`, top: `${r.top + scrollY - 3}px`, width: `${r.width + 6}px`,
        height: `${r.height + 6}px`, border: '3px solid red', boxSizing: 'border-box', pointerEvents: 'none', zIndex: '99999',
      });
      document.body.appendChild(box);
    });
  }
}

/** Screenshot for one step; `mark` = elements outlined in red. */
async function shot(page: Page, rec: Rec, desc: string, mark: Locator | null = null, full = false) {
  await redBox(page, mark);
  SHOT_N++;
  const fn = path.join(OUT, `${String(SHOT_N).padStart(2, '0')}_CR${rec.id}_${rec.lang}_${desc}.png`);
  await page.screenshot({ path: fn, fullPage: full });
  await redBox(page, null);
  rec.shots.push(path.basename(fn));
}

function begin(id: string, lang: Lang): Rec {
  const r: Rec = { id, lang, observed: '', shots: [] };
  results.push(r);
  console.log(`\n=== ${id} (${lang})`);
  return r;
}
function note(rec: Rec, s: string) {
  rec.observed += (rec.observed ? '\n' : '') + s;
  console.log(`  ${rec.id}: ${s}`);
}

async function lastValuePage(page: Page) {
  const last = page.locator(`${VT} .ui-paginator-last`).first();
  if ((await last.count()) && !(await last.evaluate((e) => e.classList.contains('ui-state-disabled')))) {
    await last.click();
    await waitForAjaxIdle(page);
  }
}

async function openRule(page: Page, lang: Lang) {
  await openConstantRules(page, lang);
  await selectRule(page, L[lang].rule);
}

/** Adds a line and returns its row (last row of the last value page). */
async function addLine(page: Page) {
  await page.locator(ADD).click();
  await waitForAjaxIdle(page);
  await lastValuePage(page);
  return page.locator(`${VT} tbody tr`).last();
}

async function setDate(row: Locator, which: 'eff' | 'exp', ddmmyyyy: string) {
  const inp = row.locator(which === 'eff' ? 'input[id$="ruleValeffDateId_input"]' : 'input[id$="ruleConfigexpDateId_input"]');
  await inp.evaluate((e, v) => {
    const i = e as HTMLInputElement;
    i.readOnly = false;
    i.value = v;
    i.dispatchEvent(new Event('change', { bubbles: true }));
    i.readOnly = true;
  }, ddmmyyyy);
  await waitForAjaxIdle(row.page());
}

async function typeValue(row: Locator, v: string) {
  const inp = row.locator('input[id$="numberValueId"]');
  await inp.click();
  await inp.fill('');
  await inp.pressSequentially(v, { delay: 60 });
  await inp.press('Tab');
  await waitForAjaxIdle(row.page());
  return row.locator('input[id$="numberValueId"]').inputValue();
}

/** Save; answers Yes on the confirmation when it appears. */
async function save(page: Page, rec: Rec, desc: string) {
  await page.locator(SAVE).click();
  const yes = page.locator(SAVE_YES);
  await yes.waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
  if (!(await yes.isVisible().catch(() => false))) await waitForAjaxIdle(page);
  if (await yes.isVisible().catch(() => false)) {
    await shot(page, rec, `${desc}_Confirm`, page.locator(SAVE_YES).locator('xpath=ancestor::div[contains(@class,"ui-dialog")][1]'));
    await yes.click();
    await waitForAjaxIdle(page);
    await page.waitForLoadState('load');
    await waitForAjaxIdle(page);
  }
  const msgs = await shownMessages(page);
  note(rec, `messages after Save: ${JSON.stringify(msgs)}`);
  await shot(page, rec, desc, page.locator('.ui-messages-error, .ui-messages-info, .ui-messages-warn').filter({ hasText: /\S/ }));
  return msgs;
}

const ruleRow = (page: Page, lang: Lang) => page.locator(`${RT} tbody tr`).filter({ has: page.locator('td', { hasText: L[lang].rule }) });
const valueRowsLoc = (page: Page) => page.locator(`${VT} tbody tr`);
const rowWith = (page: Page, eff: string) => valueRowsLoc(page).filter({ has: page.locator(`input[id$="ruleValeffDateId_input"][value="${eff}"]`) });

/** Finds the value row with this effective date across the value pages. */
async function findValueRow(page: Page, eff: string) {
  await gotoFirstPage(page, VT);
  for (let p = 0; p < 20; p++) {
    if (await rowWith(page, eff).count()) return rowWith(page, eff).first();
    if (!(await nextPage(page, VT))) break;
  }
  return null;
}

/** All value rows over all pages. */
async function allValues(page: Page) {
  await gotoFirstPage(page, VT);
  const out: Awaited<ReturnType<typeof valueRows>> = [];
  do out.push(...(await valueRows(page)));
  while (await nextPage(page, VT));
  await gotoFirstPage(page, VT);
  return out;
}

const TEST_DATES = { ok: ['01/01/2028', '31/01/2028'], r34: ['01/02/2028', '28/02/2028'], r35: ['01/03/2028', '31/03/2028'], v0: ['01/04/2028', '30/04/2028'], v9999: ['01/05/2028', '31/05/2028'] };

async function runEN(page: Page) {
  const only = (process.env.QA_STEPS ?? '').split(',').filter(Boolean);
  const want = (id: string) => !only.length || only.some((o) => id.startsWith(o));

  if (want('29643_PM01') || want('29643_PM02') || want('29643_PM03')) {
    await openConstantRules(page, 'EN');
    let r = begin('29643_PM01_S01', 'EN');
    const all = await allRuleTypes(page);
    const mine = all.find((x) => L.EN.rule.test(x[0]));
    note(r, `rule listed: ${JSON.stringify(mine)}`);
    await selectRule(page, L.EN.rule);
    await shot(page, r, 'RuleType_Listed', ruleRow(page, 'EN'));
    r = begin('29643_PM01_S02', 'EN');
    const names = all.map((x) => x[0]);
    const sorted = [...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
    const bad = names.map((n, i) => (n !== sorted[i] ? `${i}:${n}` : '')).filter(Boolean);
    note(r, `${names.length} rule types; alphabetical (case-insensitive): ${bad.length ? 'NO ' + JSON.stringify(bad.slice(0, 5)) : 'YES'}; position ${names.findIndex((n) => L.EN.rule.test(n)) + 1}, between "${names[names.findIndex((n) => L.EN.rule.test(n)) - 1]}" and "${names[names.findIndex((n) => L.EN.rule.test(n)) + 1]}"`);
    await shot(page, r, 'RuleType_AlphabeticalOrder', page.locator(`${RT}`));
    r = begin('29643_PM02_S01', 'EN');
    const vals = await allValues(page);
    note(r, `value rows: ${JSON.stringify(vals.map((v) => `${v.value} ${v.eff}-${v.exp || '(blank)'} effPicker=${v.effPicker} expPicker=${v.expPicker} del=${/disabled/.test(v.del) ? 'disabled' : 'enabled'}`))}`);
    await shot(page, r, 'RuleTypeValue_Initial', valueRowsLoc(page).first());
    r = begin('29643_PM03_S01', 'EN');
    note(r, `Add visible=${await page.locator(ADD).isVisible()} Save visible=${await page.locator(SAVE).isVisible()}`);
    await shot(page, r, 'Add_Save_Available', page.locator(`${ADD}, ${SAVE}`));
    const r2 = begin('29643_PM08_S05', 'EN');
    const eff = valueRowsLoc(page).first();
    note(r2, `effective record delete icon class: ${await eff.locator('td').last().locator('a, span').first().getAttribute('class')}`);
    await shot(page, r2, 'Delete_Disabled_EffectiveRecord', eff.locator('td').last());
  }

  if (want('29643_PM04_S01') || want('29643_PM05_S01') || want('29643_PM05_S02') || want('29643_PM05_S04')) {
    await openRule(page, 'EN');
    let r = begin('29643_PM04_S01', 'EN');
    let row = await addLine(page);
    const v = (await valueRows(page)).at(-1);
    note(r, `new line: ${JSON.stringify(v)}`);
    await shot(page, r, 'Add_NewLine', row);
    r = begin('29643_PM05_S01', 'EN');
    await save(page, r, 'Value_Blank');
    r = begin('29643_PM05_S02', 'EN');
    row = valueRowsLoc(page).last();
    note(r, `typed "zz" -> field shows "${await typeValue(row, 'zz')}"`);
    await save(page, r, 'Value_zz');
    r = begin('29643_PM05_S04', 'EN');
    await openRule(page, 'EN');
    row = await addLine(page);
    await setDate(row, 'eff', TEST_DATES.ok[0]);
    await setDate(row, 'exp', TEST_DATES.ok[1]);
    note(r, `typed "-1" -> field shows "${await typeValue(row, '-1')}"`);
    await save(page, r, 'Value_Minus1');
  }

  if (want('29643_PM07_S01')) {
    await openRule(page, 'EN');
    const r = begin('29643_PM07_S01', 'EN');
    const row = await addLine(page);
    await typeValue(row, '3');
    note(r, 'Value 3, Effective Date default (D+1), old record Expiry Date unchanged (01/11/2027)');
    await save(page, r, 'Overlap_DefaultEffDate');
  }
  if (want('29643_PM07_S02')) {
    await openRule(page, 'EN');
    const r = begin('29643_PM07_S02', 'EN');
    const row = await addLine(page);
    await setDate(row, 'eff', '01/01/2028');
    await setDate(row, 'exp', '01/01/2031');
    await typeValue(row, '3');
    note(r, 'Value 3, 01/01/2028 - 01/01/2031 (overlaps the 25/11/2030 - 05/11/2031 record)');
    await save(page, r, 'Overlap_Period');
  }
  if (want('29643_PM07_S03')) {
    const r = begin('29643_PM07_S03', 'EN');
    for (const [exp, d] of [['01/01/2028', 'ExpEqualsEff'], ['31/12/2027', 'ExpBeforeEff']]) {
      await openRule(page, 'EN');
      const row = await addLine(page);
      await setDate(row, 'eff', '01/01/2028');
      await setDate(row, 'exp', exp);
      await typeValue(row, '3');
      note(r, `Eff 01/01/2028, Exp ${exp}`);
      await save(page, r, d);
    }
  }
  if (want('29643_PM07_S04')) {
    await openRule(page, 'EN');
    const r = begin('29643_PM07_S04', 'EN');
    const row = await addLine(page);
    const inp = row.locator('input[id$="ruleValeffDateId_input"]');
    note(r, `Effective Date "${await inp.inputValue()}", readonly=${await inp.evaluate((e) => (e as HTMLInputElement).readOnly)}`);
    await row.locator('[id$="ruleValeffDateId"] .ui-datepicker-trigger').click();
    const dp = page.locator('#ui-datepicker-div');
    await dp.waitFor({ state: 'visible' });
    await dp.evaluate((e) => new Promise<void>((ok) => { const t0 = Date.now(); const tick = () => (getComputedStyle(e).opacity === '1' || Date.now() - t0 > 5000 ? ok() : requestAnimationFrame(tick)); tick(); }));
    const dis = await dp.locator('td.ui-datepicker-unselectable, td.ui-state-disabled').count();
    note(r, `Effective Date picker: ${dis} day cells not selectable (past dates)`);
    await shot(page, r, 'EffDate_Picker_PastDisabled', dp);
    await page.keyboard.press('Escape');
    await row.locator('[id$="ruleConfigexpDateId"] .ui-datepicker-trigger').click();
    await dp.waitFor({ state: 'visible' });
    await dp.evaluate((e) => new Promise<void>((ok) => { const t0 = Date.now(); const tick = () => (getComputedStyle(e).opacity === '1' || Date.now() - t0 > 5000 ? ok() : requestAnimationFrame(tick)); tick(); }));
    note(r, `Expiry Date picker: ${await dp.locator('td.ui-datepicker-unselectable, td.ui-state-disabled').count()} day cells not selectable`);
    await shot(page, r, 'ExpDate_Picker_PastDisabled', dp);
    await page.keyboard.press('Escape');
  }

  // ---- saves (future-dated gap 2028 only; deleted again in PM08) ----
  if (want('29643_PM04_S02') || want('29643_PM07_S05')) {
    await openRule(page, 'EN');
    const r = begin('29643_PM04_S02', 'EN');
    const row = await addLine(page);
    await setDate(row, 'eff', TEST_DATES.ok[0]);
    await setDate(row, 'exp', TEST_DATES.ok[1]);
    await typeValue(row, '3');
    note(r, `Value 3, ${TEST_DATES.ok.join(' - ')} (no overlap)`);
    await shot(page, r, 'NewValue_Keyed', row);
    await save(page, r, 'Saved');
    await openRule(page, 'EN');
    const saved = await findValueRow(page, TEST_DATES.ok[0]);
    note(r, `after reopen: ${saved ? JSON.stringify((await valueRows(page)).find((x) => x.eff === TEST_DATES.ok[0])) : 'NOT FOUND'}`);
    if (saved) await shot(page, r, 'Saved_Record', saved);
    const r3 = begin('29643_PM04_S03', 'EN');
    if (saved) {
      note(r3, `new record delete: ${(await valueRows(page)).find((x) => x.eff === TEST_DATES.ok[0])?.del}`);
      await shot(page, r3, 'Delete_Enabled_NewRecord', saved.locator('td').last());
    }
  }
  if (want('29643_PM05_S03')) {
    const r = begin('29643_PM05_S03', 'EN');
    for (const [val, dates] of [['3.4', TEST_DATES.r34], ['3.5', TEST_DATES.r35]] as const) {
      await openRule(page, 'EN');
      const row = await addLine(page);
      await setDate(row, 'eff', dates[0]);
      await setDate(row, 'exp', dates[1]);
      note(r, `typed "${val}" -> field shows "${await typeValue(row, val)}"`);
      await save(page, r, `Value_${val.replace('.', '_')}`);
      await openRule(page, 'EN');
      const s = await findValueRow(page, dates[0]);
      note(r, `saved: ${s ? JSON.stringify((await valueRows(page)).find((x) => x.eff === dates[0])?.value) : 'NOT FOUND'}`);
      if (s) await shot(page, r, `Value_${val.replace('.', '_')}_Saved`, s);
    }
  }
  if (want('29643_PM05_S05')) {
    const r = begin('29643_PM05_S05', 'EN');
    for (const [val, dates] of [['0', TEST_DATES.v0], ['9999', TEST_DATES.v9999]] as const) {
      await openRule(page, 'EN');
      const row = await addLine(page);
      await setDate(row, 'eff', dates[0]);
      await setDate(row, 'exp', dates[1]);
      note(r, `typed "${val}" -> field shows "${await typeValue(row, val)}"`);
      await save(page, r, `Value_${val}`);
      await openRule(page, 'EN');
      const s = await findValueRow(page, dates[0]);
      note(r, `saved: ${s ? JSON.stringify((await valueRows(page)).find((x) => x.eff === dates[0])?.value) : 'NOT FOUND'}`);
      if (s) await shot(page, r, `Value_${val}_Saved`, s);
    }
    await openRule(page, 'EN');
    const row = await addLine(page);
    const shown = await typeValue(row, '10000');
    note(r, `typed "10000" -> field shows "${shown}" (maxlength=${await row.locator('input[id$="numberValueId"]').getAttribute('maxlength')})`);
    await shot(page, r, 'Value_10000_Typed', row.locator('input[id$="numberValueId"]'));
  }

  // ---- PM08: delete (also the cleanup of every test record above) ----
  if (want('29643_PM08')) {
    await openRule(page, 'EN');
    const r1 = begin('29643_PM08_S01', 'EN');
    let target = await findValueRow(page, TEST_DATES.ok[0]);
    if (!target) throw new Error('PM08: test record 01/01/2028 not found');
    await target.locator('td').last().locator('a').first().click();
    await page.locator(DEL_YES).waitFor({ state: 'visible' });
    const dlg = page.locator(DEL_YES).locator('xpath=ancestor::div[contains(@class,"ui-dialog")][1]');
    await dlg.waitFor({ state: 'visible' });
    note(r1, `dialog: "${(await dlg.innerText()).replace(/\s+/g, ' ').trim()}"`);
    await shot(page, r1, 'Delete_Confirmation', dlg);
    const r2 = begin('29643_PM08_S02', 'EN');
    await page.locator(DEL_NO).click();
    await waitForAjaxIdle(page);
    target = await findValueRow(page, TEST_DATES.ok[0]);
    note(r2, `after No: dialog visible=${await dlg.isVisible()}, record still listed=${!!target}`);
    if (target) await shot(page, r2, 'Delete_No_RecordRetained', target);
    const r3 = begin('29643_PM08_S03', 'EN');
    await cleanup(page, r3, true);
  }
}

/** eP Administrator 1: PM03_S02 (EN), PM01_S03, PM06_S01-S03, PM08_S04 (BM). Nothing is saved. */
async function runAdmin1(page: Page) {
  let r = begin('29643_PM03_S02', 'EN');
  if (process.env.QA_BM_ONLY !== '1') {
    await openRule(page, 'EN');
    note(r, `Add visible=${await page.locator(ADD).isVisible()} Save visible=${await page.locator(SAVE).isVisible()}`);
    await shot(page, r, 'Add_Save_Available', page.locator(`${ADD}, ${SAVE}`));
  } else results.pop();

  r = begin('29643_PM01_S03', 'BM');
  await setLang(page, 'ms_MY');
  await page.goto('/web/epapp/system-configuration');
  await page.waitForLoadState('load');
  await waitForAjaxIdle(page);
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  note(r, `system configuration page (BM): ${body.slice(body.indexOf('eP App'), body.indexOf('eP App') + 400)}`);
  await openConstantRules(page, 'BM');
  const tabs = await page.getByRole('tab').allInnerTexts();
  note(r, `tabs: ${JSON.stringify(tabs.map((t) => t.trim()))}`);
  const all = await allRuleTypes(page);
  const mine = all.find((x) => L.BM.rule.test(x[0]));
  const names = all.map((x) => x[0]);
  const i = names.findIndex((n) => L.BM.rule.test(n));
  const sorted = [...names].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  note(r, `rule listed: ${JSON.stringify(mine)}; ${names.length} rule types; same order as code-point sort: ${JSON.stringify(names) === JSON.stringify(sorted)}; position ${i + 1} between "${names[i - 1]}" and "${names[i + 1]}"`);
  await selectRule(page, L.BM.rule);
  await shot(page, r, 'JenisTetapan_Listed', ruleRow(page, 'BM'), true);

  if (process.env.QA_BM_ONLY === '1') return;
  r = begin('29643_PM06_S01', 'BM');
  let row = await addLine(page);
  await shot(page, r, 'Tambah_BarisBaru', row);
  await save(page, r, 'Nilai_Kosong');
  r = begin('29643_PM06_S02', 'BM');
  row = valueRowsLoc(page).last();
  note(r, `typed "zz" -> field shows "${await typeValue(row, 'zz')}"`);
  await save(page, r, 'Nilai_zz');
  r = begin('29643_PM06_S03', 'BM');
  await openRule(page, 'BM');
  row = await addLine(page);
  await setDate(row, 'eff', TEST_DATES.ok[0]);
  await setDate(row, 'exp', TEST_DATES.ok[1]);
  note(r, `typed "-1" -> field shows "${await typeValue(row, '-1')}"`);
  await save(page, r, 'Nilai_Minus1');

  r = begin('29643_PM08_S04', 'BM');
  await openRule(page, 'BM');
  row = await addLine(page);
  await setDate(row, 'eff', TEST_DATES.ok[0]);
  await setDate(row, 'exp', TEST_DATES.ok[1]);
  await typeValue(row, '3');
  note(r, 'future value 3, 01/01/2028 - 31/01/2028 added (not saved)');
  await row.locator('td').last().locator('a').first().click();
  await page.locator(DEL_YES).waitFor({ state: 'visible' });
  const dlg = page.locator(DEL_YES).locator('xpath=ancestor::div[contains(@class,"ui-dialog")][1]');
  note(r, `dialog: "${(await dlg.innerText()).replace(/\s+/g, ' ').trim()}"`);
  await shot(page, r, 'Hapus_Pengesahan', dlg);
  await page.locator(DEL_NO).click();
  await waitForAjaxIdle(page);
  await openRule(page, 'BM'); // discard the unsaved line
}

/** A role that is neither System Administrator nor eP Administrator 1 (Processing Officer): PM03_S03. */
async function runOtherRole(page: Page) {
  const r = begin('29643_PM03_S03', 'EN');
  await setLang(page, 'en_US');
  const links = [...new Set(await visibleLinks(page))];
  note(r, `dashboard has "System Configuration": ${links.includes('System Configuration')}`);
  await shot(page, r, 'Dashboard_NoSystemConfiguration', null);
  const myApp = page.getByRole('menuitem', { name: /^My Application/ }).first();
  if (await myApp.count()) {
    await myApp.hover();
    const pmm = page.getByRole('menuitem', { name: /^Profile Management/ }).first();
    note(r, `My Application > Profile Management menu present: ${(await pmm.count()) > 0}`);
    if (await pmm.count()) await pmm.hover();
    await shot(page, r, 'MyApplication_Menu', null);
  }
  await page.goto('/web/epapp/system-configuration');
  await page.waitForLoadState('load');
  await waitForAjaxIdle(page);
  const sp = page.getByText('System Parameters', { exact: true });
  note(r, `direct URL /system-configuration: "System Parameters" shown=${(await sp.count()) > 0 && (await sp.first().isVisible())}; page text: ${(await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 300)}`);
  await shot(page, r, 'SystemConfiguration_DirectURL', null);
}

/** Re-check against the CR #35323 wording (note #38): no-expiry overlap (EN), and BM wording of overlap / expiry. Nothing saved
 * when the validations work; a 2044 record would be deleted by `cleanup` (TEST_DATES has no 2044 -> handled here). */
async function check35323(page: Page) {
  for (const lang of ['EN', 'BM'] as const) {
    let r = begin(`35323_NoExpiryOld_${lang}`, lang);
    await openRule(page, lang);
    let row = await addLine(page);
    await setDate(row, 'eff', '01/01/2044');
    note(r, `typed 3 -> "${await typeValue(row, '3')}"; Eff 01/01/2044, Exp blank; old value 18/11/2043 has no Expiry Date`);
    await shot(page, r, 'NewValue_2044', row);
    await save(page, r, 'Save_NoExpiryOld');
    r = begin(`35323_Overlap_${lang}`, lang);
    await openRule(page, lang);
    row = await addLine(page);
    await setDate(row, 'eff', '01/01/2028');
    await setDate(row, 'exp', '01/01/2031');
    note(r, `typed 3 -> "${await typeValue(row, '3')}"; 01/01/2028 - 01/01/2031`);
    await save(page, r, 'Save_Overlap');
    r = begin(`35323_ExpNotGreater_${lang}`, lang);
    await openRule(page, lang);
    row = await addLine(page);
    await setDate(row, 'eff', '01/01/2028');
    await setDate(row, 'exp', '01/01/2028');
    note(r, `typed 3 -> "${await typeValue(row, '3')}"; Eff = Exp = 01/01/2028`);
    await save(page, r, 'Save_ExpEqualsEff');
    if (lang === 'BM') {
      r = begin('35323_Mandatory_BM', lang);
      await openRule(page, lang);
      row = await addLine(page);
      await save(page, r, 'Save_ValueBlank');
    }
  }
  // safety: a 2044 record must not stay
  await openRule(page, 'EN');
  const left = (await allValues(page)).filter((v) => v.eff.endsWith('2044'));
  if (left.length) {
    const rec = begin('35323_cleanup', 'EN');
    const row = await findValueRow(page, '01/01/2044');
    if (row) {
      await row.locator('td').last().locator('a').first().click();
      await page.locator(DEL_YES).waitFor({ state: 'visible' });
      await page.locator(DEL_YES).click();
      await waitForAjaxIdle(page);
      await save(page, rec, 'Delete_2044');
    }
  }
}

/** Deletes every 2028 test record (future-dated) through the UI; `evidence` = screenshots for PM08_S03. */
async function cleanup(page: Page, rec: Rec, evidence = false) {
  const t = new Date(Date.now() + 864e5 + 8 * 36e5);
  const tomorrow = `${String(t.getUTCDate()).padStart(2, '0')}/${String(t.getUTCMonth() + 1).padStart(2, '0')}/${t.getUTCFullYear()}`;
  const dates = [...Object.values(TEST_DATES).map((d) => d[0]), tomorrow];
  let first = true;
  for (const eff of dates) {
    await openRule(page, 'EN');
    const row = await findValueRow(page, eff);
    if (!row) continue;
    await row.locator('td').last().locator('a').first().click();
    await page.locator(DEL_YES).waitFor({ state: 'visible' });
    await page.locator(DEL_YES).click();
    await waitForAjaxIdle(page);
    const msgs = await shownMessages(page);
    note(rec, `deleted ${eff}: messages ${JSON.stringify(msgs)}`);
    if (evidence && first) await shot(page, rec, 'Delete_Yes_Result', page.locator(`${VT}`));
    note(rec, `${eff} listed after Yes: ${!!(await findValueRow(page, eff))}`);
    await save(page, rec, `Delete_Save_${eff.replaceAll('/', '')}`);
    first = false;
  }
  await openRule(page, 'EN');
  const left = (await allValues(page)).map((v) => `${v.value} ${v.eff}-${v.exp}`);
  note(rec, `records after cleanup: ${JSON.stringify(left)}`);
  if (evidence) await shot(page, rec, 'After_Delete_RecordsList', page.locator(`${VT}`));
}

async function explore(page: Page, outDir: string) {
  await setLang(page, 'en_US');
  await page.screenshot({ path: path.join(outDir, '01_dashboard.png') });
  console.log('LINKS dashboard:', JSON.stringify([...new Set(await visibleLinks(page))].slice(0, 150)));
  const myApp = page.getByRole('menuitem', { name: /^My Application/ }).first();
  if (await myApp.count()) {
    await myApp.hover();
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, '02_myapp.png') });
    const pmm = page.getByRole('menuitem', { name: /^Profile Management/ }).first();
    await pmm.hover();
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, '03_pm.png') });
    console.log('LINKS pm:', JSON.stringify([...new Set(await visibleLinks(page))].slice(0, 200)));
  }
  const sc = page.getByRole('link', { name: /^System Configuration$/ }).first();
  await sc.click();
  await page.waitForLoadState('load');
  await waitForAjaxIdle(page);
  await page.screenshot({ path: path.join(outDir, '04_sysconf.png'), fullPage: true });
  console.log('URL', page.url());
  await page.getByText('System Parameters', { exact: true }).first().click();
  await page.waitForLoadState('load');
  await waitForAjaxIdle(page);
  await page.screenshot({ path: path.join(outDir, '05_sysparam.png'), fullPage: true });
  console.log('TEXT sysparam:', (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 2500));
  await page.getByRole('tab', { name: /Constant Rules/ }).first().click().catch(async () => page.getByText('Constant Rules', { exact: true }).first().click());
  await waitForAjaxIdle(page);
  await page.screenshot({ path: path.join(outDir, '06_constant.png'), fullPage: true });
  console.log('TEXT constant:', (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 6000));
  const all = await allRuleTypes(page);
  console.log('RULES:', JSON.stringify(all));
  await selectRule(page, /Restriction Period to Update Personnel/);
  await page.screenshot({ path: path.join(outDir, '07_rule.png'), fullPage: true });
  console.log('VALUES:', JSON.stringify(await valueRows(page)));
  const ids = await page.evaluate(() =>
    [...document.querySelectorAll('input, select, button, a[id], table[id], div[id$="_paginator_bottom"], div[id$="Table"]')]
      .filter((e) => (e as HTMLElement).offsetParent && e.id && /form/i.test(e.id))
      .map((e) => `${e.tagName}#${e.id}${(e as HTMLInputElement).type ? '[' + (e as HTMLInputElement).type + ']' : ''} "${(e.textContent ?? (e as HTMLInputElement).value ?? '').trim().slice(0, 40)}"`),
  );
  console.log('IDS:', ids.join('\n'));
}

test('pm29643 @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'pm29643');
  test.setTimeout(20 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('CR29643 tool runs on SIT only');
  const user = process.env.QA_USER ?? '';
  if (!user) throw new Error('Give QA_USER (login ID)');
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error('No password in .auth/credentials.xlsx for this user or "Officer (any)"');
  const mode = process.env.QA_MODE ?? 'explore';
  const outDir = path.resolve(__dirname, '..', '..', 'evidence', env.name, 'CR29643', mode, stamp);
  fs.mkdirSync(outDir, { recursive: true });
  await ssoLogin(page, env, user, pw, (m) => console.log(m.replace(user, '<user>')));
  try {
    if (mode === 'explore') await explore(page, outDir);
    else if (mode === 'probe') await probe(page, outDir);
    else if (mode === 'run') { OUT = outDir; try { await runEN(page); } finally { fs.writeFileSync(path.join(outDir, 'results.json'), JSON.stringify(results, null, 2)); } }
    else if (mode === 'admin1' || mode === 'other') { OUT = outDir; try { await (mode === 'admin1' ? runAdmin1(page) : runOtherRole(page)); } finally { fs.writeFileSync(path.join(outDir, 'results.json'), JSON.stringify(results, null, 2)); } }
    else if (mode === 'check35323') { OUT = outDir; try { await check35323(page); } finally { fs.writeFileSync(path.join(outDir, 'results.json'), JSON.stringify(results, null, 2)); } }
    else if (mode === 'cleanup') { OUT = outDir; await cleanup(page, begin('cleanup', 'EN')); }
    else throw new Error(`Unknown QA_MODE ${mode}`);
  } finally {
    await setLang(page, 'en_US').catch(() => {});
    await ssoLogout(page, env).catch(() => {});
  }
  console.log('OUT', outDir);
});
