<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import SectionTitle from '../layout/SectionTitle.vue'
import TextLink from '../layout/TextLink.vue'
import EntryCard from './EntryCard.vue'
import { useLatestPosts, usePosts } from '@/composables/useBlogPosts'
import { useI18n } from '@/composables/useI18n'

const { t, to } = useI18n()
const all = usePosts()
const latest = useLatestPosts(3)
</script>

<template>
  <PageSection v-if="latest.length" tone="white">
    <SectionTitle class="mb-7">{{ t.logbookTitle }}</SectionTitle>
    <EntryCard v-for="entry in latest" :key="entry.id" :entry="entry" location="home" />
    <!-- Only once there is something more to see. -->
    <TextLink v-if="all.length > latest.length" :to="to('logbook')">{{ t.logbookAll }}</TextLink>
  </PageSection>
</template>
