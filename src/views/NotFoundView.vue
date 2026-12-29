<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import PageSection from '../components/layout/PageSection.vue'
import TextLink from '../components/layout/TextLink.vue'
import { useI18n } from '../composables/useI18n'

const { t, to } = useI18n()

// This route isn't prerendered, so Vercel's SPA rewrite answers unknown URLs
// with a 200 and this view. `noindex` keeps a crawler from indexing them.
useHead(() => ({ title: t.value.notFoundTitle, meta: [{ name: 'robots', content: 'noindex' }] }))
</script>

<template>
  <PageLayout :title="t.notFoundTitle" :lead="t.notFoundLead">
    <PageSection tone="white">
      <div class="flex flex-wrap gap-x-8">
        <TextLink :to="to('home')">{{ t.navHome }}</TextLink>
        <TextLink :to="to('logbook')">{{ t.navLogbook }}</TextLink>
        <TextLink :to="to('work')">{{ t.navWork }}</TextLink>
      </div>
    </PageSection>
  </PageLayout>
</template>
