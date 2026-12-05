// Read-only: which logins of the PTJ user list (QA_USERS json) already exist on SIT, and with which PTJ/roles.
import fs from 'node:fs';
import { test } from '@playwright/test';
import { sitQuery } from '../../support/core/sit-db';

test('ptj-users-check @tool', async () => {
  test.skip(!process.env.QA_USERS, 'set QA_USERS (json from the PTJ Excel) and QA_OUT');
  test.setTimeout(600_000);
  const users: { ptj: string; login: string; roleEn: string }[] = JSON.parse(fs.readFileSync(process.env.QA_USERS!, 'utf8'));
  const out: string[] = [];
  const q = process.env.QA_SQL;
  if (q) { for (const r of sitQuery(q)) out.push(r.join(' | ')); fs.writeFileSync(process.env.QA_OUT!, out.join('\n')); return; }
  const logins = users.map((u) => `'${u.login}'`);
  for (let i = 0; i < logins.length; i += 100) {
    const rows = sitQuery(`select u.login_id, u.user_id, u.record_status, u.user_name from ngep_sit.pm_user u where u.login_id in (${logins.slice(i, i + 100).join(',')})`);
    for (const r of rows) out.push(r.join(' | '));
  }
  fs.writeFileSync(process.env.QA_OUT!, out.join('\n'));
});
