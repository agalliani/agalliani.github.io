<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import PageSection from '../components/layout/PageSection.vue'
import EntryCard from '../components/logbook/EntryCard.vue'
import { usePosts } from '../composables/useBlogPosts'
import { useI18n } from '../composables/useI18n'
import { pagePaths } from '../i18n/routing'
import { seoLinks, seoOpenGraph, seoSocial } from '../composables/useSeo'
import { blogListSchema, jsonLdScript } from '../composables/useStructuredData'

const { t, lang } = useI18n()
const entries = usePosts()

useHead(() => ({
  title: t.value.feedTitle,
  meta: [
    { name: 'description', content: t.value.seoLogbookDesc },
    ...seoSocial({ title: t.value.feedTitle, description: t.value.seoLogbookDesc }),
    ...seoOpenGraph(pagePaths('logbook'), lang.value),
  ],
  link: seoLinks(pagePaths('logbook'), lang.value),
  script: [jsonLdScript(blogListSchema(lang.value, t.value.seoLogbookDesc, entries.value))],
}))
</script>

<template>
  <PageLayout :title="t.logbookTitle" :lead="t.logbookLead">
    <PageSection tone="white">
      <p v-if="!entries.length" class="text-[18px]">{{ t.logbookEmpty }}</p>
      <EntryCard v-for="entry in entries" :key="entry.id" :entry="entry" location="logbook" with-open />
    </PageSection>
  </PageLayout>
</template>
