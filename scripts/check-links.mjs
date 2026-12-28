// Checks every internal link, asset and #anchor in the built site.
// Usage: node scripts/check-links.mjs [folder] [base path], for example: dist /upfya-website
import { readFileSync } from 'node:fs';
import { fileFor, pages } from './site-files.mjs';

const [dir = 'dist', base = ''] = process.argv.slice(2);
const decode = (s) => s.replaceAll('&#38;', '&').replaceAll('&amp;', '&');
const problems = new Set();
let checked = 0;
for (const page of pages(dir)) {
  const html = readFileSync(fileFor(dir, page), 'utf8');
  for (const [, raw] of html.matchAll(/\s(?:href|src|action)="([^"]*)"/g)) {
    const link = new URL(decode(raw), `http://site${base}${page}`);
    if (link.host !== 'site') continue;
    checked++;
    if (base && !link.pathname.startsWith(`${base}/`)) { problems.add(`${page}: ${raw} ignores the base path`); continue; }
    const file = fileFor(dir, link.pathname.slice(base.length));
    if (!file) problems.add(`${page}: ${raw} goes nowhere`);
    else if (link.hash && !readFileSync(file, 'utf8').includes(`id="${link.hash.slice(1)}"`)) problems.add(`${page}: ${raw} has no matching id`);
  }
}
for (const p of problems) console.error(p);
console.log(`${pages(dir).length} pages, ${checked} internal links, ${problems.size} broken.`);
process.exit(problems.size ? 1 : 0);
