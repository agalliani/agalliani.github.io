<script setup lang="ts">
import PageSection from './PageSection.vue'
import SiteNav from './SiteNav.vue'
import SiteFooter from './SiteFooter.vue'
import { useI18n } from '@/composables/useI18n'

// The frame of every page: dark top with the navigation, the content, the
// footer. Inner pages only pass a title and a lead; the home page fills the
// `top` slot with its own opening.

defineProps<{ title?: string; lead?: string }>()

const { t } = useI18n()
</script>

<template>
  <div class="min-h-screen bg-white font-ui text-space">
    <a
      href="#content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-flare focus:px-4 focus:py-3 focus:font-bold"
    >
      {{ t.skipToContent }}
    </a>
    <PageSection as="header" tone="space" pad="none" class="pb-16 pt-7">
      <SiteNav />
      <slot name="top">
        <h1
          class="mt-[clamp(40px,6vw,72px)] max-w-[16ch] text-[clamp(42px,7vw,88px)] font-extrabold leading-none tracking-[-0.04em] text-balance"
        >
          {{ title }}
        </h1>
        <p v-if="lead" class="mt-5 max-w-[50ch] text-[21px] leading-[1.5] text-haze">{{ lead }}</p>
      </slot>
    </PageSection>
    <main id="content" tabindex="-1" class="outline-none"><slot /></main>
    <SiteFooter />
  </div>
</template>
