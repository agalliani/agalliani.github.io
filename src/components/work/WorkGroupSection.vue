<script setup lang="ts">
import type { workByGroup } from '@/content/work'
import { useI18n } from '@/composables/useI18n'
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
        class="flex flex-wrap gap-x-8 gap-y-1 border-t border-rule pb-[18px] pt-4"
      >
        <img
          v-if="item.photo"
          :src="item.photo.src"
          :alt="tr(item.photo.alt)"
          width="960"
          height="720"
          loading="lazy"
          class="mb-2 aspect-[4/3] w-full max-w-[230px] object-cover"
        />
        <div class="min-w-0 flex-[1_1_280px]">
        <h3 class="text-[21px] font-bold leading-[1.25]">{{ tr(item.title) }}</h3>
        <p class="mt-1 text-[18px] leading-[1.5]">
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
        </div>
      </article>
    </div>
  </section>
</template>
