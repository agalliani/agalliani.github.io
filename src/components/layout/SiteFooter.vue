<script setup lang="ts">
import PageSection from './PageSection.vue'
import SectionTitle from './SectionTitle.vue'
import portrait from '@/assets/portrait.webp'
import ActionLink from './ActionLink.vue'
import { PROFILES } from '@/site/links'
import { GOATCOUNTER_CODE } from '@/site/tracking'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

const profiles = [
  { label: 'GitHub', url: PROFILES.github },
  { label: 'Google Scholar', url: PROFILES.scholar },
  { label: 'CV (PDF)', url: PROFILES.cv },
]
</script>

<template>
  <PageSection id="contact" as="footer" tone="soil">
    <div class="flex flex-wrap items-start gap-x-12 gap-y-8">
      <img :src="portrait" alt="Andrea Galliani" width="800" height="522" loading="lazy" class="h-auto w-full max-w-[380px]" />
      <div class="min-w-0 flex-[1_1_420px]">
        <SectionTitle>{{ t.contactTitle }}</SectionTitle>
        <p class="mb-6 mt-3 max-w-[56ch] text-[18px] leading-[1.55]">{{ t.contactLead }}</p>
        <div class="flex flex-wrap items-center gap-x-7 gap-y-3 text-[18px] font-semibold">
          <ActionLink
            :to="PROFILES.linkedin"
            :label="t.contactButton"
          />
          <a
            v-for="p in profiles"
            :key="p.label"
            :href="p.url"
            target="_blank"
            rel="noopener"
            class="link py-2.5"
          >
            {{ p.label }}
          </a>
        </div>
      </div>
    </div>
    <!-- Said only when it is true: without a code nothing is counted. -->
    <p v-if="GOATCOUNTER_CODE" class="mt-10 text-[16px] leading-[1.5]">{{ t.visitsNote }}</p>
  </PageSection>
</template>
