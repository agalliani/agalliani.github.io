import { computed, type ComputedRef, type Ref } from 'vue'
import type { BlogPost } from '../types/blog'
import type { Lang } from '../i18n/messages'
import { entryPath, type LangPaths } from '../i18n/routing'
import { useI18n } from './useI18n'

// Eager glob: every post JSON is bundled and resolved at import time, so there's
// no async data fetching — vite-ssg can prerender list, post and home sections
// without onSSRAppRendered. Shared here so the three call sites (LogbookView,
// LogEntryView, the home page) stay in sync.
const modules = import.meta.glob<{ default: BlogPost }>('../content/blog/*.json', { eager: true })

const allPosts: BlogPost[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''))

/** The Italian (default-language) slug — every post has exactly one. */
const bySlug: Record<string, BlogPost> = Object.fromEntries(allPosts.map((p) => [p.slug, p]))

/**
 * The English slug — only populated for translated posts, keyed by
 * `en.slug` when set, falling back to the Italian slug otherwise (old
 * behaviour, kept for translations that predate localized slugs).
 */
const byEnSlug: Record<string, BlogPost> = Object.fromEntries(
  allPosts.filter((p) => p.en).map((p) => [p.en!.slug ?? p.slug, p]),
)

/** A post merged with its current-language fields, plus the real URL for each published language. */
export interface LocalizedBlogPost extends BlogPost {
  /** The Italian slug, in both languages: the key of content/logbook-notes.ts. */
  id: string
  /** The entry's path for every language this post is published in — for canonical/hreflang, never guessed from a single slug. */
  langPaths: LangPaths
  /** Where to link to from the page being rendered. */
  path: string
  /**
   * The image to represent the post in a card/teaser: the explicit `cover`
   * from frontmatter when there is one, otherwise the first image in the post
   * body. Derived here rather than at sync time so posts already committed
   * without a `cover` get one without a resync. `null` when the post has no
   * image at all — call sites still need their placeholder.
   */
  image: string | null
}

/** First `<img src>` in the pre-rendered (sync-time, html:false) post HTML. */
function firstImage(html: string): string | null {
  return /<img[^>]+src="([^"]+)"/.exec(html)?.[1] ?? null
}

/**
 * Merges the English rendering over the Italian one. Posts without an `en`
 * block fall back to Italian, so a partially translated blog stays coherent
 * instead of showing gaps.
 *
 * Every reader below goes through this and reads `lang.value`, which is what
 * makes the returned computeds re-evaluate when the language changes — the
 * views themselves stay language-agnostic.
 */
function localize(post: BlogPost, to: Lang): LocalizedBlogPost {
  // Full, already-prefixed paths (langPaths.en must carry the /en prefix
  // itself — the whole point is that it's not derivable from langPaths.it by
  // prefixing, since the slug can differ too).
  const langPaths: LangPaths = { it: entryPath(post.slug, 'it') }
  if (post.en) langPaths.en = entryPath(post.en.slug ?? post.slug, 'en')
  const id = post.slug
  const path = langPaths[to] ?? langPaths.it!

  if (to !== 'en' || !post.en)
    return { ...post, id, path, langPaths, image: post.cover ?? firstImage(post.html) }

  const { title, excerpt, html, tags, slug } = post.en
  return {
    ...post,
    id,
    path,
    title,
    excerpt,
    html,
    tags: tags ?? post.tags,
    slug: slug ?? post.slug,
    langPaths,
    // Same picture in both languages: cover isn't translatable, and the two
    // renderings embed the same images.
    image: post.cover ?? firstImage(html) ?? firstImage(post.html),
  }
}

// These are composables, not plain getters: the language comes from the app's
// injected ref (see useI18n), so they have to be called from setup like any
// other composable.

/** All posts, newest first. */
export function usePosts(): ComputedRef<LocalizedBlogPost[]> {
  const { lang } = useI18n()
  return computed(() => allPosts.map((p) => localize(p, lang.value)))
}

/** The N most recent posts (used by the home blog section). */
export function useLatestPosts(count: number): ComputedRef<LocalizedBlogPost[]> {
  const { lang } = useI18n()
  return computed(() => allPosts.slice(0, count).map((p) => localize(p, lang.value)))
}

/**
 * A single post by slug — undefined when the slug matches nothing.
 *
 * The lookup is language-aware: under /en the slug in the URL is the
 * *English* slug (falls back to the Italian index too, so an old bookmark or
 * a direct hit on the pre-localization URL still resolves client-side
 * instead of 404ing — the 301 in vercel.json handles the prerendered/crawled
 * case).
 */
export function usePost(slug: Ref<string>): ComputedRef<LocalizedBlogPost | undefined> {
  const { lang } = useI18n()
  return computed(() => {
    const post = (lang.value === 'en' ? byEnSlug[slug.value] : undefined) ?? bySlug[slug.value]
    return post && localize(post, lang.value)
  })
}

export function formatPostDate(date: string | null, lang: Lang = 'it'): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString(lang === 'it' ? 'it-IT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
