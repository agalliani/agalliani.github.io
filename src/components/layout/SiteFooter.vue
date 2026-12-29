<script setup lang="ts">
import PageSection from './PageSection.vue'
import SectionTitle from './SectionTitle.vue'
import ActionLink from './ActionLink.vue'
import { PROFILES } from '@/site/links'
import { useI18n } from '@/composables/useI18n'
import { track, trackOutbound } from '@/composables/useAnalytics'

const { t } = useI18n()

const profiles = [
  { label: 'GitHub', url: PROFILES.github },
  { label: 'Google Scholar', url: PROFILES.scholar },
  { label: 'CV (PDF)', url: PROFILES.cv },
]
</script>

<template>
  <PageSection id="contact" as="footer" tone="soil">
    <div class="flex flex-wrap gap-x-16 gap-y-12">
      <div class="min-w-0 flex-[1_1_520px]">
        <p class="max-w-[40ch] text-[clamp(22px,2.6vw,30px)] font-medium leading-[1.35]">{{ t.about }}</p>
        <div class="mt-[18px] flex flex-wrap gap-x-7 text-[18px] font-semibold">
          <a
            v-for="p in profiles"
            :key="p.label"
            :href="p.url"
            target="_blank"
            rel="noopener"
            class="link py-2.5"
            @click="trackOutbound(p.url, p.label, 'footer_social')"
          >
            {{ p.label }}
          </a>
        </div>
      </div>
      <div class="min-w-0 flex-[1_1_340px]">
        <SectionTitle>{{ t.helpTitle }}</SectionTitle>
        <p class="mb-6 mt-3 text-[18px] leading-[1.55]">{{ t.helpLead }}</p>
        <ActionLink
          :to="PROFILES.linkedin"
          :label="t.helpButton"
          context="footer_help"
          @click="track('contact_click', { method: 'linkedin' })"
        />
      </div>
    </div>
  </PageSection>
</template>
