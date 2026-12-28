/** Turns a site path such as "/about" into a link that respects the base path and the trailing slash. */
export function url(path: string): string {
  if (!path.startsWith('/')) return path;
  const [, pathname, rest] = path.match(/^([^?#]*)(.*)$/)!;
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (isFile || pathname.endsWith('/') ? pathname : `${pathname}/`) + rest;
}
