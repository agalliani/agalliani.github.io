import type { Lang } from '../i18n/messages'
import { LANGS, DEFAULT_LANG, SITE_URL, absoluteUrl, type LangPaths } from '../i18n/routing'

// SEO plumbing shared by every view, so the two language trees are described to
// crawlers consistently. Each page must answer three questions:
//   - which URL is the canonical one for *this* version (never the other tree's);
//   - which other URLs are the same page in another language (hreflang);
//   - which one to serve when the user's language matches nothing (x-default).
// Google only treats the pages as alternates if the annotations are reciprocal,
// which is why both trees emit the identical `alternate` set.

const OG_LOCALE: Record<Lang, string> = { it: 'it_IT', en: 'en_GB' }

/**
 * `link` entries for useHead: canonical for the current language plus the
 * reciprocal hreflang set.
 *
 * @param paths the page's real path in each language it is published in, from
 *   `pagePaths(id)` or a post's `langPaths`. Never derived by adding a prefix:
 *   /lavori is /en/work, and a post has its own slug per language.
 *   A page missing the English path (an untranslated post, which still resolves
 *   under /en but renders Italian) canonicalises to the Italian URL and claims
 *   no alternates, so it doesn't read as duplicate content.
 */
export function seoLinks(paths: LangPaths, lang: Lang) {
  const original = paths[DEFAULT_LANG] ?? '/'
  const langs = LANGS.filter((l) => paths[l])
  const canonical = { rel: 'canonical', href: absoluteUrl(paths[lang] ?? original) }
  if (langs.length < 2) return [canonical]
  return [
    canonical,
    ...langs.map((l) => ({ rel: 'alternate', hreflang: l, href: absoluteUrl(paths[l]!) })),
    { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(original) },
  ]
}

/** og:url + og:locale, which have to track the language like the canonical does. */
export function seoOpenGraph(paths: LangPaths, lang: Lang) {
  return [
    { property: 'og:url', content: absoluteUrl(paths[lang] ?? paths[DEFAULT_LANG] ?? '/') },
    { property: 'og:locale', content: OG_LOCALE[lang] },
  ]
}

/** The site-wide fallback image, used by any page that has none of its own. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/propic.webp`

interface SocialOptions {
  title: string
  description: string
  /** Site-absolute or full URL; defaults to the portrait. */
  image?: string | null
  /** What the image shows — read aloud by screen readers on social cards. */
  imageAlt?: string
  type?: 'website' | 'article'
}

/**
 * The Open Graph + Twitter block every page owes a crawler.
 *
 * Without this each view inherited og:title/og:description from index.html —
 * the English home-page copy — so an Italian project page announced itself to
 * every social preview and every crawler as the English portfolio. og:url and
 * og:locale still come from seoOpenGraph, which needs the route.
 *
 * twitter:title/description/image are deliberately absent: X falls back to the
 * og:* values, and two sources for one string is two things to keep in sync.
 */
export function seoSocial({ title, description, image, imageAlt, type = 'website' }: SocialOptions) {
  const src = image ?? DEFAULT_OG_IMAGE
  return [
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: 'Andrea Galliani' },
    { property: 'og:image', content: src.startsWith('http') ? src : `${SITE_URL}${src}` },
    { property: 'og:image:alt', content: imageAlt ?? title },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}

/**
 * The article-specific half for a blog post: dates in the ISO 8601 form the OG
 * spec asks for, the author, and one `article:tag` per tag. `article:author` is
 * a URL rather than a name — it points at the same Person the JSON-LD graph
 * defines, so the two descriptions of "who wrote this" agree.
 */
export function seoArticle(opts: {
  published: string | null
  modified?: string | null
  tags: string[]
  authorUrl?: string
}) {
  const { published, modified, tags, authorUrl = `${SITE_URL}/#person` } = opts
  return [
    ...(published ? [{ property: 'article:published_time', content: published }] : []),
    { property: 'article:modified_time', content: modified || published || '' },
    { property: 'article:author', content: authorUrl },
    { name: 'author', content: 'Andrea Galliani' },
    // A distinct `key` per tag: unhead dedupes meta by property, so without it
    // the whole list would collapse into whichever tag came last.
    ...tags.map((tag) => ({ property: 'article:tag', content: tag, key: `article:tag:${tag}` })),
  ].filter((m) => m.content !== '')
}
