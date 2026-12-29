#!/usr/bin/env node
/**
 * generate-sitemap.js
 *
 * Generates sitemap.xml and robots.txt into dist/ after the Vite build.
 *
 * Approach mirrored from frontend-oxymeter/scripts/generate-sitemap.js (same author,
 * same conventions) — see that file for the reference implementation:
 *  - Only <loc> and <lastmod> in the sitemap — Google ignores <priority>/<changefreq>
 *    since 2024, so they're just dead weight.
 *  - <lastmod> in ISO 8601 date format (YYYY-MM-DD).
 *  - Site URL overridable via SITE_URL env var (falls back to the production domain),
 *    so preview/staging builds don't leak the wrong canonical host into the sitemap.
 *  - robots.txt allows real-time AI browsing/citation bots (Google-Extended,
 *    ChatGPT-User, PerplexityBot) but blocks AI training crawlers.
 *
 * Run:  node scripts/generate-sitemap.js
 * Hook: runs automatically in the "postbuild" step via package.json (after `vite build`,
 * so it writes straight into dist/, alongside the rest of the static output).
 */

import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_LANG, DIST, PAGES, SITE_URL, entryPaths, readPosts, requireDist } from './lib/site.js';

const TODAY = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

// Static, directly-indexable assets that live outside the router (not "pages").
const ASSETS = ['/scientific_academic_cv_eng.pdf'];

/**
 * Wraps a URL entry with <loc> and <lastmod> — Google ignores
 * priority/changefreq. `extra` carries the optional per-URL blocks: hreflang
 * alternates for a translated page, <image:image> for a post that has pictures.
 */
const urlEntry = (loc, lastmod = TODAY, extra = '') =>
  `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n${extra}  </url>`;

/** XML-escapes a URL for use inside a tag body. */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * The images a post embeds, as sitemap <image:image> entries.
 *
 * Google discovers images by crawling the page that holds them, but a post
 * image only becomes eligible for Google Images once Google has actually
 * rendered that page. Listing them here removes the wait — and is the only
 * supported way to declare an image that a crawler might otherwise reach late.
 */
function imageEntries(html) {
  const srcs = [...html.matchAll(/<img[^>]+src="(\/[^"]+)"/g)].map((m) => m[1]);
  return [...new Set(srcs)]
    .map((src) => `    <image:image>\n      <image:loc>${esc(SITE_URL + src)}</image:loc>\n    </image:image>\n`)
    .join('');
}

/**
 * One <url> per language the page is published in, each carrying the full
 * reciprocal hreflang set: Google only honours the annotations when every
 * version points at every other one, itself included. An untranslated post has
 * a single language, so it gets a single entry and no alternates.
 */
function localizedEntries(paths, lastmod = TODAY, images = {}) {
  const langs = Object.keys(paths);
  const link = (hreflang, p) =>
    `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${p}"/>\n`;
  const alternates =
    langs.length > 1
      ? langs.map((l) => link(l, paths[l])).join('') + link('x-default', paths[DEFAULT_LANG])
      : '';
  return langs.map((l) => urlEntry(`${SITE_URL}${paths[l]}`, lastmod, alternates + (images[l] ?? '')));
}

/**
 * <lastmod> is the last time the post changed: its revision date, or its
 * publication date. Never TODAY: a date that moves on every build is noise a
 * crawler learns to ignore.
 */
const postEntries = (post) =>
  localizedEntries(entryPaths(post), post.updated || post.date || TODAY, {
    it: imageEntries(post.html),
    en: post.en ? imageEntries(post.en.html) : '',
  });

function generateSitemap() {
  const urls = [
    ...PAGES.flatMap((paths) => localizedEntries(paths)),
    ...readPosts().flatMap(postEntries),
    ...ASSETS.map((p) => urlEntry(`${SITE_URL}${p}`)),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
  ].join('\n');

  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml, 'utf8');
  console.log(`✅ sitemap.xml generated (${urls.length} URLs) → ${SITE_URL}`);
}

function generateRobots() {
  const content = `# ---- REGOLE GLOBALI PER TUTTI I MOTORI DI RICERCA ----
User-agent: *
Allow: /

# ---- AI BOTS: POLICY SFUMATA ----
# Apriamo i bot di browsing in tempo reale (citano il sito nelle risposte live)
# e i bot usati per AI Overviews di Google Search.
# Google-Extended, ChatGPT-User, PerplexityBot: nessuna regola qui sotto =
# ereditano Allow: / dal blocco globale.

# Blocchiamo solo i bot di TRAINING (raccolgono dati per addestrare LLM senza compenso)
User-agent: GPTBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: anthropic-ai
Disallow: /

User-agent: cohere-ai
Disallow: /

User-agent: Meta-ExternalAgent
Disallow: /

# ---- LINK ALLA SITEMAP ----
Sitemap: ${SITE_URL}/sitemap.xml
`;

  fs.writeFileSync(path.join(DIST, 'robots.txt'), content, 'utf8');
  console.log('✅ robots.txt generated');
}

requireDist();
generateSitemap();
generateRobots();
