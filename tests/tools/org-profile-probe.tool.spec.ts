// Organisation Profile Maintenance (sys): search a PTJ by code, open its edit page and dump it (read-only), or with
// QA_SET_EP_PTJ=1 tick "PTJ identified for Procurement" and Update (user request 2026-12-03). Never clicks Save otherwise.
//   QA_TOOL=org-profile-probe QA_ORG=25160104 [QA_ACTION=Update] [QA_USER=sys]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle, pfSelect } from '../../support/modules/qt/pf';

const outDir = path.join(os.tmpdir(), 'qa-probe');
const F = '_pmOrganisation_WAR_NGePportlet_:form:';

async function dump(page: Page, tag: string) {
  await pfIdle(page).catch(() => {});
  const info = await page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent || (e as HTMLInputElement).type === 'checkbox';
    const lab = (e: Element) => (e.closest('tr')?.innerText ?? e.parentElement?.innerText ?? '').trim().replace(/\s+/g, ' ').slice(0, 90);
    return {
      buttons: [...document.querySelectorAll('button,input[type=submit],input[type=button],a.ui-commandlink')].filter((e) => !!(e as HTMLElement).offsetParent).map((b) => ((b as HTMLInputElement).value || b.textContent || '').trim()).filter(Boolean),
      fields: [...document.querySelectorAll('input[type=text],input:not([type]),textarea,input[type=checkbox],input[type=radio]')].filter(vis).map((f) => `${(f as HTMLInputElement).type} ${f.id.replace(/^.*:form:/, '')} checked=${(f as HTMLInputElement).checked} disabled=${(f as HTMLInputElement).disabled} | ${lab(f)}`),
      selects: [...document.querySelectorAll('select')].filter((s) => !/addressTabs/.test(s.id)).map((s) => `${s.id.replace(/^.*:form:/, '')} = "${(s as HTMLSelectElement).selectedOptions[0]?.text.trim()}" of ${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).slice(0, 20).join(' / ')}`),
      text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 3500),
    };
  });
  console.log(`===== ${tag} =====\nurl ${page.url()}\nbuttons: ${info.buttons.join(' | ')}\nfields:\n  ${info.fields.join('\n  ')}\nselects:\n  ${info.selects.join('\n  ')}\ntext: ${info.text}`);
  await page.screenshot({ path: path.join(outDir, `orgprofile-${tag}.png`), fullPage: true });
}

test.afterEach(async ({ page }) => { await ssoLogout(page, getEnv()).catch(() => {}); });

test('org-profile-probe @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'org-profile-probe');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  fs.mkdirSync(outDir, { recursive: true });
  const user = process.env.QA_USER ?? 'sys';
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  await page.goto(`${env.baseURL}/web/epapp/organization-profile`);
  await pfIdle(page).catch(() => {});
  await page.locator(`[id="${F}sorSearchOrgTypeId:0"]`).check({ force: true }).catch(async () => page.locator(`label[for="${F}sorSearchOrgTypeId:0"]`).click());
  await pfIdle(page).catch(() => {});
  await pfSelect(page, `${F}orgTypeFederalList`, process.env.QA_ORG_TYPE ?? 'Pusat Tanggungjawab (PTJ)');
  await pfIdle(page).catch(() => {});
  await page.locator(`[id="${F}j_idt29"]`).fill(process.env.QA_ORG ?? '25160104');
  await page.getByRole('button', { name: 'Search' }).click();
  await pfIdle(page).catch(() => {});
  await page.waitForTimeout(2000);
  await dump(page, '01-search');
  const action = process.env.QA_ACTION;
  if (action) {
    if (/save|submit|confirm|delete/i.test(action)) throw new Error('read-only probe');
    const row = page.locator('tbody[id$="_data"] tr').first();
    const el = action === 'edit' ? row.locator('td').last().locator('a').first() : row.getByRole('link', { name: action }).or(row.getByRole('button', { name: action })).or(row.locator(`[title="${action}"]`)).first();
    await el.click();
    await pfIdle(page).catch(() => {});
    await page.waitForTimeout(3000);
    await dump(page, `02-${action}`);
    if (process.env.QA_SET_EP_PTJ === '1') {
      // user 2026-12-03: activate the PTJ for eP (tick 'PTJ identified for Procurement', Update). Once per PTJ.
      const box = page.locator(`[id="${F}isEpPtjChkBoxId_input"]`);
      if (await box.isChecked()) { console.log('already ticked: no change'); return; }
      await page.locator(`[id="${F}isEpPtjChkBoxId"] .ui-chkbox-box`).click();
      await pfIdle(page).catch(() => {});
      console.log(`ticked: ${await box.isChecked()}`);
      if (process.env.QA_FILL_ADDR === '1') {
        // user 2026-12-04: dummy SIT office address/contact (Putrajaya) where the mandatory fields are empty
        const A = `${F}addressTabs:`;
        const sel = async (name: string, label: string) => {
          const cur = (await page.locator(`[id="${A}${name}_label"]`).innerText().catch(() => '')).trim();
          if (cur && !/Select One/i.test(cur)) return console.log(`${name}: kept ${cur}`);
          await pfSelect(page, `${A}${name}`, label);
          await pfIdle(page).catch(() => {});
          await page.waitForTimeout(800);
          console.log(`${name}: ${(await page.locator(`[id="${A}${name}_label"]`).innerText().catch(() => '?')).trim()}`);
        };
        const txt = async (name: string, value: string) => {
          const el = page.locator(`[id="${A}${name}"]`);
          if ((await el.inputValue()).trim()) return;
          await el.fill(value);
          await el.blur();
          await pfIdle(page).catch(() => {});
        };
        await sel('orgState', 'WILAYAH PERSEKUTUAN PUTRAJAYA');
        await sel('orgDistrict', 'PUTRAJAYA');
        await sel('orgCity', 'PUTRAJAYA');
        await txt('address1', 'PRESINT 2');
        await txt('postCode', '62000');
        await txt('telNo:areaCodeCompId', '03');
        await txt('telNo:phoneNoCompId', '88888888');
        // Contact Person: icon next to the label opens a dialog (name, e-mail, ... → OK)
        if (!(await page.locator(`[id="${A}contactName"]`).isVisible())) {
          await page.getByText('Contact Person', { exact: true }).first().locator('xpath=following::*[self::a or self::img or self::button][1]').click();
          await pfIdle(page).catch(() => {});
          await page.locator(`[id="${A}contactName"]`).waitFor({ state: 'visible', timeout: 15_000 });
        }
        await txt('contactName', 'QA PTJ');
        await txt('contactEmail', 'listptjqa@gmail.com');
        await txt('contactPhone:areaCodeCompId', '03');
        await txt('contactPhone:phoneNoCompId', '88888888');
        const dlg = page.locator('.ui-dialog:visible').filter({ has: page.locator(`[id="${A}contactName"]`) });
        await dlg.getByRole('button', { name: 'OK', exact: true }).click();
        await pfIdle(page).catch(() => {});
        await page.waitForTimeout(800);
        await dump(page, '02b-filled');
      }
      await page.getByRole('button', { name: 'Update', exact: true }).click();
      await pfIdle(page).catch(() => {});
      await page.waitForTimeout(1500);
      await dump(page, '03-after-update');
      const yes = page.getByRole('button', { name: 'Yes', exact: true }).filter({ visible: true }).first();
      if (await yes.isVisible().catch(() => false)) { await yes.click(); await pfIdle(page).catch(() => {}); await page.waitForTimeout(3000); }
      await dump(page, '04-result');
    }
  }
});
