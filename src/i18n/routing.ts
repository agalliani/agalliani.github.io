// URL layout for the two languages.
//
// Every address of the site lives in src/site/pages.json: the router, the
// prerendered route list (vite.config.ts), canonicals/hreflang, the sitemap,
// the feeds and the redirect check all read that one file. It is JSON, not TS,
// so the plain-Node scripts can read it too.
//
// The URL (not localStorage) is the single source of truth for the current
// language: a search engine only ever sees the server response for a URL.

import site from '../site/pages.json'
import type { Lang } from './messages'

export const LANGS: Lang[] = ['it', 'en']

/** The language served at the un-prefixed paths, and the hreflang x-default. */
export const DEFAULT_LANG = site.defaultLang as Lang
export const SITE_URL = site.siteUrl

export type PageId = keyof typeof site.pages
export type LangPaths = Partial<Record<Lang, string>>

export const PAGE_IDS = Object.keys(site.pages) as PageId[]
/** Old addresses. Served as 301s by vercel.json, and by the router as a fallback. */
export const MOVED: { from: string; to: string }[] = site.moved

/** The path of a page in both languages. */
export const pagePaths = (id: PageId): Record<Lang, string> => site.pages[id]
export const pagePath = (id: PageId, lang: Lang): string => pagePaths(id)[lang]

/** The path of a logbook entry: /hab/<slug>, /en/hab/<slug>. */
export const entryPath = (slug: string, lang: Lang): string => `${pagePath('logbook', lang)}/${slug}`

// Matches the prefix only as a whole path segment, so a future /english-… page
// wouldn't be mistaken for the English tree.
const EN_PREFIX = /^\/en(?=\/|$)/

/** The language a path belongs to, read from its prefix. */
export const langFromPath = (path: string): Lang => (EN_PREFIX.test(path) ? 'en' : 'it')

/** Absolute URL for a site path: canonicals and og:url must not be relative. */
export const absoluteUrl = (path: string): string => `${SITE_URL}${path}`
