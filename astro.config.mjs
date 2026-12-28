// @ts-check
import { defineConfig } from 'astro/config';

// The address comes from the environment, so the same code works on the
// GitHub Pages address (with a base path) and on upfya.org (without one).
const site = process.env.SITE_URL || 'https://upfya.org';
const base = process.env.BASE_PATH || '/';

// Keystatic's editor needs server routes, so it runs only under `npm run dev`.
// It never reaches the production build, which stays fully static.
const editing = process.argv.includes('dev');
const integrations = editing
  ? [(await import('@astrojs/react')).default(), (await import('@keystatic/astro')).default()]
  : [];

export default defineConfig({
  site,
  base,
  output: 'static',
  // Keystatic's own requests have no trailing slash.
  trailingSlash: editing ? 'ignore' : 'always',
  integrations,
});
