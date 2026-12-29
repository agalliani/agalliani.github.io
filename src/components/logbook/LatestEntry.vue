<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import SectionTitle from '../layout/SectionTitle.vue'
import TextLink from '../layout/TextLink.vue'
import EntryCard from './EntryCard.vue'
import { useLatestPosts } from '@/composables/useBlogPosts'
import { useI18n } from '@/composables/useI18n'

const { t, to } = useI18n()
const latest = useLatestPosts(1)
</script>

<template>
  <PageSection v-if="latest.length" tone="white">
    <SectionTitle class="mb-8">{{ t.logbookLatest }}</SectionTitle>
    <EntryCard v-for="entry in latest" :key="entry.id" :entry="entry" location="home" />
    <TextLink :to="to('logbook')">{{ t.logbookAll }}</TextLink>
  </PageSection>
</template>
