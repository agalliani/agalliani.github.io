<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import SectionTitle from '../layout/SectionTitle.vue'
import TopicList from './TopicList.vue'
import { decisions, intentions, mission, nextStep } from '@/content/mission'
import { useI18n } from '@/composables/useI18n'

const { t, tr } = useI18n()
</script>

<template>
  <PageSection id="milestones" tone="ground">
    <div class="flex flex-wrap items-baseline gap-x-10 gap-y-2">
      <div class="text-[clamp(56px,9vw,112px)] font-extrabold leading-[0.9] tracking-[-0.04em]">
        {{ tr(mission.altitudeNow) }}
      </div>
      <SectionTitle>{{ tr(mission.altitudeNowText) }}</SectionTitle>
    </div>

    <div class="mt-12 bg-soil p-[clamp(24px,4vw,44px)] text-ground">
      <p class="text-[18px] font-bold text-flare">{{ t.nextStep }}</p>
      <h3 class="mt-2 max-w-[20ch] text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance">
        {{ tr(nextStep.title) }}
      </h3>
      <p class="mt-5 max-w-[54ch] text-[21px] leading-[1.5]">{{ tr(nextStep.text) }}</p>
      <p class="mt-4 max-w-[54ch] text-[18px] leading-[1.5]">
        <strong class="font-bold">{{ t.nextStepDone }}</strong> {{ tr(nextStep.doneWhen) }}
      </p>
    </div>

    <div class="mt-[52px] flex flex-wrap gap-x-16 gap-y-12">
      <div class="min-w-0 flex-[1_1_360px]">
        <h3 class="text-[26px] font-bold">{{ t.decisions }}</h3>
        <TopicList :topics="decisions" ticked />
      </div>
      <div class="min-w-0 flex-[1_1_460px]">
        <h3 class="text-[26px] font-bold">{{ t.intentions }}</h3>
        <p class="mt-1 text-[18px]">{{ t.intentionsLead }}</p>
        <TopicList :topics="intentions" />
      </div>
    </div>
  </PageSection>
</template>
