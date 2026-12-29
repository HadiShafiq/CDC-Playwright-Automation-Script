import type { Page } from '@playwright/test';
import { sitQuery } from '../../core/sit-db';
import { clickButton, openTab, pageMessages, pfIdle, pfSelect, pressAndConfirm } from './pf';
import { openTask } from './tasklist';

/**
 * QT stages ported from ngep-runner (QT_Tender-DirectLOA.zip stages/create.mjs, submit.mjs, approve.mjs).
 * SIT people: ngep-runner lib/targets.mjs SIT presets (QA's users on SIT QT260000000004253, read from SIT's SC_ACTOR /
 * WFTASK by the colleague); all log in with the shared SIT officer password (`*` row of .auth/credentials.xlsx).
 */
export const QT_SIT = {
  users: {
    DESK_OFFICER: '881204115188',
    COMMITTEE_APPROVER: '580401035583',
    PUBLICATION_APPROVER: '580401035583',
    SC_CHAIR: '711105085487',
    SC_SECRETARY: '810626015517',
    SC_MEMBER1: '770614135921',
    SC_MEMBER2: '770614135925',
    BPK_APPROVER: '800912129080',
    OC_CHAIR: '780513015364',
    OC_SECRETARY: '840404085154',
    TEC_CHAIR: '661027035165',
    FEC_CHAIR: '740217035890',
    TECH_SUPPORT: '830830112233', // ngep-runner TECH_SUPPORT_USER; active on SIT (PM_USER 435491)
  } as Record<string, string>,
  // suppliers with the QT's category code on SIT (ngep-runner SUPPLIER1/2); passwords in .auth/credentials.xlsx
  suppliers: ['firstallied1234', 'mahmood84'],
  // Specification Committee (QT_COMMITTEE): chair, secretary, member, member
  committee: [
    { ic: '711105085487', role: /^Chair/i },
    { ic: '810626015517', role: /^Secret/i },
    { ic: '770614135921', role: /^Member/i },
    { ic: '770614135925', role: /^Member/i },
  ],
  approver: 'Hashmuddin', // Committee Appointment Approver offered on SIT (QT_APPROVER)
  publicationApprover: 'Hashmuddin', // QT_PUBLICATION_APPROVER on SIT
  // SIT QT260000000004253's committees (SC_ACTOR / WFTASK): chair, secretary, member, member
  committees: {
    OC: ['780513015364', '840404085154', '770614135921', '840506145824'],
    TEC: ['661027035165', '840202015713', '760901017398', '770614135921'],
    FEC: ['740217035890', '780517025690', '770714025664', '770714025666'],
    // PTJ 24010101's own staff (pack V4 roster + SIT roles, read 2026-12-17; user: every officer belongs to the QT's PTJ)
    EC: ['740810105351', '770424136069', '650531015373', '650531015370'],
    QC: ['700704085936', '180220145443', '800101085644', '800101085646'],
    PB: ['551228095043', '841016115379', '811216035052', '811216035050'],
  } as Record<string, string[]>,
  contractType: 'Ministry',
  procCategory: 'Security',
  fulfilment: 'Periodic (Schedule)',
  procTypeCategory: 'Supply of Goods',
  categoryCode: '220801', // Kawalan Keselamatan
  duration: '', // contract duration in months; '' = left as the form shows it
  price: '100000', // quotation range (≤ RM500,000)
  tier: 2, // SIT QT260000000004342 ran 2 Tier
  // Finalization Committee secretary to pick in "Assign FC Secretary" (QA_QT_PTJ; otherwise the first one offered)
  // PTJ 24010101 (2026-12-17): without it SIT's first secretary was taken, a Kuching officer (111020145651)
  fcSecretaryNames: { QC: 'Ralizacdc', PB: 'Amry Shahrizat' } as Record<string, string>,
};

/**
 * QA_QT_PTJ=<PTJ code> (user 2026-12-04): run the QT steps with that PTJ's staff from the user's "List PTJ & ID.xlsx"
 * (.data/SIT/ptj-staff.json): Desk Officer, Committee Appointment / Publication Approver, and the SC/EC/OC/TEC/FEC
 * chair, secretary, 2 members appointed in the QT (the appointment gives them their committee role on SIT).
 */
function applyPtjTeam(ptj: string) {
  const fs = require('node:fs') as typeof import('node:fs');
  const path = require('node:path') as typeof import('node:path');
  // ptj-staff-extra.json: Kuching 24010301 and Sabah 42140301 (pack V4 roster, names and roles only)
  const staff = ['ptj-staff.json', 'ptj-staff-extra.json'].flatMap((f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', '.data', 'SIT', f), 'utf8')) as { ptj: string; login: string; name: string; roleEn: string }[]);
  const mine = staff.filter((s) => s.ptj === ptj);
  if (!mine.length) throw new Error(`QA_QT_PTJ=${ptj}: no staff for this PTJ in ptj-staff.json`);
  const norm = (r: string) => r.toUpperCase().replace(/\s+/g, ' ').trim();
  const one = (role: string) => {
    // the Kuching / Sabah rosters name some roles per committee A / B
    const s = [role, `${role} A`, `${role} B`, role.replace(/ B$/, '')].map((r) => mine.find((x) => norm(x.roleEn) === r)).find(Boolean);
    if (!s) throw new Error(`QA_QT_PTJ=${ptj}: no "${role}" in the Excel`);
    return s;
  };
  const team = (c: string) => {
    const members = mine.filter((x) => norm(x.roleEn) === `${c} COMMITTEE MEMBER`).map((x) => x.login);
    return [one(`${c} COMMITTEE CHAIRPERSON`).login, one(`${c} COMMITTEE SECRETARY`).login, ...members.slice(0, 2)];
  };
  const sc = team('SPECIFICATION');
  const approver = one('COMMITTEE APPOINTMENT APPROVER');
  Object.assign(QT_SIT.users, {
    DESK_OFFICER: one('DESK OFFICER').login,
    COMMITTEE_APPROVER: approver.login,
    PUBLICATION_APPROVER: one('PUBLICATION APPROVER').login,
    SC_CHAIR: sc[0], SC_SECRETARY: sc[1], SC_MEMBER1: sc[2], SC_MEMBER2: sc[3],
  });
  QT_SIT.committee = [
    { ic: sc[0], role: /^Chair/i },
    { ic: sc[1], role: /^Secret/i },
    { ic: sc[2], role: /^Member/i },
    { ic: sc[3], role: /^Member/i },
  ];
  // Finalization Committee (formed by its secretary = the Excel "Desk Officer QC / PB"): chair, secretary, 2 members.
  // SIT gives QQC_MEMBER / PPB_MEMBER when the formation completes (CMT 60202; seen 2026-11-27 on QT260000000004592).
  const fc = (chair: string, secretary: string, member: string) => [one(chair).login, one(secretary).login, ...mine.filter((x) => [member, member.replace(/ MEMBER$/, ' A MEMBER')].includes(norm(x.roleEn))).map((x) => x.login).slice(0, 2)];
  // QA_QT_PB_SECRETARY=A (set 52010700, user 2026-12-28): Desk Officer PB A, who has no standing board yet, so SIT asks
  // for Assign FC Member and a new board is formed with a JKR + Treasury representative (B's board has two "Others": ERR-760280)
  // only where the PTJ roster has a PB A desk officer (scenario 081 runs in Kuching 24010301, which has B only: as V4)
  const hasA = mine.some((x) => norm(x.roleEn) === 'DESK OFFICER PROCUREMENT BOARD A');
  const pbSecretary = `DESK OFFICER PROCUREMENT BOARD ${process.env.QA_QT_PB_SECRETARY === 'A' && hasA ? 'A' : 'B'}`;
  const hasPb = mine.some((x) => norm(x.roleEn) === 'PROCUREMENT BOARD CHAIRPERSON'); // Sabah 42140301 uses the Federal Procurement Board
  QT_SIT.committees = {
    OC: team('OPENING'), TEC: team('TECHNICAL EVALUATION'), FEC: team('FINANCIAL EVALUATION'), EC: team('EVALUATION'),
    QC: fc(mine.some((x) => norm(x.roleEn) === 'QUOTATION COMMITTEE CHAIRPERSON') ? 'QUOTATION COMMITTEE CHAIRPERSON' : 'QUOTATION COMMITTEE A CHAIRPERSON', 'DESK OFFICER QUOTATION COMMITTEE', 'QUOTATION COMMITTEE MEMBER'),
    ...(hasPb ? { PB: fc('PROCUREMENT BOARD CHAIRPERSON', pbSecretary, 'PROCUREMENT BOARD MEMBER') } : {}),
  };
  QT_SIT.fcSecretaryNames = { QC: one('DESK OFFICER QUOTATION COMMITTEE').name, ...(hasPb ? { PB: one(pbSecretary).name } : {}) };
  Object.assign(QT_SIT.users, { OC_CHAIR: QT_SIT.committees.OC[0], OC_SECRETARY: QT_SIT.committees.OC[1], TEC_CHAIR: QT_SIT.committees.TEC[0], FEC_CHAIR: QT_SIT.committees.FEC[0] });
  QT_SIT.approver = approver.name;
  QT_SIT.publicationApprover = one('PUBLICATION APPROVER').name;
}
if (process.env.QA_QT_PTJ) applyPtjTeam(process.env.QA_QT_PTJ);
// Normal QT WIP set PTJ 52010700 (user 2026-12-28): one designated supplier (AINHALIM ENTERPRISE = nurulainmof) and its
// Kod Bidang 010201 instead of FIRST ALLIED / MAHMOOD with 220801
if (process.env.QA_QT_SUPPLIERS) QT_SIT.suppliers = process.env.QA_QT_SUPPLIERS.split(',').map((s) => s.trim()).filter(Boolean);
if (process.env.QA_QT_CATEGORY_CODE) QT_SIT.categoryCode = process.env.QA_QT_CATEGORY_CODE;
// user 2026-12-04: 1 Tier + tender value (> RM500,000) QT to appoint the EC and the Procurement Board members
if (process.env.QA_QT_TIER) QT_SIT.tier = Number(process.env.QA_QT_TIER);
if (process.env.QA_QT_PRICE) QT_SIT.price = process.env.QA_QT_PRICE;
// PP FULLBLOWN Normal QT WIP pack (user 2026-12-16): fulfilment type and contract duration (months) per scenario
if (process.env.QA_QT_FULFIL) QT_SIT.fulfilment = process.env.QA_QT_FULFIL;
if (process.env.QA_QT_DURATION) QT_SIT.duration = process.env.QA_QT_DURATION;
// pack V4 (user 2026-12-17): Procurement Type Category per scenario ("Supply of Goods" | "Services")
if (process.env.QA_QT_CATEGORY) QT_SIT.procTypeCategory = process.env.QA_QT_CATEGORY;

export interface StageCtx {
  page: Page;
  baseURL: string;
  log: (m: string) => void;
}

const nsOf = (page: Page) =>
  page.evaluate(() => (document.querySelector('[id$=":form:title1"]') as HTMLElement).id.replace('title1', ''));
const clickId = (page: Page, id: string) => page.evaluate((x) => (document.getElementById(x) as HTMLElement).click(), id);

/** QT-001 (60002): desk officer fills the Quotation/Tender Details tab and saves the draft; returns the QT number. */
export async function createDraft({ page, baseURL, log }: StageCtx, title: string, over: Partial<typeof QT_SIT> = {}): Promise<{ QT: string; messages: string[] }> {
  // `over`: e.g. { contractType: 'Central' } for a central-contract QT (its contract can be linked to a Treasury
  // Circular (PP) CQ; ministry contracts are not offered there, SIT 2026-11-30)
  const o = { ...QT_SIT, ...over };
  await page.goto(`${baseURL}/web/epapp/create-quotation-tender`);
  await pfIdle(page);
  const NS = await nsOf(page);
  await clickId(page, `${NS}panelTitle:1`); // Central Panel Contract Item = No
  await pfIdle(page);
  await page.locator(`[id="${NS}title1"]`).fill(title);
  await page.locator(`[id="${NS}fileno"]`).fill(`TEST/QA/${Date.now()}`);
  // typed key by key + Tab (SIT 2026-12-04, qt-method-probe): fill()+blur() shows the price but does not fire the AJAX
  // that sets the read-only "Procurement Method" (Quotation / Tender) and the price is not saved (SC_QT empty)
  await page.locator(`[id="${NS}expIntendedPrice"]`).click();
  await page.locator(`[id="${NS}expIntendedPrice"]`).pressSequentially(o.price);
  await page.locator(`[id="${NS}expIntendedPrice"]`).press('Tab');
  await pfIdle(page);
  await pfSelect(page, `${NS}qtmaintainprocTypeBoCategory`, o.procTypeCategory);
  await pfSelect(page, `${NS}procCategory`, o.procCategory);
  await clickId(page, `${NS}evalType:${o.tier === 2 ? 1 : 0}`); // 1 Tier / 2 Tier
  await pfIdle(page);
  await pfSelect(page, `${NS}contractType`, o.contractType);
  await pfSelect(page, `${NS}fulfilId`, o.fulfilment);
  if (o.duration) {
    const d = page.locator(`[id="${NS}qtContractDuration"]`);
    await d.click();
    await d.pressSequentially(o.duration);
    await d.press('Tab');
    await pfIdle(page);
    const got = (await d.inputValue()).replace(/_/g, '').trim();
    if (got !== o.duration) throw new Error(`Contract Duration shows "${got}", wanted ${o.duration} (nothing saved)`);
  }
  const just = await page.evaluate(() => {
    const label = [...document.querySelectorAll('label, td, span')].find((e) => (e as HTMLElement).offsetWidth && /Procurement Justification/i.test(e.textContent ?? '') && (e.textContent ?? '').length < 200);
    let box = label as HTMLElement | null | undefined;
    while (box && !box.querySelector('textarea')) box = box.parentElement;
    const ta = box && [...box.querySelectorAll('textarea')].find((t) => (t as HTMLElement).offsetWidth && !(t as HTMLTextAreaElement).disabled && !(t as HTMLTextAreaElement).readOnly && !(t as HTMLTextAreaElement).value.trim());
    return ta ? ta.id : null;
  });
  if (just) {
    await page.locator(`[id="${just}"]`).fill('QA automation test data (justification)');
    await page.locator(`[id="${just}"]`).blur();
    await pfIdle(page);
  }
  await pfIdle(page);
  // the Procurement Method the system derived from the price (Tender → the Procurement Board at finalization)
  const procMethod = await page.evaluate(() => {
    const lab = [...document.querySelectorAll('td,label,span')].find((e) => /^\s*Procurement Method\s*\*?\s*$/.test(e.textContent ?? ''));
    let n: Element | null | undefined = lab; let val = '';
    for (let i = 0; i < 4 && n && !/Quotation|Tender/.test(val); i++) { n = n.parentElement; val = [...(n?.querySelectorAll('input') ?? [])].map((x) => (x as HTMLInputElement).value).filter(Boolean).join(' / '); }
    return val;
  });
  log(`before Save: price + Procurement Method = "${procMethod}"`);
  await page.waitForTimeout(1500);
  await page.locator('button:visible', { hasText: /^\s*Save\s*$/ }).first().click();
  await pfIdle(page);
  await page.waitForTimeout(2000);
  const msgs = await pageMessages(page);
  let qt = msgs.join(' ').match(/\bQT\d{12,}\b/)?.[0];
  for (let i = 0; i < 24 && !qt; i++) {
    // the save can land without a message (AJAX re-render): the title is unique, so read it from the DB
    qt = sitQuery(`select max(qt_no) from ngep_sit.sc_qt where qt_title = '${title.replace(/'/g, "''")}'`)[0]?.[0] || undefined;
    if (!qt) await page.waitForTimeout(10_000);
  }
  if (!qt) throw new Error(`Save did not report a QT number: ${msgs.join(' | ') || 'no message'}`);
  log(`QT draft saved: ${qt}`);
  return { QT: qt, messages: [...msgs, `QT draft ${qt} saved`] };
}

const committeeText = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('table')]
      .filter((t) => (t as HTMLElement).offsetWidth && !t.closest('.ui-dialog') && /Identification No/.test(t.tHead?.innerText || ''))
      .map((t) => (t as HTMLElement).innerText)
      .join(' '),
  );

export async function addCategory(page: Page, code: string, tab = 'Supplier Qualification Criteria') {
  await openTab(page, tab);
  const already = await page.locator('table', { hasText: 'Category Code' }).first().innerText().catch(() => '');
  if (already.includes(code)) return 'already present';
  await clickButton(page, 'Add');
  const dlgId = await page.evaluate(() => (document.querySelector('[id$=":catCodePopup"]') as HTMLElement).id);
  const base = dlgId.replace(':catCodePopup', '');
  for (const [lvl, part] of [[1, code.slice(0, 2)], [2, code.slice(2, 4)], [3, code.slice(4, 6)]] as const) {
    const id = `${base}:catCodeLvl${lvl}`;
    const label = await page.evaluate(({ id, part }) => [...((document.getElementById(`${id}_input`) || document.getElementById(id)) as HTMLSelectElement).options].map((o) => o.text.trim()).find((t) => t.startsWith(`${part} `)), { id, part });
    if (!label) throw new Error(`No option starting "${part}" in ${id}`);
    await pfSelect(page, id, label);
  }
  await clickButton(page, 'OK', { inDialog: dlgId });
  return (await pageMessages(page)).join(' | ') || 'added';
}

export async function addCommitteeMember(page: Page, ic: string, roleRe: RegExp, tab = 'Committee Appointment') {
  if (tab) await openTab(page, tab); // '' = no tabs (e.g. Appoint FC Committee)
  if ((await committeeText(page)).includes(ic)) return `${ic} already in committee`;
  // the committee dialog: ":newspecificationcommitteeid" (QT tabs) or ":Add2" (Appoint FC Committee, its content loads
  // only after Add; seen 2026-12-04)
  const findDlg = () => page.evaluate(() => (document.querySelector('[id$=":newspecificationcommitteeid"], .ui-dialog[id$=":Add2"]') as HTMLElement | null)?.id ?? '');
  const dlgId = await findDlg();
  if (!dlgId) throw new Error('committee dialog not found on this screen');
  const open = await page.evaluate((d) => getComputedStyle(document.getElementById(d)!).display !== 'none' && document.getElementById(d)!.getAttribute('aria-hidden') !== 'true', dlgId);
  if (!open) await clickButton(page, 'Add');
  await page.locator(`[id="${dlgId}"]`).getByText('Identification Type').first().waitFor({ timeout: 15_000 });
  const ids = await page.evaluate((d) => [...document.getElementById(d)!.querySelectorAll('input[type=text],select')].map((e) => e.id), dlgId);
  const idType = ids.find((i) => i.endsWith('_input') && !/ministryDD|PtjGroupDD|PtjDD/.test(i))!.replace(/_input$/, '');
  await pfSelect(page, idType, 'Identification Card');
  // Identification No.: the text box after its label (the FC dialog has Name first), else the first j_idt box (QT tabs)
  const byLabel = page.locator(`[id="${dlgId}"]`).locator('xpath=.//*[starts-with(normalize-space(text()),"Identification No")]/following::input[@type="text"][1]').first();
  if (await byLabel.count()) await byLabel.fill(ic, { force: true });
  else await page.locator(`[id="${ids.find((i) => /j_idt\d+$/.test(i))!}"]`).fill(ic, { force: true });
  // SIT's search also needs the name (first two words)
  const name = sitQuery(`select user_name from ngep_sit.pm_user where login_id = '${ic.replace(/\D/g, '')}'`)[0]?.[0];
  if (name)
    await page.locator(`[id="${dlgId}"]`).locator('xpath=.//*[normalize-space(text())="Name" or starts-with(normalize-space(.),"Name *")][not(self::div)]/following::input[@type="text"][1]').first().fill(name.split(' ').slice(0, 2).join(' '), { force: true });
  await clickButton(page, 'Search', { inDialog: dlgId });
  const row = await page.evaluate(
    ({ d, ic }) => {
      const t = [...document.getElementById(d)!.querySelectorAll('table')].find((x) => /Identification No/.test(x.tHead?.innerText || ''));
      const r = t && [...t.tBodies[0].rows].find((x) => (x as HTMLElement).innerText.includes(ic));
      if (!r) return null;
      const s = r.querySelector('select');
      const cells = [...r.querySelectorAll('td')].map((c) => (c as HTMLElement).innerText.trim());
      return {
        ri: r.getAttribute('data-ri') ?? '',
        cb: (r.querySelector('input[type=checkbox]') as HTMLElement | null)?.id ?? '',
        sel: s ? s.id.replace(/_input$/, '') : '',
        opts: s ? [...s.options].map((o) => o.text.trim()) : [],
        fixedRole: s ? '' : cells[cells.length - 1] ?? '',
      };
    },
    { d: dlgId, ic },
  );
  if (!row) throw new Error(`${ic} not found in the committee search`);
  let roleLabel: string;
  if (row.sel) {
    const l = row.opts.find((o) => roleRe.test(o));
    if (!l) throw new Error(`No role matching ${roleRe} for ${ic}: ${row.opts.join('|')}`);
    roleLabel = l;
    await pfSelect(page, row.sel, roleLabel);
  } else {
    // Appoint FC Committee: the Role column is fixed by SIT (Chairperson if the user holds the committee's chair role,
    // else Member); a different role than wanted is refused, never accepted silently
    roleLabel = row.fixedRole;
    if (!roleRe.test(roleLabel)) throw new Error(`${ic}: SIT offers role "${roleLabel}", wanted ${roleRe}`);
  }
  const rowLoc = page.locator(`[id="${dlgId}"] tr[data-ri="${row.ri}"]`).filter({ hasText: ic }).first();
  const checked = row.cb ? await page.locator(`[id="${row.cb}"]`).isChecked() : (await rowLoc.getAttribute('aria-selected')) === 'true';
  if (!checked) await (row.cb ? page.locator(`[id="${row.cb.replace(/_input$/, '')}"] .ui-chkbox-box`) : rowLoc.locator('.ui-chkbox-box')).click({ force: true });
  await pfIdle(page);
  await clickButton(page, 'OK', { inDialog: dlgId });
  const stuck = await page.evaluate((d) => {
    const el = document.getElementById(d);
    if (!el || getComputedStyle(el).display === 'none' || el.getAttribute('aria-hidden') === 'true') return null;
    return [...el.querySelectorAll('.ui-messages, .ui-message, .ui-growl')].map((m) => (m as HTMLElement).innerText.trim()).filter(Boolean).join(' | ') || 'no message';
  }, dlgId);
  if (stuck) throw new Error(`${ic} as ${roleLabel} not accepted: ${stuck}`);
  return `${ic} added as ${roleLabel}`;
}

export async function selectApprover(page: Page, name: string, tab = 'Approval', login?: string) {
  await openTab(page, tab);
  const pl = page.locator('.ui-picklist:visible').first();
  if (await pl.locator('.ui-picklist-target li', { hasText: name }).count()) return `${name} already selected`;
  let item = pl.locator('.ui-picklist-source li', { hasText: name }).first();
  // Two SIT users can share a name (2026-12-04: "Committee Appointment Approver 25010101" = 250101010003 and the older
  // 200000000022). With a login: pick the item whose value is that user's USER_ID / USER_ORG_ID; never guess.
  const same = pl.locator('.ui-picklist-source li', { hasText: name });
  if (login && (await same.count()) > 1) {
    const ids = sitQuery(`select u.user_id, o.user_org_id from ngep_sit.pm_user u join ngep_sit.pm_user_org o on o.user_id = u.user_id where u.login_id = '${login.replace(/\D/g, '')}'`)[0] ?? [];
    const values = await same.evaluateAll((els) => els.map((e) => `${e.getAttribute('data-item-value') ?? ''}|${(e as HTMLElement).innerText.trim()}`));
    const idx = values.findIndex((v) => ids.some((id) => id && v.split('|')[0] === String(id).trim()));
    if (idx < 0) throw new Error(`Approver "${name}": ${values.length} users share this name and none has the value of ${login} (ids ${ids.join('/')}); items: ${values.join(' ; ')}`);
    item = same.nth(idx);
  }
  if (!(await item.count())) {
    const first = pl.locator('.ui-picklist-source li').first();
    if (!(await first.count())) throw new Error(`Approver "${name}" not in the Available list, and the list is empty`);
    name = (await first.innerText()).trim().replace(/\s+/g, ' ');
    item = first;
  }
  await item.click({ force: true });
  await pl.locator('.ui-picklist-button-add').first().click({ force: true });
  await page.waitForTimeout(1500);
  await pfIdle(page);
  if (!(await pl.locator('.ui-picklist-target li', { hasText: name }).count())) {
    await item.dblclick({ force: true });
    await pfIdle(page);
  }
  if (!(await pl.locator('.ui-picklist-target li', { hasText: name }).count())) throw new Error(`Approver "${name}" did not move to Selected`);
  return `${name} selected`;
}

/** QT-002 (60002 → 60024): open the draft from the task list, category, committee, approver, Save, Submit. */
export async function completeAndSubmit(ctx: StageCtx, qt: string): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  // a Central draft opened while the PTJ's IS_BPK = 0 shows no contract type, and Save then clears it (SIT 2026-12-29)
  const type = process.env.QA_QT_CONTRACT_TYPE;
  if (type) {
    const sel = page.locator('select[id$=":form:contractType_input"]');
    await sel.waitFor({ state: 'attached', timeout: 30_000 });
    const shown = () => sel.evaluate((s) => (s as HTMLSelectElement).selectedOptions[0]?.text.trim() ?? '');
    if ((await shown()) !== type) {
      await pfSelect(page, ((await sel.getAttribute('id')) ?? '').replace(/_input$/, ''), type);
      await pfIdle(page);
    }
    if ((await shown()) !== type) throw new Error(`Contract Type shows "${await shown()}", wanted ${type} (nothing saved)`);
    log(`contract type: ${type}; fulfilment: ${await page.locator('select[id$=":form:fulfilId_input"]').evaluate((s) => (s as HTMLSelectElement).selectedOptions[0]?.text.trim() ?? '')}`);
  }
  log(`category: ${await addCategory(page, QT_SIT.categoryCode)}`);
  for (const m of QT_SIT.committee) log(`committee: ${await addCommitteeMember(page, m.ic, m.role)}`);
  log(`approver: ${await selectApprover(page, QT_SIT.approver, 'Approval', QT_SIT.users.COMMITTEE_APPROVER)}`);
  await clickButton(page, 'Save');
  await page.waitForTimeout(1500);
  log(`save: ${(await pageMessages(page)).join(' | ')}`);
  const msgs = await pressAndConfirm(page, 'Submit', log);
  if (msgs.some((m) => /ERR-|mandatory|invalid|required|tidak/i.test(m))) throw new Error(`Submit rejected: ${msgs.join(' | ')}`);
  return { messages: msgs };
}

/** Generic approver (60024 committee approval, 60005 publication, 60030 BPK): open, claim if needed, remark, Approve. */
export async function approveTask(ctx: StageCtx, qt: string, { button = 'Approve', remark = 'Approved (QA automation)' } = {}): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  await page.evaluate((remark) => {
    for (const t of document.querySelectorAll('textarea')) {
      const ta = t as HTMLTextAreaElement;
      if (ta.offsetWidth && !ta.readOnly && !ta.disabled && !ta.value && !ta.closest('.ui-dialog')) {
        ta.value = remark;
        ta.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }, remark);
  const msgs = await pressAndConfirm(page, button, log);
  if (!msgs.some((m) => /success|is approved|is verified|submitted|endorsed|signed off|published/i.test(m))) throw new Error(`${button} not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: msgs };
}

/**
 * QT-109: the Publication Approver sends the documents back (60005 → 60006). The button label is not known from SIT yet:
 * the first visible one of the candidates is pressed; none → fail BEFORE any click, listing the buttons on the form.
 */
export async function reviseTask(ctx: StageCtx, qt: string, candidates = ['Revise', 'Send for Revision', 'Return for Revision', 'Kaji Semula', 'Return']): Promise<{ messages: string[] }> {
  const { page, log } = ctx;
  await openTask(page, ctx.baseURL, qt, log);
  const visible = (await page.locator('button:visible').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  const button = candidates.find((c) => visible.includes(c));
  if (!button) throw new Error(`No revise button on ${qt} (nothing pressed). Buttons: ${visible.join(' | ')}`);
  await page.evaluate((remark) => {
    for (const t of document.querySelectorAll('textarea')) {
      const ta = t as HTMLTextAreaElement;
      if (ta.offsetWidth && !ta.readOnly && !ta.disabled && !ta.value && !ta.closest('.ui-dialog')) {
        ta.value = remark;
        ta.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }, 'Please revise (QA automation)');
  const msgs = await pressAndConfirm(page, button, log);
  if (!msgs.some((m) => /success|revis|returned|sent back|submitted/i.test(m))) throw new Error(`${button} not confirmed: ${msgs.join(' | ') || 'no message'}`);
  return { messages: msgs };
}
