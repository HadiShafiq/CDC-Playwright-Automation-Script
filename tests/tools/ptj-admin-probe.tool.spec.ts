// READ-ONLY probe of the PTJ Admin "Organisation and User Administration" screens. Clicks only the menu/links named in
// QA_CLICKS ("a|b|c", in order); never Save/Submit. Dumps links, buttons, fields, selects and a screenshot per step.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test, type Page } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { ssoLogin } from '../../support/mof/sso';
import { pfIdle } from '../../support/modules/qt/pf';

const outDir = path.join(os.tmpdir(), 'qa-probe');

async function dump(page: Page, tag: string) {
  await pfIdle(page).catch(() => {});
  const info = await page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent;
    const lab = (e: Element) => {
      const id = e.id;
      const l = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : null;
      return (l?.textContent ?? e.closest('tr')?.querySelector('td')?.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60);
    };
    return {
      links: [...document.querySelectorAll('a')].filter(vis).map((a) => a.textContent!.trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 120),
      buttons: [...document.querySelectorAll('button,input[type=submit],input[type=button]')].filter(vis).map((b) => ((b as HTMLInputElement).value || b.textContent || '').trim() + ((b as HTMLButtonElement).disabled ? '(disabled)' : '')),
      fields: [...document.querySelectorAll('input[type=text],input:not([type]),textarea,input[type=checkbox],input[type=radio]')].filter(vis).map((f) => `${(f as HTMLInputElement).type} ${f.id} | ${lab(f)}`),
      selects: [...document.querySelectorAll('select')].map((s) => `${s.id} | ${lab(s)} | ${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).slice(0, 25).join(' / ')}`),
      text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 2500),
    };
  });
  console.log(`===== ${tag} =====\nurl ${page.url()}\nlinks: ${info.links.join(' | ')}\nbuttons: ${info.buttons.join(' | ')}\nfields:\n  ${info.fields.join('\n  ')}\nselects:\n  ${info.selects.join('\n  ')}\ntext: ${info.text}`);
  await page.screenshot({ path: path.join(outDir, `ptjadmin-${tag}.png`), fullPage: true });
}

test('ptj-admin-probe @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'ptj-admin-probe');
  test.setTimeout(10 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  fs.mkdirSync(outDir, { recursive: true });
  const user = process.env.QA_USER!;
  const pw = await loadPasswordFor(env.name, user);
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, (m) => console.log(m));
  await page.goto(`${env.baseURL}/web/epapp/dashboard`);
  await dump(page, '00-dashboard');
  const clicks = (process.env.QA_CLICKS ?? 'Organisation and User Administration').split('|').map((s) => s.trim()).filter(Boolean);
  let i = 1;
  for (const c of clicks) {
    if (/^(save|submit|confirm|yes|delete|approve)$/i.test(c)) throw new Error(`refusing to click "${c}" (read-only probe)`);
    const el = page.getByRole('link', { name: c, exact: true }).or(page.getByRole('button', { name: c, exact: true })).or(page.getByRole('tab', { name: c, exact: true })).first();
    await el.click();
    await page.waitForLoadState('domcontentloaded');
    await dump(page, `${String(i++).padStart(2, '0')}-${c.replace(/\W+/g, '_').slice(0, 30)}`);
  }
});
