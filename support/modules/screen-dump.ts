// Read-only screen dump for probe tools: buttons, inputs, selects, tables, dialogs, messages + a full-page screenshot
// in %TEMP%/qa-probe/pp-<tag>.png. Clicks nothing.
import os from 'node:os';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { pageMessages } from './qt/pf';

export async function dumpScreen(page: Page, tag: string) {
  const info = await page.evaluate(() => {
    const vis = (e: Element) => !!(e as HTMLElement).offsetParent;
    const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();
    const label = (e: Element) => { let n: Element | null = e; for (let i = 0; i < 4 && n; i++) { n = n.parentElement; const t = clean((n as HTMLElement | null)?.innerText); if (t) return t.slice(0, 80); } return ''; };
    const inputs = [...document.querySelectorAll('input[type=text], textarea, input:not([type])')].filter(vis).map((i) => `${(i as HTMLInputElement).readOnly ? '(ro) ' : ''}${i.id} = "${(i as HTMLInputElement).value}" | ${label(i)}`);
    const selects = [...document.querySelectorAll('select')].filter((s) => vis(s.closest('.ui-selectonemenu') ?? s)).map((s) => `${s.id} = "${(s as HTMLSelectElement).selectedOptions[0]?.text ?? ''}" [${[...(s as HTMLSelectElement).options].map((o) => o.text.trim()).slice(0, 20).join(' / ')}]`);
    const buttons = [...new Set([...document.querySelectorAll('button')].filter(vis).map((b) => `${clean((b as HTMLElement).innerText) || b.id}${(b as HTMLButtonElement).disabled ? ' (disabled)' : ''}`))];
    const tables = [...document.querySelectorAll('table')].filter((t) => vis(t) && t.tHead && clean(t.tHead.innerText)).map((t) => `${clean(t.tHead!.innerText).slice(0, 250)} :: ${[...t.tBodies[0]?.rows ?? []].slice(0, 4).map((r) => clean((r as HTMLElement).innerText).slice(0, 150)).join(' || ')}`);
    const dialogs = [...document.querySelectorAll('.ui-dialog')].filter((d) => vis(d) && d.getAttribute('aria-hidden') !== 'true').map((d) => clean((d as HTMLElement).innerText).slice(0, 400));
    return { inputs, selects, buttons, tables, dialogs, text: clean(document.querySelector('form')?.textContent).slice(0, 900) };
  });
  console.log(`\n===== ${tag} =====\nbuttons: ${info.buttons.join(' | ')}\ninputs:\n  ${info.inputs.join('\n  ')}\nselects:\n  ${info.selects.join('\n  ')}\ntables:\n  ${info.tables.join('\n  ')}\ndialogs: ${info.dialogs.join(' || ')}\ntext: ${info.text}`);
  const shot = path.join(os.tmpdir(), 'qa-probe', `pp-${tag.replace(/\W+/g, '_')}.png`);
  await page.screenshot({ path: shot, fullPage: true });
  console.log(`screenshot: ${shot}\nmessages: ${(await pageMessages(page)).join(' | ')}`);
}
