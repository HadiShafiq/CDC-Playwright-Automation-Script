// READ-ONLY: Prepare LOA of a Central QT, the Agency search pop-up (Contract Details). Clicks the task, "Prepare Letter Of
// Acceptance", the magnifier and optionally Search in the pop-up; never Select, Save or Submit.
//   TEST_ENV=SIT QA_TOOL=loa-agency-probe QA_DOC=QT… QA_USER=520107000001 npx playwright test tests/tools/loa-agency-probe.tool.spec.ts --project=tools
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor, loadSharedOfficerPassword } from '../../support/credentials';
import { ssoLogin, ssoLogout } from '../../support/mof/sso';
import { pfIdle } from '../../support/modules/qt/pf';
import { openTask } from '../../support/modules/qt/tasklist';

test('loa-agency-probe @tool', async ({ page }) => {
  test.skip(process.env.QA_TOOL !== 'loa-agency-probe');
  test.setTimeout(3 * 60_000);
  const env = getEnv();
  if (env.name !== 'SIT') throw new Error('SIT only');
  const out = path.join(os.tmpdir(), 'qa-probe');
  fs.mkdirSync(out, { recursive: true });
  const user = process.env.QA_USER ?? '';
  const log = (m: string) => console.log(m);
  const pw = (await loadPasswordFor(env.name, user)) ?? (await loadSharedOfficerPassword(env.name));
  if (!pw) throw new Error(`no password for ${user}`);
  await ssoLogin(page, env, user, pw, log);
  try {
    await openTask(page, env.baseURL, process.env.QA_DOC ?? '', log, 1);
    await page.getByRole('button', { name: 'Prepare Letter Of Acceptance' }).first().click();
    await pfIdle(page);
    await page.locator('[id$="fileExtNo"]').first().waitFor({ timeout: 30_000 });
    const near = await page.evaluate(() => {
      const lab = [...document.querySelectorAll('label, span, div, td')].find((e) => (e as HTMLElement).offsetParent && /^\s*Agency\s*$/.test(e.textContent ?? ''));
      let box: HTMLElement | null | undefined = lab as HTMLElement | undefined;
      while (box && !box.querySelector('input[type=text]')) box = box.parentElement;
      return { links: [...(box?.querySelectorAll('a, button') ?? [])].map((e) => e.id).filter(Boolean), html: (box?.outerHTML ?? '').replace(/\s+/g, ' ').slice(0, 2500) };
    });
    console.log(`near: ${JSON.stringify(near)}`);
    const link = near.links.find((id) => /lovLink$|lov/i.test(id)) ?? near.links[0];
    if (!link) return;
    await page.locator(`[id="${link}"]`).click();
    await pfIdle(page);
    const dlg = page.locator('.ui-dialog:visible').last();
    await dlg.waitFor({ timeout: 20_000 });
    console.log(`dialog: ${(await dlg.innerText()).replace(/\s+/g, ' ').slice(0, 2500)}`);
    await page.screenshot({ path: path.join(out, 'loa-agency.png') });
    const search = dlg.getByRole('button', { name: 'Search', exact: true });
    if (await search.count()) {
      await search.first().click();
      await pfIdle(page);
      console.log(`after Search: ${(await dlg.innerText()).replace(/\s+/g, ' ').slice(0, 3000)}`);
      await page.screenshot({ path: path.join(out, 'loa-agency-search.png') });
    }
  } finally {
    await ssoLogout(page, env).catch(() => {});
  }
});
