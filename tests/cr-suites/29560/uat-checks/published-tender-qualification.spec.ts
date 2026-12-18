// CR 29560 (Notice Board: Check Qualification) - UAT evidence of the Published Tender cases whose screenshots showed
// the wrong record. READ-ONLY on UAT: see the UAT exception in CLAUDE.md. Hand-written: no cr.json here, so
// `npm run suites:gen` leaves this folder alone (these cases have no registry flow).
//   E2E_USERNAME=<supplier> E2E_PASSWORD=<...> TEST_ENV=UAT npx playwright test tests/cr-suites/29560 --project=flows
// The login is the one in the pack's Test Data; never write it here (public repo).
import path from 'node:path';
import type { BrowserContext, Page } from '@playwright/test';
import { expect, isOnLoginPage, scenario, test } from '../../../../fixtures/test';
import { loadCredentials } from '../../../../support/credentials';
import { ssoLogin, ssoLogout } from '../../../../support/mof/sso';
import { getEnv } from '../../../../config/environments';
import { checkQualification, openInvitation, setLanguage, type Lang } from '../../../../support/modules/qt/notice-board';
import { sensitiveMasks } from '../../../../support/redact';

// "Bumiputra" is how the Open For value is spelled on screen.
const CASES: { id: string; lang: Lang; qt: string; criterion: RegExp; invitation: boolean }[] = [
  { id: 'TQF-LS-Q-01', lang: 'EN', qt: 'QT260000000002829', criterion: /^Locality \(State\) (SABAH SARAWAK|SARAWAK SABAH)$/, invitation: true },
  { id: 'TQF-LS-Q-02', lang: 'BM', qt: 'QT260000000002829', criterion: /^Lokaliti \(Negeri\) (SABAH SARAWAK|SARAWAK SABAH)$/, invitation: true },
  { id: 'TQF-OF-Q-BP-02', lang: 'EN', qt: 'QT260000000002812', criterion: /^Open For Bumiputra$/, invitation: false },
  { id: 'TQF-OF-Q-BP-03', lang: 'BM', qt: 'QT260000000002770', criterion: /^Terbuka Kepada Semua$/, invitation: false },
  { id: 'TQF-OF-Q-BP-04', lang: 'BM', qt: 'QT260000000002810', criterion: /^Terbuka Kepada Bumiputra$/, invitation: false },
];

test.use({ viewport: { width: 1280, height: 720 } }); // same width as the other pictures of the pack

/** One login for the whole file: the cookies stay in memory only. */
let session: Awaited<ReturnType<BrowserContext['cookies']>> | undefined;

const fullPage = async (page: Page, file: string) => {
  // UAT shares its login and logout pages with SIT, so SIT addresses cannot be blocked: check the host instead.
  expect(new URL(page.url()).host, 'evidence must come from UAT').toBe('ngepuat.eperolehan.com.my');
  await page.mouse.move(5, 700); // a hovered menu would cover the page
  await expect(page.locator('#navigation ul.child-menu:visible')).toHaveCount(0);
  await page.screenshot({ path: file, fullPage: true, mask: sensitiveMasks(page), animations: 'disabled' });
};

// Sessions left open made UAT end the next login straight away (2026-12-16).
test.afterAll(async ({ browser }) => {
  if (!session) return;
  const context = await browser.newContext();
  await context.addCookies(session);
  await ssoLogout(await context.newPage(), getEnv());
  await context.close();
  session = undefined;
});

for (const c of CASES) {
  test(
    `${c.id} ${c.qt} (${c.lang})`,
    scenario({
      cr: 'CR29560', id: c.id, module: 'QT', role: 'MOF Supplier',
      expected: 'The criterion has a tick; the message says Qualified / Layak with the proposal link',
    }),
    async ({ page, env, evidence }) => {
      test.setTimeout(240_000);
      if (env.name !== 'UAT') throw new Error('CR29560 evidence is taken on UAT only (the tenders do not exist on SIT)');
      const login = await loadCredentials(env.name);
      if (!login) throw new Error('Set E2E_USERNAME and E2E_PASSWORD');
      if (session) {
        await page.context().addCookies(session);
        await page.goto(`${env.baseURL}/web/epapp/dashboard`);
      }
      if (!session || isOnLoginPage(page, env)) {
        await ssoLogin(page, env, login.username, login.password, (m) => evidence.log(m));
        session = await page.context().cookies();
      }
      await setLanguage(page, env, c.lang);

      const q = await checkQualification(page, c.lang, c.qt);
      await fullPage(page, path.join(evidence.dir, `CR29560_${c.id}_1_qualification.png`));
      evidence.log(JSON.stringify(q));
      evidence.actual(`${c.qt} (${q.title}): ${q.message}`);
      expect(q.criteria.find((r) => c.criterion.test(r.text))?.icon, `criterion ${c.criterion}`).toBe('tick');
      // Soft Certificate shows a cross here and the result is still Qualified: expected (QA, 2026-12-16).
      expect(q.result).toBe('Qualified');
      expect(q.hasProposalLink).toBe(true);

      if (c.invitation) {
        expect(await openInvitation(page, c.lang, c.qt)).toBe(`Invitation to Tender ${c.qt}`);
        await fullPage(page, path.join(evidence.dir, `CR29560_${c.id}_2_notification.png`));
      }
    },
  );
}
