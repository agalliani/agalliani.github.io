<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useHead } from '@unhead/vue'
import ConsentBanner from './components/ConsentBanner.vue'
import { useI18n } from './composables/useI18n'

const { t, lang } = useI18n()

// App-level defaults only — the per-page canonical, hreflang set and og:url are
// set by each view (see composables/useSeo), since they depend on the route.
// `htmlAttrs.lang` has to be here: it's one attribute for the whole document,
// and getting it wrong tells crawlers and screen readers the /en pages are
// Italian.
useHead(() => ({
  title: 'Andrea Galliani',
  titleTemplate: (title) =>
    !title || title.includes('Andrea Galliani') ? title || 'Andrea Galliani' : `${title} | Andrea Galliani`,
  htmlAttrs: { lang: lang.value },
  // The feed a reader (or a browser extension) autodiscovers — one per
  // language, matching the tree the page belongs to.
  link: [
    {
      rel: 'alternate',
      type: 'application/rss+xml',
      title: t.value.feedTitle,
      href: lang.value === 'it' ? '/rss.xml' : '/en/rss.xml',
    },
  ],
  meta: [
    { name: 'description', content: t.value.seoHomeDesc },
    { property: 'og:image', content: 'https://andreagalliani.com/propic.webp' },
    { name: 'theme-color', content: '#0a1330' },
  ],
}))
</script>


<template>
  <RouterView />
  <!-- Sits here rather than in a view: it has to outlive route changes. -->
  <ConsentBanner />
</template>

