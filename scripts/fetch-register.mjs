// Downloads the published register before a build, when REGISTER_CSV_URL is set.
// Without it, the build uses src/data/register.csv.
// If the download fails or the data is wrong, the build stops and the live site stays as it was.
import { rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseRegister, publicColumns, toCsv } from './register-lib.mjs';

const data = (name) => fileURLToPath(new URL(`../src/data/${name}`, import.meta.url));
const live = data('register.live.csv');
const meta = data('register.live.meta.json');
rmSync(live, { force: true });
rmSync(meta, { force: true });

const url = process.env.REGISTER_CSV_URL?.trim();
if (!url) {
  console.log('REGISTER_CSV_URL is not set: using src/data/register.csv.');
} else {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`The register could not be downloaded (HTTP ${response.status}).`);
  const columns = publicColumns(data('register-columns.csv'));
  const rows = parseRegister(await response.text(), columns);
  writeFileSync(live, toCsv(rows, columns));
  writeFileSync(meta, JSON.stringify({ fetchedAt: new Date().toISOString() }));
  console.log(`Downloaded the register: ${rows.length} public rows.`);
}
