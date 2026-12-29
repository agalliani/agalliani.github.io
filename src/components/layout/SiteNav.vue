<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from '@/composables/useI18n'
import { usePost } from '@/composables/useBlogPosts'
import { pagePath, type PageId } from '@/i18n/routing'
import { track } from '@/composables/useAnalytics'

// The only navigation of the site, drawn inside the dark top of every page.

const { t, to, lang, other } = useI18n()
const route = useRoute()

const onHome = computed(() => route.meta.page === 'home')
const links = computed(() => [
  onHome.value
    ? { label: t.value.navMilestones, to: '#milestones' }
    : { label: t.value.navHome, to: to('home') },
  { label: t.value.navLogbook, to: to('logbook') },
  { label: t.value.navWork, to: to('work') },
])

/** Highlights the section too: a logbook entry keeps "Logbook" marked. */
const isCurrent = (path: string) =>
  path !== to('home') && (route.path === path || route.path.startsWith(`${path}/`))

// The language switch is a link to the same page in the other tree, not a state
// toggle: the URL carries the language, and a real <a href> lets crawlers reach
// the English pages. An entry has its own slug per language, so it is asked for
// its real URL; an untranslated one leads to the other logbook.
const entry = usePost(computed(() => String(route.params.slug ?? '')))
const switchTo = computed(() => {
  if (route.params.slug) return entry.value?.langPaths[other.value] ?? pagePath('logbook', other.value)
  return pagePath((route.meta.page as PageId | undefined) ?? 'home', other.value)
})

const onNav = (target: string) => track('nav_click', { target, location: 'header' })
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-x-8 text-[17px] font-semibold">
    <RouterLink :to="to('home')" class="py-[11px] no-underline" @click="onNav('brand')">{{ t.brand }}</RouterLink>
    <nav class="flex flex-wrap gap-x-6" :aria-label="lang === 'it' ? 'Principale' : 'Main'">
      <RouterLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        class="py-[11px]"
        :class="isCurrent(l.to) ? 'border-b-2 no-underline' : 'link'"
        :aria-current="isCurrent(l.to) ? (route.path === l.to ? 'page' : 'true') : undefined"
        @click="onNav(l.to)"
      >
        {{ l.label }}
      </RouterLink>
      <RouterLink
        :to="switchTo"
        class="link py-[11px]"
        :hreflang="other"
        :lang="other"
        @click="track('language_switch', { to: other })"
      >
        {{ t.switchLang }}
      </RouterLink>
    </nav>
  </div>
</template>
