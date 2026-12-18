import fs from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';

/**
 * READ-ONLY (user 2026-12-16): does any dropdown / radio on the QT screens offer a Quotation / Tender Type other than
 * Open (International, Limited, Manual QT, Selective, Request for Proposal, PK7 / WP Item)? Reads every select option
 * and radio label in the page, hidden dialogs included, and appends one line per screen to
 * .data/SIT/wip-qt/type-scan.jsonl. Never changes the page; never fails a step.
 */
const FILE = path.join(__dirname, '..', '..', '..', '.data', 'SIT', 'wip-qt', 'type-scan.jsonl');
export async function scanTypes(page: Page, doc: string, where: string) {
  try {
    const r = await page.evaluate(() => {
      // whole option = a type name ("Proceed Manual Due To …" and item descriptions are not types)
      const re = /^(international|limited( tendering)?|manual( qt)?|selective( tendering)?|request for proposal|rfp|restricted( tender)?|.{0,20}pk ?7.{0,20}|wp item|antarabangsa|tender terhad|tender terpilih)$/i;
      const owner = (e: Element) => { const d = e.closest('.ui-dialog'); return d ? `dialog "${d.querySelector('.ui-dialog-title')?.textContent?.trim() ?? ''}"` : 'form'; };
      const hits: string[] = [];
      const sel = [...document.querySelectorAll('select')];
      for (const s of sel) for (const o of s.options) if (re.test(o.text.trim())) hits.push(`${owner(s)} select ${s.id.split(':').pop()}: ${o.text.trim()}`);
      const rad = [...document.querySelectorAll('input[type=radio]')];
      for (const x of rad) { const l = document.querySelector(`label[for="${x.id}"]`)?.textContent?.trim() ?? ''; if (re.test(l)) hits.push(`${owner(x)} radio ${x.id.split(':').slice(-2).join(':')}: ${l}`); }
      const type = [...document.querySelectorAll('input[type=radio][id*="tenderType"]')].map((x) => document.querySelector(`label[for="${x.id}"]`)?.textContent?.trim());
      const body = (document.querySelector('#main-content') as HTMLElement | null)?.innerText ?? '';
      return { title: document.title, status: body.match(/Status\s+(Pending[^\n]{0,90})/)?.[1]?.trim() ?? '', selects: sel.length, radios: rad.length, qtType: type, hits };
    });
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.appendFileSync(FILE, JSON.stringify({ at: new Date().toISOString(), doc, where, ...r }) + '\n');
    return r;
  } catch {
    return undefined;
  }
}
export const typeScanOn = () => process.env.QA_TYPE_SCAN === '1' || process.env.QA_LOGIN_LOCK === '1';
