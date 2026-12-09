// Shortens the long Katalon spec paths (Windows 260-character limit, 2026-12-09) with the rules of
// scripts/katalon/short-names.mjs:
//   - git mv tests/katalon/** and original-scripts/<module>/katalon/** to the short names
//   - rewrites original-scripts/manifest.json "source"
// Other files keep the Katalon names on purpose: scenario-matrix "Katalon Source", katalon-script-defects.md, the step
// meta (katalonPath) and the spec headers name the Katalon test case, not our file. reports/, evidence/ and .data/
// are run records and keep the paths they ran with.
// Idempotent: a second run finds nothing to do. Check only: node scripts/shorten-paths.mjs --check
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { shortPath } from './katalon/short-names.mjs';

const root = path.resolve(import.meta.dirname, '..');
const check = process.argv.includes('--check');
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' });
const LIMIT = 125;

const files = git('ls-files', '-z').split('\0').filter(Boolean);
const long = files.filter((f) => f.length > LIMIT && !/^(reports|evidence|\.data)\//.test(f));
if (check) {
  for (const f of long) console.log(`${f.length}\t${f}`);
  console.log(long.length ? `${long.length} paths over ${LIMIT} characters: add a rule to scripts/katalon/short-names.mjs` : `OK: no path over ${LIMIT} characters`);
  process.exit(long.length ? 1 : 0);
}

const moves = [];
for (const f of files) {
  const m = f.match(/^(tests\/katalon\/|original-scripts\/[^/]+\/katalon\/)(.+)$/);
  if (!m) continue;
  const to = m[1] + shortPath(m[2]);
  if (to !== f) moves.push([f, to]);
}
for (const [from, to] of moves) {
  fs.mkdirSync(path.join(root, path.dirname(to)), { recursive: true });
  git('mv', from, to);
}
// remove the emptied folders
const prune = (d) => {
  if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) prune(path.join(d, e.name));
  if (!fs.readdirSync(d).length) fs.rmdirSync(d);
};
prune(path.join(root, 'tests', 'katalon'));
prune(path.join(root, 'original-scripts'));

// manifest
const mf = path.join(root, 'original-scripts', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(mf, 'utf8'));
let mfChanged = 0;
for (const s of manifest.scripts) if (s.id !== '-' && shortPath(s.source) !== s.source) { s.source = shortPath(s.source); mfChanged++; }
if (mfChanged) fs.writeFileSync(mf, JSON.stringify(manifest, null, 2) + '\n');

console.log(`moved ${moves.length} files, manifest ${mfChanged} entries`);
