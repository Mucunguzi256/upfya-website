// Reads the Agenda register. Shared by the build (src/lib/register.ts) and
// scripts/fetch-register.mjs, so both apply the same rules.
import { readFileSync } from 'node:fs';
import { parse } from 'csv-parse/sync';

export const STAGES = ['not-started', 'notice', 'tabled', 'committee', 'reported', 'passed', 'budget', 'execution', 'delivered'];
export const VEHICLES = ['Bill', 'Motion', 'Parliamentary question', 'Committee inquiry', 'Budget line', 'Report'];
const ALLOWED = {
  stage: STAGES,
  vehicle: ['', ...VEHICLES],
  tier: ['', '1', '2', '3'],
  role: ['', 'acts', 'pursues', 'makes-case'],
  status: ['', 'on-track', 'delayed', 'blocked'],
  chapter: ['1', '2', '3', '4', '5', '6', '7'],
};
const REQUIRED = ['id', 'reference', 'title', 'summary', 'chapter', 'theme', 'stage', 'public'];

const read = (text) => parse(text, { columns: true, bom: true, trim: true, skip_empty_lines: true });

/** Column names marked "yes" in src/data/register-columns.csv. Anything not listed there is never read. */
export function publicColumns(file) {
  return read(readFileSync(file, 'utf8')).filter((c) => c.public === 'yes').map((c) => c.column);
}

/** Rows marked public, holding only the public columns. Throws on anything the site could not show correctly. */
export function parseRegister(text, columns) {
  const rows = read(text);
  if (!rows.length) throw new Error('The register is empty.');
  const missing = columns.filter((c) => !(c in rows[0]));
  if (missing.length) throw new Error(`The register has no column named: ${missing.join(', ')}.`);

  const seen = new Set();
  const kept = rows
    .filter((row) => row.public.toLowerCase() === 'yes')
    .map((row) => Object.fromEntries(columns.map((c) => [c, row[c]])));

  for (const row of kept) {
    const where = `Register row "${row.id || row.title}"`;
    if (!/^\d-\d+-\d+$/.test(row.id)) throw new Error(`${where}: the id must look like 1-5-1.`);
    if (seen.has(row.id)) throw new Error(`${where}: the id is used twice.`);
    seen.add(row.id);
    for (const c of REQUIRED) if (!row[c]) throw new Error(`${where}: "${c}" is empty.`);
    for (const [c, allowed] of Object.entries(ALLOWED)) {
      if (!allowed.includes(row[c])) throw new Error(`${where}: "${row[c]}" is not a valid ${c}. Use one of: ${allowed.filter(Boolean).join(', ')}.`);
    }
    if (row.last_movement && Number.isNaN(Date.parse(row.last_movement))) throw new Error(`${where}: last_movement must be a date such as 2027-03-14.`);
  }
  if (!kept.length) throw new Error('No row in the register is marked public.');
  return kept;
}

export function toCsv(rows, columns) {
  const cell = (v) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
  return [columns, ...rows.map((r) => columns.map((c) => r[c]))].map((line) => line.map(cell).join(',')).join('\n') + '\n';
}
