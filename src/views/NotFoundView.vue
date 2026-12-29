<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import PageSection from '../components/layout/PageSection.vue'
import TextLink from '../components/layout/TextLink.vue'
import { useI18n } from '../composables/useI18n'
import { track } from '../composables/useAnalytics'

const route = useRoute()
const { t, to } = useI18n()

// A 404 is also a pageview, but the path alone doesn't say it failed: this is
// what makes broken inbound links findable in GA4.
onMounted(() => track('page_not_found', { path: route.fullPath }))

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
