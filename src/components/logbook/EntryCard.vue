<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { logbookNotes } from '@/content/logbook-notes'
import { decisions, intentions } from '@/content/mission'
import type { LocalizedBlogPost } from '@/composables/useBlogPosts'
import { useI18n } from '@/composables/useI18n'
import { track } from '@/composables/useAnalytics'

const props = defineProps<{ entry: LocalizedBlogPost; location: string }>()
const { t, tr } = useI18n()

const note = computed(() => logbookNotes[props.entry.id])
const topic = computed(() => [...decisions, ...intentions].find((m) => m.id === note.value?.topic))
const rows = computed(() =>
  note.value
    ? [
        { label: t.value.noteChoice, text: tr(note.value.choice) },
        { label: t.value.noteNumber, text: tr(note.value.number) },
        { label: t.value.noteOpen, text: tr(note.value.open) },
      ]
    : [],
)
</script>

<template>
  <article class="flex flex-wrap gap-x-14 gap-y-5 border-t-2 pb-8 pt-6">
    <div class="min-w-0 flex-[1_1_380px]">
      <p v-if="topic" class="text-[17px] font-semibold text-ember">{{ tr(topic.title) }}</p>
      <h2 class="mt-1 text-[26px] font-bold leading-[1.2]">
        <RouterLink :to="entry.path" class="link" @click="track('blog_post_click', { slug: entry.slug, location })">
          {{ entry.title }}
        </RouterLink>
      </h2>
    </div>
    <dl v-if="rows.length" class="min-w-0 flex-[1_1_460px] text-[18px] leading-[1.45]">
      <div v-for="row in rows" :key="row.label" class="flex gap-4 py-1">
        <dt class="flex-[0_0_124px] font-bold">{{ row.label }}</dt>
        <dd class="min-w-0">{{ row.text }}</dd>
      </div>
    </dl>
    <p v-else class="min-w-0 flex-[1_1_460px] text-[18px] leading-[1.5]">{{ entry.excerpt }}</p>
  </article>
</template>
