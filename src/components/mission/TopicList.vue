<script setup lang="ts">
import type { MissionTopic } from '@/content/types'
import { useI18n } from '@/composables/useI18n'

defineProps<{ topics: MissionTopic[]; ticked?: boolean }>()
const { tr } = useI18n()
</script>

<template>
  <component :is="ticked ? 'ul' : 'ol'" class="mt-5 flex list-none flex-col gap-[22px] p-0">
    <li v-for="topic in topics" :key="topic.id" class="flex gap-4">
      <svg aria-hidden="true" viewBox="0 0 28 28" class="mt-px size-7 shrink-0">
        <template v-if="ticked">
          <circle cx="14" cy="14" r="14" class="fill-soil" />
          <path d="m8 14.5 4 4 8-9" fill="none" class="stroke-ground" stroke-width="3" />
        </template>
        <circle v-else cx="14" cy="14" r="12.5" fill="none" class="stroke-soil" stroke-width="2.5" />
      </svg>
      <div class="min-w-0">
        <h4 class="text-[22px] font-bold leading-[1.25]">{{ tr(topic.title) }}</h4>
        <p class="mt-1 text-[18px] leading-[1.5]">{{ tr(topic.text) }}</p>
      </div>
    </li>
  </component>
</template>
