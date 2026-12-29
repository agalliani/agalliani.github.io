#!/usr/bin/env node
/**
 * generate-feed.js
 *
 * Writes dist/rss.xml (Italian) and dist/en/rss.xml (English) from the synced
 * post JSON, in the postbuild step alongside the sitemap.
 *
 * One feed per language, not one mixed feed: a subscriber picked a language
 * when they picked the URL, and a feed that alternates between two of them is
 * a feed people unsubscribe from. The English feed lists only posts that
 * actually have an `en` block — the same rule the hreflang annotations follow,
 * so the two never disagree about what exists in English.
 *
 * The feed is not a ranking signal, but it is a discovery surface: feed
 * readers, newsletter tools and aggregators find posts through it long before
 * a crawler gets round to re-reading /blog. Each <item> carries the full post
 * HTML in content:encoded, so a reader shows the article rather than a teaser.
 *
 * Site URL overridable via SITE_URL, exactly like the sitemap.
 */

import fs from 'node:fs';
import path from 'node:path';
import { DIST, LOGBOOK, SITE_URL, entryPaths, readPosts, requireDist } from './lib/site.js';

const AUTHOR = 'Andrea Galliani';

const FEEDS = {
  it: {
    path: '/rss.xml',
    title: 'Diario di bordo di Andrea Galliani',
    description:
      'Il diario del pallone stratosferico: a ogni tappa la scelta fatta, i numeri veri e cosa resta da capire.',
  },
  en: {
    path: '/en/rss.xml',
    title: 'Andrea Galliani’s logbook',
    description:
      'The logbook of a stratospheric balloon: at every milestone the choice made, the real numbers and what is still open.',
  },
};

/** XML text escaping, for the few fields that aren't wrapped in CDATA. */
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** CDATA can't contain the closing sequence; split it across two sections. */
const cdata = (s) => `<![CDATA[${String(s).replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

/** RFC 822, which is what RSS 2.0 requires — not the ISO dates everything else uses. */
const rfc822 = (date) => new Date(`${date}T09:00:00Z`).toUTCString();

/** The post as it reads in `lang`, or null when it isn't published there. */
function localize(post, lang) {
  const urlPath = entryPaths(post)[lang];
  if (!urlPath) return null;
  const text = lang === 'en' ? post.en : post;
  return {
    ...post,
    ...text,
    tags: text.tags || post.tags,
    url: `${SITE_URL}${urlPath}`,
    guid: `${SITE_URL}${lang === 'en' ? '/en' : ''}/blog/${text.slug || post.slug}`,
  };
}

function item(post) {
  const date = post.updated || post.date;
  return [
    '    <item>',
    `      <title>${cdata(post.title)}</title>`,
    `      <link>${esc(post.url)}</link>`,
    // The identity of the item: readers dedupe on it, so it must never change
    // once published. It keeps the /blog address the first posts were born
    // with, or every subscriber would see them again as new.
    `      <guid isPermaLink="false">${esc(post.guid)}</guid>`,
    ...(date ? [`      <pubDate>${rfc822(date)}</pubDate>`] : []),
    `      <description>${cdata(post.excerpt)}</description>`,
    `      <content:encoded>${cdata(post.html)}</content:encoded>`,
    ...(post.tags || []).map((tag) => `      <category>${cdata(tag)}</category>`),
    `      <dc:creator>${cdata(AUTHOR)}</dc:creator>`,
    '    </item>',
  ].join('\n');
}

function generateFeed(lang) {
  const feed = FEEDS[lang];
  const items = readPosts()
    .map((p) => localize(p, lang))
    .filter(Boolean);

  const lastBuild = items[0]?.updated || items[0]?.date;

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${cdata(feed.title)}</title>`,
    `    <link>${esc(SITE_URL)}${esc(LOGBOOK[lang])}</link>`,
    `    <description>${cdata(feed.description)}</description>`,
    `    <language>${lang === 'it' ? 'it-IT' : 'en-GB'}</language>`,
    // atom:link rel="self" is how a feed states its own address — without it
    // an aggregator that found the feed by a redirect can't tell them apart.
    `    <atom:link href="${esc(SITE_URL)}${esc(feed.path)}" rel="self" type="application/rss+xml"/>`,
    ...(lastBuild ? [`    <lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>`] : []),
    items.map(item).join('\n'),
    '  </channel>',
    '</rss>',
  ].join('\n');

  const out = path.join(DIST, feed.path);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, xml, 'utf8');
  console.log(`✅ ${feed.path} generated (${items.length} items)`);
}

requireDist();
for (const lang of Object.keys(FEEDS)) generateFeed(lang);
