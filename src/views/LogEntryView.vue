<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import PageSection from '../components/layout/PageSection.vue'
import TextLink from '../components/layout/TextLink.vue'
import BreadcrumbTrail from '../components/BreadcrumbTrail.vue'
import { usePost, usePosts, formatPostDate } from '../composables/useBlogPosts'
import { useI18n } from '../composables/useI18n'
import { seoArticle, seoLinks, seoOpenGraph, seoSocial } from '../composables/useSeo'
import { blogPostSchema, jsonLdScript } from '../composables/useStructuredData'
import { track, trackOutbound } from '../composables/useAnalytics'
import { useScrollDepth } from '../composables/useScrollDepth'
// Post formulas are pre-rendered to KaTeX markup at sync time
// (scripts/sync-blog-content.js); only this stylesheet (and its fonts) ships,
// and only on the routes that can contain math.
import 'katex/dist/katex.min.css'

const { t, lang, to } = useI18n()
const route = useRoute()

const body = ref<HTMLElement | null>(null)
const slug = computed(() => String(route.params.slug))

// Resolved synchronously from the bundled JSON (see useBlogPosts), so vite-ssg
// prerenders every post statically.
const post = usePost(slug)

// One trail, used twice: rendered as the visible breadcrumb and serialized as
// BreadcrumbList. Google requires the two to describe the same hierarchy.
const trail = computed(() => {
  const p = post.value
  return [
    { name: t.value.navHome, path: to('home') },
    { name: t.value.navLogbook, path: to('logbook') },
    ...(p ? [{ name: p.title, path: p.path }] : []),
  ]
})

// Two more posts to read next. A post that links only back to the logbook is a leaf
// in the crawl graph: these give a crawler (and a reader who reached the end)
// somewhere else to go, from the page where the interest is highest.
const allPosts = usePosts()
const related = computed(() =>
  allPosts.value.filter((p) => p.slug !== post.value?.slug).slice(0, 2),
)

useScrollDepth(body, slug)

// Links inside the post come from v-html, so there's no template to hang a
// @click on — one delegated listener on the container covers them all,
// including any added by future posts.
const onBodyClick = (e: MouseEvent) => {
  const anchor = (e.target as HTMLElement | null)?.closest('a')
  if (!anchor) return
  if (anchor.hostname && anchor.hostname !== window.location.hostname) {
    trackOutbound(anchor.href, anchor.textContent?.trim() || anchor.href, 'post_body')
  }
}

onMounted(() => {
  body.value?.addEventListener('click', onBodyClick)
})

onBeforeUnmount(() => body.value?.removeEventListener('click', onBodyClick))

// Meta tags are baked into the static HTML by vite-ssg → social crawlers (which
// don't run JS) and search engines see them in the server response.
useHead(() => {
  const p = post.value
  if (!p) return { title: t.value.entryNotFound, meta: [{ name: 'robots', content: 'noindex' }] }
  // `image` (not `cover`): a post without an explicit cover still has the
  // first picture in its body, which is a far better card than the portrait.
  return {
    title: p.title,
    meta: [
      { name: 'description', content: p.excerpt },
      ...seoSocial({
        title: p.title,
        description: p.excerpt,
        image: p.image,
        imageAlt: p.title,
        type: 'article',
      }),
      ...seoArticle({ published: p.date, modified: p.updated, tags: p.tags }),
      ...seoOpenGraph(p.langPaths, lang.value),
    ],
    // A post is only claimed as an alternate once it actually has an English
    // rendering — see the `en` block in the post JSON.
    link: seoLinks(p.langPaths, lang.value),
    // Article + breadcrumb graph. The trail mirrors the visible breadcrumb in
    // the template — Google requires the two to describe the same hierarchy.
    script: [
      jsonLdScript(
        blogPostSchema(lang.value, p, trail.value),
      ),
    ],
  }
})
</script>

<template>
  <PageLayout :title="post?.title ?? t.entryNotFound" :lead="post?.excerpt ?? t.entryNotFoundLead">
    <PageSection tone="white">
      <div class="max-w-[720px]">
        <template v-if="post">
          <!-- The visible counterpart of the JSON-LD BreadcrumbList. -->
          <BreadcrumbTrail :items="trail" />
          <time v-if="post.date" :datetime="post.date" class="mt-6 block text-[17px] font-semibold text-ember">
            {{ formatPostDate(post.date, lang) }}
          </time>

          <!-- html is pre-rendered and rewritten at sync time (first-party content). -->
          <article ref="body" class="post-body mt-8" v-html="post.html"></article>

          <section v-if="related.length" class="mt-16 border-t-2 pt-6">
            <h2 class="text-[26px] font-bold">{{ t.entryMore }}</h2>
            <ul class="mt-4 flex list-none flex-col gap-3 p-0">
              <li v-for="other in related" :key="other.id">
                <RouterLink
                  :to="other.path"
                  class="link text-[21px] font-semibold leading-[1.3]"
                  @click="track('blog_post_click', { slug: other.slug, location: 'post_related' })"
                >
                  {{ other.title }}
                </RouterLink>
              </li>
            </ul>
          </section>
        </template>

        <TextLink :to="to('logbook')" class="mt-8">{{ t.entryBack }}</TextLink>
      </div>
    </PageSection>
  </PageLayout>
</template>

<style scoped>
/* Minimal typography for the injected post HTML (no @tailwindcss/typography dep).
   Colours are the theme tokens of assets/main.css. */
.post-body {
  font-size: 19px;
  line-height: 1.7;
  color: var(--color-space);
}
.post-body :deep(h2) {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.2;
  margin: 2.75rem 0 1rem;
}
.post-body :deep(h3) {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.25;
  margin: 2rem 0 0.75rem;
}
.post-body :deep(p) {
  margin: 1.25rem 0;
}
.post-body :deep(a) {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.post-body :deep(a:hover) {
  text-decoration-thickness: 3px;
}
.post-body :deep(strong) {
  font-weight: 600;
}
.post-body :deep(ul),
.post-body :deep(ol) {
  margin: 1.25rem 0;
  padding-left: 1.5rem;
}
.post-body :deep(ul) { list-style: disc; }
.post-body :deep(ol) { list-style: decimal; }
.post-body :deep(li) { margin: 0.5rem 0; }
.post-body :deep(img) {
  max-width: 100%;
  height: auto;
  margin: 2rem 0;
}
.post-body :deep(hr) {
  border: 0;
  border-top: 1px solid var(--color-rule);
  margin: 2.5rem 0;
}
.post-body :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.85em;
  background: var(--color-paper);
  padding: 0.15em 0.4em;
}
.post-body :deep(pre) {
  background: var(--color-space);
  color: var(--color-snow);
  padding: 1.25rem;
  overflow-x: auto;
  margin: 2rem 0;
  font-size: 15px;
  line-height: 1.6;
}
.post-body :deep(pre code) {
  background: none;
  padding: 0;
  font-size: inherit;
}
.post-body :deep(blockquote) {
  border-left: 3px solid var(--color-flare);
  padding-left: 1.25rem;
  margin: 2rem 0;
}

/* --- Math (KaTeX, pre-rendered at sync time) --- */
/* Formulas usually sit inside a blockquote, so pin
   them to the body text style. */
.post-body :deep(.katex) {
  font-style: normal;
  color: var(--color-space);
  font-size: 1.05em;
}
.post-body :deep(.katex-display) {
  margin: 0.5rem 0;
  /* A long display formula scrolls in its own box instead of widening the page. */
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0.25rem 0;
}
.post-body :deep(.katex-block) {
  margin: 0;
}
</style>
