import { test, scenario } from '../../../fixtures/test';
import { g2g001, g2g002 } from '../../../support/modules/sm/g2g';

/*
 * New G2G (Government-to-Government) supplier account on SIT, until the first login. Stage code in
 * support/modules/sm/g2g.ts (ported from CDC-Playwright G2G-ACC-01.spec.ts).
 * DATA-CHANGING (SIT): an organisation profile and a supplier account (audited). Rerun = continue the latest account;
 * G2G_NEW=1 starts a new agency.
 */
test.describe.configure({ mode: 'serial' });

const meta = (id: string, role: string, expected: string) =>
  scenario({ cr: 'G2G-REG', id, module: 'Supplier Management / G2G Registration', role, tags: ['@g2g-registration'], expected: `Proposed — Pending QA Review: ${expected}` });

test('G2G-001 System Administrator creates the agency Organisation Profile', meta('G2G-001', 'System Administrator', 'Organisation Profile (Others > Federal Statutory Body) saved'), async ({ page, env, evidence }) => {
  test.setTimeout(15 * 60_000);
  await g2g001({ page, env, evidence });
});

test('G2G-002 Register the G2G account for the agency until first login', meta('G2G-002', 'Supplier (new, G2G)', 'Online Registration (G2G Account) accepted → activation e-mail → activation → first-time-login e-mail → password changed; the account logs in'), async ({ page, env, evidence }) => {
  test.setTimeout(45 * 60_000);
  await g2g002({ page, env, evidence });
});
