// READ-ONLY: Create Quotation / Tender form filled as createDraft does, reading the read-only "Procurement Method" after
// each field, then leaves WITHOUT Save (user 2026-12-04: find what makes a QT a Tender, for the Procurement Board).
//   QA_TOOL=qt-method-probe QA_USER=250101010001 QA_PRICE=2000000 [QA_FULFIL="One-off"] TEST_ENV=SIT npx playwright test tests/tools/qt-method-probe.tool.spec.ts
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';
import { QT_SIT } from '../../support/modules/qt/stages';

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('qt-method-probe @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'qt-method-probe');
  test.setTimeout(8 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const user = process.env.QA_USER ?? '250101010001';
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  await page.goto(`${env.baseURL}/web/epapp/create-quotation-tender`);
  await pfIdle(page);
  const NS = await page.evaluate(() => (document.querySelector('[id$=":form:title1"]') as HTMLElement).id.replace('title1', ''));
  const method = async (p: Page, tag: string) => {
    await pfIdle(p).catch(() => {});
    const v = await p.evaluate(() => {
      const lab = [...document.querySelectorAll('td,label,span')].find((e) => /^\s*Procurement Method\s*\*?\s*$/.test(e.textContent ?? ''));
      let n: Element | null | undefined = lab; let val = '';
      for (let i = 0; i < 4 && n && !val; i++) { n = n.parentElement; val = [...(n?.querySelectorAll('input') ?? [])].map((x) => (x as HTMLInputElement).value).filter(Boolean).join(' / '); }
      return val;
    });
    console.log(`${tag}: Procurement Method = "${v}"`);
  };
  const clickId = (id: string) => page.evaluate((x) => (document.getElementById(x) as HTMLElement).click(), id);
  await clickId(`${NS}panelTitle:1`);
  await method(page, 'start');
  const price = page.locator(`[id="${NS}expIntendedPrice"]`);
  await price.click();
  await price.pressSequentially(process.env.QA_PRICE ?? '2000000');
  await price.press('Tab');
  await method(page, 'price typed');
  await pfSelect(page, `${NS}qtmaintainprocTypeBoCategory`, process.env.QA_TYPECAT ?? QT_SIT.procTypeCategory);
  await method(page, 'type category');
  await pfSelect(page, `${NS}procCategory`, QT_SIT.procCategory);
  await method(page, 'proc category');
  await clickId(`${NS}evalType:0`);
  await method(page, '1 tier');
  await pfSelect(page, `${NS}contractType`, QT_SIT.contractType);
  await method(page, 'contract type');
  await pfSelect(page, `${NS}fulfilId`, process.env.QA_FULFIL ?? QT_SIT.fulfilment);
  await method(page, 'fulfilment');
  console.log(`price field: "${await price.inputValue()}"`);
  // PCB (2026-12-07): every SIT Procurement Board approval QT is QT_TYPE 'R' (Restricted). Where can the type be chosen?
  const typeInfo = await page.evaluate(() => {
    const el = document.querySelector('[id$=":qtTypeTxt"]') as HTMLInputElement | null;
    const restricted = [...document.querySelectorAll('select option, label, span, td, input[type=radio]')].filter((e) => /restrict|terhad/i.test((e as HTMLElement).textContent || (e as HTMLInputElement).value || '')).map((e) => `${e.tagName}#${(e.closest('[id]') as HTMLElement)?.id?.split(':').pop()}: ${(e.textContent || '').trim().slice(0, 60)}`);
    const radios = [...document.querySelectorAll('input[type=radio]')].map((r) => `${(r as HTMLInputElement).name.split(':').pop()}=${(r as HTMLInputElement).value}${(r as HTMLInputElement).checked ? '*' : ''}${(r as HTMLInputElement).disabled ? '(disabled)' : ''}`);
    return { qtTypeTxt: el ? `${el.value} readonly=${el.readOnly} disabled=${el.disabled} tag=${el.tagName}` : 'none', restricted, radios };
  });
  console.log(`Quotation / Tender Type: ${JSON.stringify(typeInfo)}`);
  // leave without Save
});
