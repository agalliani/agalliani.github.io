<script setup lang="ts">
import ActionLink from '../layout/ActionLink.vue'
import BalloonDrawing from './BalloonDrawing.vue'
import { opening } from '@/content/mission'
import { useI18n } from '@/composables/useI18n'
import { track } from '@/composables/useAnalytics'

const { t, tr, to } = useI18n()
</script>

<template>
  <div class="mt-10 flex flex-wrap items-center gap-x-16 gap-y-10">
    <div class="min-w-0 flex-[1_1_560px]">
      <h1 class="font-extrabold">
        <span class="block text-[clamp(24px,3vw,36px)] font-semibold leading-[1.2]">{{ tr(opening.wish) }}{{ ' ' }}</span>
        <span class="mt-2 block text-[clamp(56px,11.5vw,148px)] leading-[0.9] tracking-[-0.045em]">{{ tr(opening.goal) }}</span>
      </h1>
      <p class="mt-7 max-w-[50ch] text-[20px] leading-[1.5]">{{ tr(opening.text) }}</p>
      <ActionLink
        :to="to('logbook')"
        :label="t.readLogbook"
        context="hero"
        class="mt-7"
        @click="track('cta_click', { target: 'logbook', location: 'hero' })"
      />
    </div>
    <BalloonDrawing :label="tr(opening.drawingAlt)" />
  </div>
</template>
