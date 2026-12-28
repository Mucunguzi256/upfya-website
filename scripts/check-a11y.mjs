// Runs axe on every built page, light and dark, at desktop and phone widths.
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { pages, serve } from './site-files.mjs';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const { server, origin } = await serve('dist', process.argv[2]);
const browser = await chromium.launch();
const jobs = pages('dist').flatMap((path) => [
  { path, colorScheme: 'light', width: 1280 },
  { path, colorScheme: 'dark', width: 390 },
]);
const total = jobs.length;
const found = new Map();
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let job; (job = jobs.shift()); ) {
    const context = await browser.newContext({ colorScheme: job.colorScheme, viewport: { width: job.width, height: 800 } });
    const page = await context.newPage();
    await page.goto(origin + job.path);
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    for (const v of violations) for (const n of v.nodes) {
      const key = `${v.id}: ${n.target.join(' ')}`;
      found.set(key, [...(found.get(key) ?? []), `${job.path} (${job.colorScheme}, ${job.width})`]);
    }
    await context.close();
  }
}));
await browser.close();
server.close();
for (const [key, where] of found) console.error(`${key}\n  ${where.length} time(s), first on ${where[0]}`);
console.log(`${total} page views checked, ${found.size} kinds of violation.`);
process.exit(found.size ? 1 : 0);
