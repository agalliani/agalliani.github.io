#!/usr/bin/env node
/**
 * check-site.js: checks the built site, without a browser.
 *
 *  - every page and logbook entry exists in dist/, in the right language, with
 *    a title, a description, one <h1> and its own canonical
 *  - every internal link and image in the HTML points at something that exists
 *  - vercel.json redirects every old address listed in src/site/pages.json
 *
 * Run:  npm run check   (after `npm run build`; CI runs it on every pull request)
 */
import fs from 'node:fs';
import path from 'node:path';
import { DIST, MOVED, PAGES, ROOT, entryPaths, readPosts, requireDist } from './lib/site.js';

requireDist();
const problems = [];
const siteUrl = 'https://andreagalliani.com';
const fileFor = (p) => path.join(DIST, p, 'index.html');
const exists = (p) => fs.existsSync(fileFor(p)) || (path.extname(p) && fs.existsSync(path.join(DIST, p)));

const published = [...PAGES, ...readPosts().map(entryPaths)].flatMap((paths) => Object.entries(paths));

for (const [lang, url] of published) {
  if (!fs.existsSync(fileFor(url))) {
    problems.push(`${url}: not in dist/`);
    continue;
  }
  const html = fs.readFileSync(fileFor(url), 'utf8');
  const need = (ok, what) => ok || problems.push(`${url}: ${what}`);
  need(html.includes(`<html lang="${lang}"`), `html lang is not "${lang}"`);
  need(/<title>[^<]+<\/title>/.test(html), 'no title');
  need(/<meta name="description" content="[^"]{50,}"/.test(html), 'no usable description');
  need((html.match(/<h1[\s>]/g) || []).length === 1, 'needs exactly one <h1>');
  need(html.includes(`<link rel="canonical" href="${siteUrl}${url}">`), 'canonical is not its own address');
  for (const [, target] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
    need(exists(decodeURI(target)), `broken link to ${target}`);
  }
}

const { redirects = [] } = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
for (const { from, to } of MOVED) {
  const rule = redirects.find((r) => r.source === from);
  if (rule?.destination !== to || !rule.permanent) {
    problems.push(`vercel.json: missing permanent redirect ${from} → ${to}`);
  }
}

if (problems.length) {
  console.error(`❌ ${problems.length} problem(s)\n` + [...new Set(problems)].map((p) => `   ${p}`).join('\n'));
  process.exit(1);
}
console.log(`✅ ${published.length} pages checked, ${MOVED.length} redirects in place`);
