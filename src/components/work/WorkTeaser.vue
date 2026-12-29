<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import TextLink from '../layout/TextLink.vue'
import { useI18n } from '@/composables/useI18n'

const { t, to } = useI18n()
</script>

<template>
  <PageSection tone="paper">
    <p class="max-w-[42ch] text-[clamp(22px,2.6vw,30px)] font-medium leading-[1.35]">{{ t.workTeaser }}</p>
    <TextLink :to="to('work')">{{ t.workTeaserLink }}</TextLink>
  </PageSection>
</template>
