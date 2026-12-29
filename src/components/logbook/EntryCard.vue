<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { openQuestions } from '@/content/logbook-notes'
import { formatPostDate, type LocalizedBlogPost } from '@/composables/useBlogPosts'
import { useI18n } from '@/composables/useI18n'

const props = defineProps<{ entry: LocalizedBlogPost; withOpen?: boolean }>()
const { tr, lang } = useI18n()

const open = computed(() => (props.withOpen ? openQuestions[props.entry.id] : undefined))
</script>

<template>
  <article class="flex flex-wrap gap-x-10 gap-y-1 border-t border-rule py-5">
    <time v-if="entry.date" :datetime="entry.date" class="flex-[0_0_170px] pt-1 text-[18px]">
      {{ formatPostDate(entry.date, lang) }}
    </time>
    <div class="min-w-0 flex-[1_1_420px]">
      <component :is="withOpen ? 'h2' : 'h3'" class="text-[24px] font-bold leading-[1.25]">
        <RouterLink :to="entry.path" class="link">
          {{ entry.title }}
        </RouterLink>
      </component>
      <p v-if="open" class="mt-2 text-[18px] leading-[1.45]">{{ tr(open) }}</p>
    </div>
  </article>
</template>
