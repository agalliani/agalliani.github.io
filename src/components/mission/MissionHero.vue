<script setup lang="ts">
import ActionLink from '../layout/ActionLink.vue'
import BalloonDrawing from './BalloonDrawing.vue'
import { milestonesClosed, mission } from '@/content/mission'
import { useI18n } from '@/composables/useI18n'
import { track } from '@/composables/useAnalytics'

const { t, tr } = useI18n()
</script>

<template>
  <div class="mt-12 flex flex-wrap items-center gap-x-16 gap-y-10">
    <div class="min-w-0 flex-[1_1_560px]">
      <h1 class="text-[clamp(56px,11.5vw,148px)] font-extrabold leading-[0.9] tracking-[-0.045em]">
        {{ tr(mission.goal) }}
      </h1>
      <p class="mt-7 max-w-[34ch] text-[clamp(22px,2.6vw,30px)] font-medium leading-[1.3]">{{ tr(mission.promise) }}</p>
      <p class="mt-[18px] max-w-[50ch] text-[18px] leading-[1.55] text-haze">{{ tr(mission.summary) }}</p>
      <div class="mt-[30px] flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <ActionLink
          to="#milestones"
          :label="tr(mission.action)"
          context="hero"
          @click="track('cta_click', { target: 'milestones', location: 'hero' })"
        />
        <span class="text-[18px] font-semibold">{{ t.milestonesClosed(milestonesClosed) }}</span>
      </div>
    </div>
    <BalloonDrawing :label="tr(mission.drawingAlt)" />
  </div>
</template>
