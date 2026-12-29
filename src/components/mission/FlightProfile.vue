<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import SectionTitle from '../layout/SectionTitle.vue'
import { flight } from '@/content/mission'
import { useI18n } from '@/composables/useI18n'

const { tr } = useI18n()
</script>

<template>
  <PageSection tone="air">
    <SectionTitle>{{ tr(flight.title) }}</SectionTitle>
    <svg viewBox="0 0 1152 300" role="img" :aria-label="tr(flight.drawingAlt)" class="mt-7 block h-auto w-full">
      <g fill="none" class="stroke-space">
        <path d="M0 288H1152" stroke-width="3" />
        <path d="M60 288C240 240 420 120 660 34" stroke-width="4" />
        <path d="M660 34C690 130 800 230 1040 288" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" />
        <path d="M822 196l26 34M890 196l-26 34" stroke-width="2.5" />
      </g>
      <g class="fill-burst">
        <circle cx="60" cy="276" r="12" />
        <circle cx="352" cy="165" r="22" />
        <circle cx="640" cy="42" r="36" />
        <path d="M820 196c4-24 18-36 36-36s32 12 36 36Z" />
      </g>
      <g class="fill-space">
        <rect x="843" y="228" width="26" height="20" />
        <rect x="1027" y="266" width="28" height="22" />
      </g>
    </svg>
    <ol class="mt-7 flex list-none flex-wrap gap-x-8 gap-y-7 p-0">
      <li v-for="step in flight.steps" :key="step.title.en" class="min-w-0 flex-[1_1_220px]">
        <h3 class="text-[22px] font-bold">{{ tr(step.title) }}</h3>
        <p class="mt-1.5 text-[18px] leading-[1.5]">{{ tr(step.text) }}</p>
      </li>
    </ol>
  </PageSection>
</template>
