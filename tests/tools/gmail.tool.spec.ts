// PTJ staff mailbox (Gmail). QA_TOOL=gmail-probe: sign in (visible Chrome) and print the newest SIT e-mail for QA_LOGIN.
// Never prints passwords from the mail body (masked).
import { test } from '@playwright/test';
import { getEnv } from '../../config/environments';
import { loadPasswordFor } from '../../support/credentials';
import { openFirst, openGmail, searchMail } from '../../support/mof/gmail';

const MAILBOX = 'listptjqa@gmail.com';

test('gmail-probe @tool', async () => {
  test.skip(process.env.QA_TOOL !== 'gmail-probe');
  test.setTimeout(25 * 60_000);
  const log = (m: string) => console.log(m);
  const pw = await loadPasswordFor(getEnv().name, MAILBOX);
  if (!pw) throw new Error('no mailbox row in credentials.xlsx');
  const { ctx, page } = await openGmail(MAILBOX, pw, log);
  try {
    const login = process.env.QA_LOGIN ?? '250101010001';
    const rows = await searchMail(page, `"${login}"`);
    log(`results for ${login}: ${rows.length}\n  ${rows.slice(0, 5).join('\n  ')}`);
    if (rows.length) {
      const body = await openFirst(page);
      // mask anything after "password"/"kata laluan"
      log(`body:\n${body.replace(/((password|kata laluan)[^:\n]*:\s*)\S+/gi, '$1***').slice(0, 2000)}`);
    }
  } finally {
    await ctx.close();
  }
});
