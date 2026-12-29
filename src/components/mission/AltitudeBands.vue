<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import { altitudeBands } from '@/content/mission'
import { useI18n } from '@/composables/useI18n'

const { tr } = useI18n()
</script>

<template>
  <PageSection v-for="band in altitudeBands" :key="band.tone" :tone="band.tone" pad="band">
    <div class="flex flex-wrap gap-x-12 gap-y-3">
      <div class="flex-[0_0_200px] self-start border-t-2 pt-2.5 text-[26px] font-bold tabular-nums">
        {{ tr(band.altitude) }}
      </div>
      <div class="min-w-0 flex-[1_1_320px] pt-2.5">
        <h2 class="text-[28px] font-bold leading-[1.15]">{{ tr(band.title) }}</h2>
        <p class="mt-2.5 max-w-[56ch] text-[18px] leading-[1.55]">{{ tr(band.text) }}</p>
      </div>
    </div>
  </PageSection>
</template>
