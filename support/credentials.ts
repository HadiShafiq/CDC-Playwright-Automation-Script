import fs from 'node:fs';
import path from 'node:path';
import ExcelJS from 'exceljs';
import type { EnvName } from '../config/environments';

/** Git-ignored workbook: sheet "Credentials", columns Environment | Role | Username | Password. */
export const CREDENTIALS_XLSX = path.resolve(__dirname, '..', '.auth', 'credentials.xlsx');

export interface Credentials {
  username: string;
  password: string;
  source: string;
}

const text = (v: ExcelJS.CellValue) => (v == null ? '' : String(typeof v === 'object' && 'text' in v ? v.text : v).trim());

/**
 * Login for `env`. E2E_USERNAME / E2E_PASSWORD from the shell or .env win; otherwise the row of
 * .auth/credentials.xlsx whose Environment matches. Returns undefined when neither has one.
 */
/**
 * The password shared by all officer accounts of `env`: the .auth/credentials.xlsx row whose Username is "*"
 * (Role "Officer (any)"). Lets a test log in as whichever officer SIT assigned a task to.
 */
export async function loadSharedOfficerPassword(env: EnvName): Promise<string | undefined> {
  if (!fs.existsSync(CREDENTIALS_XLSX)) return undefined;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(CREDENTIALS_XLSX);
  const ws = wb.getWorksheet('Credentials');
  if (!ws) return undefined;
  const header = (ws.getRow(1).values as ExcelJS.CellValue[]).map(text);
  const [envCol, userCol, passCol] = ['Environment', 'Username', 'Password'].map((n) => header.indexOf(n));
  if (envCol < 1 || userCol < 1 || passCol < 1) return undefined;
  for (let r = 2; r <= ws.rowCount; r++) {
    const row = ws.getRow(r);
    if (text(row.getCell(envCol).value).toUpperCase() === env && text(row.getCell(userCol).value) === '*')
      return text(row.getCell(passCol).value) || undefined;
  }
  return undefined;
}

export async function loadCredentials(env: EnvName): Promise<Credentials | undefined> {
  const { E2E_USERNAME, E2E_PASSWORD } = process.env;
  if (E2E_USERNAME && E2E_PASSWORD) return { username: E2E_USERNAME, password: E2E_PASSWORD, source: 'environment' };
  if (!fs.existsSync(CREDENTIALS_XLSX)) return undefined;

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(CREDENTIALS_XLSX);
  const ws = wb.getWorksheet('Credentials');
  if (!ws) throw new Error(`${CREDENTIALS_XLSX} has no "Credentials" sheet`);
  const header = (ws.getRow(1).values as ExcelJS.CellValue[]).map(text);
  const col = (name: string) => {
    const i = header.indexOf(name);
    if (i < 1) throw new Error(`${CREDENTIALS_XLSX}: column "${name}" not found in row 1`);
    return i;
  };
  const [envCol, userCol, passCol] = [col('Environment'), col('Username'), col('Password')];
  for (let r = 2; r <= ws.rowCount; r++) {
    const row = ws.getRow(r);
    if (text(row.getCell(envCol).value).toUpperCase() !== env) continue;
    const username = text(row.getCell(userCol).value);
    const password = text(row.getCell(passCol).value);
    if (username && password) return { username, password, source: 'credentials.xlsx' };
  }
  return undefined;
}

/**
 * Password of one login: its own row in .auth/credentials.xlsx (e.g. the QT suppliers firstallied1234 / mahmood84),
 * else the shared officer password ("*" row). Never logged.
 */
export async function loadPasswordFor(env: EnvName, username: string): Promise<string | undefined> {
  if (fs.existsSync(CREDENTIALS_XLSX)) {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.readFile(CREDENTIALS_XLSX);
    const ws = wb.getWorksheet('Credentials');
    if (ws) {
      const header = (ws.getRow(1).values as ExcelJS.CellValue[]).map(text);
      const [envCol, userCol, passCol] = ['Environment', 'Username', 'Password'].map((n) => header.indexOf(n));
      for (let r = 2; r <= ws.rowCount; r++) {
        const row = ws.getRow(r);
        if (text(row.getCell(envCol).value).toUpperCase() === env && text(row.getCell(userCol).value).toLowerCase() === username.toLowerCase())
          return text(row.getCell(passCol).value) || undefined;
      }
    }
  }
  // a supplier login of the Katalon accounts (e.g. NURULAINMOF = AINHALIM ENTERPRISE, user 2026-12-28): its password is
  // already in .auth/katalon-variables.json, so it is read from there instead of being copied
  const kv = path.resolve(__dirname, '..', '.auth', 'katalon-variables.json');
  if (env === 'SIT' && fs.existsSync(kv)) {
    const hit = Object.values(JSON.parse(fs.readFileSync(kv, 'utf8')) as Record<string, { Username?: string; Password?: string }>).find(
      (a) => String(a.Username ?? '').toLowerCase() === username.toLowerCase() && a.Password,
    );
    if (hit?.Password) return String(hit.Password);
  }
  return loadSharedOfficerPassword(env);
}
