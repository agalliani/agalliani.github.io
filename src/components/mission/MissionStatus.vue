<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import SectionTitle from '../layout/SectionTitle.vue'
import { later, now } from '@/content/mission'
import { useI18n } from '@/composables/useI18n'

const { t, tr } = useI18n()
</script>

<template>
  <PageSection tone="ground">
    <div class="flex flex-wrap gap-x-16 gap-y-8">
      <div class="min-w-0 flex-[3_1_480px]">
        <SectionTitle>{{ tr(now.title) }}</SectionTitle>
        <p class="mt-4 max-w-[54ch] text-[20px] leading-[1.5]">{{ tr(now.text) }}</p>
      </div>
      <div class="min-w-0 flex-[2_1_320px]">
        <h3 class="text-[22px] font-bold">{{ t.later }}</h3>
        <ol class="mt-3 list-decimal space-y-2 pl-6 text-[18px] leading-[1.45]">
          <li v-for="step in later" :key="step.en">{{ tr(step) }}</li>
        </ol>
      </div>
    </div>
  </PageSection>
</template>
