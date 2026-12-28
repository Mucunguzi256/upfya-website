// Helpers for the checks: list the built pages and serve them the way GitHub Pages does.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative, resolve } from 'node:path';

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.csv': 'text/csv' };

export const pages = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile() && f.name.endsWith('.html'))
    .map((f) => '/' + relative(dir, join(f.parentPath, f.name)).replace(/index\.html$/, ''))
    .sort();

/** The file a path is served from, or undefined when there is none. */
export function fileFor(dir, path) {
  const root = resolve(dir);
  const file = join(root, decodeURIComponent(path), path.endsWith('/') ? 'index.html' : '');
  return file.startsWith(root) && existsSync(file) && statSync(file).isFile() ? file : undefined;
}

/** `base` is the path the site is built for, such as /upfya-website. */
export const serve = (dir, base = '') =>
  new Promise((done) => {
    const server = createServer((req, res) => {
      const { pathname } = new URL(req.url, 'http://x');
      const file = pathname.startsWith(`${base}/`) ? fileFor(dir, pathname.slice(base.length)) : undefined;
      res.writeHead(file ? 200 : 404, { 'Content-Type': TYPES[extname(file ?? '.html')] ?? 'application/octet-stream' });
      res.end(readFileSync(file ?? join(dir, '404.html')));
    }).listen(0, '127.0.0.1', () => done({ server, origin: `http://127.0.0.1:${server.address().port}${base}` }));
  });
