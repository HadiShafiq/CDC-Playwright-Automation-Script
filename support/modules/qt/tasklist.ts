import type { Page } from '@playwright/test';
import { pfIdle, settledEval } from './pf';
import { scanTypes, typeScanOn } from './type-scan';

/**
 * Task List (/web/epapp/task-list): find a document's task in My Task or Group Task (paging both), claim a group task
 * from its row, open it. Ported from ngep-runner lib/tasklist.mjs (without its direct-URL learning).
 */
interface Row {
  section: string;
  docNo: string;
  /** second column: e.g. the DO number when the first column is its order (CO/PO), SIT 2026-11-25 */
  refNo: string;
  status: string;
  linkId: string | null;
  claimId: string | null;
}

async function readRows(page: Page): Promise<Row[]> {
  return settledEval(
    page,
    () => {
      const out: { section: string; docNo: string; refNo: string; status: string; linkId: string | null; claimId: string | null }[] = [];
      for (const t of document.querySelectorAll('table')) {
        if (!(t as HTMLElement).offsetWidth || !/Document No|No Dokumen/.test(t.tHead?.innerText || '')) continue;
        const head = [...document.querySelectorAll('*')]
          .filter((e) => /^(GROUP TASK|MY TASK|TUGAS KUMPULAN|TUGAS SAYA)$/i.test((e.textContent ?? '').trim()))
          .filter((e) => e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)
          .pop();
        for (const r of t.tBodies[0]?.rows ?? []) {
          const c = [...r.cells].map((x) => (x as HTMLElement).innerText.trim());
          if (c.length < 6) continue;
          const a = r.cells[2]?.querySelector('a');
          const claim = [...r.querySelectorAll('button')].find((b) => /^\s*(Claim|Tuntut)\s*$/i.test((b as HTMLElement).innerText));
          out.push({ section: (head?.textContent ?? '').trim(), docNo: c[0], refNo: c[1] ?? '', status: c[5], linkId: a?.id || null, claimId: claim?.id || null });
        }
      }
      return out;
    },
    undefined,
  );
}

export async function findTask(page: Page, baseURL: string, docNo: string, maxPages = 20, status?: RegExp): Promise<Row | null> {
  await page.goto(`${baseURL}/web/epapp/task-list`);
  await pfIdle(page);
  for (let p = 0; p < maxPages; p++) {
    // the number can share the first cell with its order ("CO260000000006663\n60000730212600002" for a DO, SIT
    // 2026-11-25) or sit in the second cell: exact first, then any whole word of the first two cells
    // status: pick the task of one workflow when the document has several (CT FU next to SA, 2026-12-02)
    const rows = (await readRows(page)).filter((r) => !status || status.test(r.status));
    const hit = rows.find((r) => r.docNo === docNo) ?? rows.find((r) => `${r.docNo} ${r.refNo}`.split(/\s+/).includes(docNo));
    if (hit) return hit;
    const nexts = page.locator('.ui-paginator-next:not(.ui-state-disabled)');
    if (!(await nexts.count())) return null;
    for (let i = 0; i < (await nexts.count()); i++) await nexts.nth(i).click().catch(() => {});
    await pfIdle(page);
  }
  return null;
}

/** Open docNo's task (claiming a group task first); waits up to waitMinutes for BPM to create it. */
export async function openTask(page: Page, baseURL: string, docNo: string, log: (m: string) => void, waitMinutes = 8, status?: RegExp): Promise<Row> {
  let hit = await findTask(page, baseURL, docNo, 20, status);
  for (let waited = 0; !hit?.linkId && waited < waitMinutes * 60; waited += 20) {
    if (waited === 0) log(`${docNo} not on this user's task list yet: waiting up to ${waitMinutes} min`);
    await page.waitForTimeout(20_000);
    hit = await findTask(page, baseURL, docNo, 20, status);
  }
  if (!hit?.linkId) throw new Error(`${docNo} is not in this account's My Task (no result)`);
  for (let i = 0; hit?.claimId && i < 3; i++) {
    await settledEval(page, (id: string) => (document.getElementById(id) as HTMLElement).click(), hit.claimId);
    await pfIdle(page);
    const yes = page.locator('.ui-dialog[aria-hidden="false"] button', { hasText: /^\s*(Yes|Ya|OK)\s*$/ });
    if (await yes.count()) {
      await yes.first().click();
      await pfIdle(page);
    }
    await page.waitForTimeout(2000);
    hit = await findTask(page, baseURL, docNo, 20, status);
    log(`claimed ${docNo}: now in ${hit?.section || '?'}`);
  }
  if (hit?.claimId) throw new Error(`Could not claim ${docNo} from the task list`);
  if (!hit?.linkId) throw new Error(`Task for ${docNo} not found after claiming`);
  // SIT sometimes opens a task with an empty form (title only, still logged in; QT260000000004875 / 4876, 2026-12-16).
  // Nothing has been entered or sent yet, so the task is simply opened again.
  for (let i = 1; ; i++) {
    await settledEval(page, (id: string) => (document.getElementById(id) as HTMLElement).click(), hit.linkId!);
    // a slow SIT (2026-12-17 afternoon): the task page opens but its load event comes late: wait for the navigation, then up to 2 min for the load
    await page.waitForURL((u) => !/\/task-list/.test(u.pathname), { timeout: 45_000, waitUntil: 'commit' });
    await page.waitForLoadState('load', { timeout: 120_000 }).catch(() => log(`${docNo}: task page still loading after 2 min, continuing`));
    await page.waitForLoadState('networkidle').catch(() => {});
    await pfIdle(page);
    const shown = await page.locator('#main-content button:visible').first().waitFor({ timeout: 10_000 }).then(() => true, () => false);
    if (shown || i >= 3) {
      if (typeScanOn()) await scanTypes(page, docNo, 'task opened');
      return hit;
    }
    log(`${docNo}: SIT opened an empty task form; opening it again (${i}/2)`);
    await page.waitForTimeout(5000);
    const again = await findTask(page, baseURL, docNo, 20, status);
    if (!again?.linkId) throw new Error(`${docNo} is no longer in My Task after an empty form (no result)`);
    hit = again;
  }
}
