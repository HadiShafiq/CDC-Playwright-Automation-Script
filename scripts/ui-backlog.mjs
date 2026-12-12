// UI backlog: statuses SIT reaches on screens (class UI_NO_FLOW / FLOW / FLOW_MANUAL) that are proven only by
// simulation so far. Goal (user 2026-12-12): reach every one of them through the UI with a registry flow.
// Reads .data/SIT/status-proven.json (QA_TOOL=coverage tests/tools/coverage.tool.spec.ts) and keeps the work notes of
// registry/ui-backlog.json (flow, result, run id, conditions found). Writes registry/ui-backlog.json + docs/ui-backlog.md.
// Run: node scripts/ui-backlog.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const proven = JSON.parse(fs.readFileSync(path.join(ROOT, '.data', 'SIT', 'status-proven.json'), 'utf8'));
const file = path.join(ROOT, 'registry', 'ui-backlog.json');
const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).items : [];
const keep = new Map(old.map((i) => [`${i.docType}:${i.statusId}`, i]));

const UI = /^(UI_NO_FLOW|FLOW|FLOW_MANUAL)$/;
const items = [];
for (const r of proven.rows) {
  const k = `${r.docType}:${r.statusId}`;
  const prev = keep.get(k);
  if (!UI.test(r.class)) continue;
  if (r.state === 'RUN') {
    if (prev) items.push({ ...prev, state: 'DONE_UI', evidence: r.evidence });
    continue;
  }
  if (r.state !== 'SIMULATED' && !prev) continue;
  items.push({
    module: r.module,
    docType: r.docType,
    statusId: r.statusId,
    en: r.en,
    class: r.class,
    state: prev?.state && prev.state !== 'DONE_UI' ? prev.state : 'TODO',
    simulatedOn: r.state === 'SIMULATED' ? r.evidence : prev?.simulatedOn ?? '',
    flow: prev?.flow ?? '',
    conditions: prev?.conditions ?? [],
    notes: prev?.notes ?? '',
  });
}
items.sort((a, b) => a.module.localeCompare(b.module) || a.docType.localeCompare(b.docType) || String(a.statusId).localeCompare(String(b.statusId)));
fs.writeFileSync(file, JSON.stringify({ generatedFrom: `status-proven.json ${proven.at}`, items }, null, 1) + '\n');

const STATES = { TODO: 'Not started', EXPLORING: 'Screens/conditions being explored', BLOCKED: 'Blocked (see notes)', DONE_UI: 'Reached through the UI (run)' };
const count = (s) => items.filter((i) => i.state === s).length;
const out = [
  '# UI backlog (generated)',
  '',
  'Statuses SIT reaches on screens that are proven only by simulation. Goal (user 2026-12-12): reach each through the UI',
  'with a registry flow, and record every condition (branch) met on the way. Edit `registry/ui-backlog.json` (state, flow,',
  'conditions, notes), then `node scripts/ui-backlog.mjs`. Recount first: `QA_TOOL=coverage` coverage tool.',
  '',
  `Source: ${proven.at}. ` + Object.entries(STATES).map(([s, m]) => `**${s}** ${count(s)} (${m})`).join(' · '),
  '',
];
let last = '';
for (const i of items) {
  const g = `${i.module} / ${i.docType}`;
  if (g !== last) {
    out.push('', `## ${g}`, '', '| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |', '|---|---|---|---|---|---|---|');
    last = g;
  }
  const cond = [...i.conditions, i.notes].filter(Boolean).join('; ').replace(/\|/g, '/');
  out.push(`| ${i.statusId} | ${i.en} | ${i.class} | ${i.state} | ${i.flow} | ${String(i.simulatedOn ?? '').replace(/\|/g, '/')} | ${cond} |`);
}
fs.writeFileSync(path.join(ROOT, 'docs', 'ui-backlog.md'), out.join('\n') + '\n');
console.log(`ui-backlog: ${items.length} items; ` + Object.keys(STATES).map((s) => `${s} ${count(s)}`).join(', '));
