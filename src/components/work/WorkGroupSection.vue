<script setup lang="ts">
import type { workByGroup } from '@/content/work'
import { useI18n } from '@/composables/useI18n'
import WorkMediaRow from './WorkMediaRow.vue'
import { trackOutbound } from '@/composables/useAnalytics'

defineProps<{ group: (typeof workByGroup)[number] }>()
const { tr } = useI18n()
</script>

<template>
  <section :aria-labelledby="`work-${group.id}`" class="flex flex-wrap gap-x-14 gap-y-5 pb-14">
    <h2
      :id="`work-${group.id}`"
      class="flex-[1_1_240px] self-start border-t-4 pt-3.5 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em]"
    >
      {{ tr(group.title) }}
    </h2>
    <div class="min-w-0 flex-[3_1_560px]">
      <article
        v-for="item in group.items"
        :id="item.id"
        :key="item.id"
        class="border-t border-rule pb-7 pt-4"
      >
        <h3 class="text-[21px] font-bold leading-[1.25]">{{ tr(item.title) }}</h3>
        <p class="mt-1 max-w-[62ch] text-[18px] leading-[1.5]">
          {{ tr(item.text) }}
          <template v-for="link in item.links" :key="link.url">
            <a
              :href="link.url"
              target="_blank"
              rel="noopener"
              class="link whitespace-nowrap font-semibold"
              @click="trackOutbound(link.url, item.title.en, 'work_page')"
              >{{ tr(link.label) }}</a
            >{{ ' ' }}
          </template>
        </p>
        <WorkMediaRow v-if="item.media" :media="item.media" />
      </article>
    </div>
  </section>
</template>
