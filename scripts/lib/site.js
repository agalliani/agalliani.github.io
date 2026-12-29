// The site's addresses for the plain-Node scripts. Same source as the app:
// src/site/pages.json (the app reads it through src/i18n/routing.ts).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const site = JSON.parse(fs.readFileSync(path.join(root, 'src/site/pages.json'), 'utf8'));
const blogDir = path.join(root, 'src/content/blog');

export const ROOT = root;
export const DIST = path.join(root, 'dist');
export const SITE_URL = (process.env.SITE_URL || site.siteUrl).replace(/\/+$/, '');
export const DEFAULT_LANG = site.defaultLang;
export const LANGS = Object.keys(site.pages.home);
/** [{ it: '/', en: '/en' }, …] */
export const PAGES = Object.values(site.pages);
export const LOGBOOK = site.pages.logbook;
export const MOVED = site.moved;

/** Every synced post, newest first. */
export function readPosts() {
  if (!fs.existsSync(blogDir)) return [];
  return fs
    .readdirSync(blogDir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(blogDir, f), 'utf8')))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

/** A post's path per published language: { it: '/hab/…', en: '/en/hab/…' }. */
export function entryPaths(post) {
  const paths = { it: `${LOGBOOK.it}/${post.slug}` };
  if (post.en) paths.en = `${LOGBOOK.en}/${post.en.slug || post.slug}`;
  return paths;
}

export function requireDist() {
  if (fs.existsSync(DIST)) return;
  console.error('❌ dist/ not found — run `npm run build` first.');
  process.exit(1);
}
