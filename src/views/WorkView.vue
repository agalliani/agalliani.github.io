<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import PageSection from '../components/layout/PageSection.vue'
import WorkGroupSection from '../components/work/WorkGroupSection.vue'
import chip from '@/assets/images/work/falaphel-chip.webp'
import { workByGroup } from '../content/work'
import { useI18n } from '../composables/useI18n'
import { pagePaths } from '../i18n/routing'
import { seoLinks, seoOpenGraph, seoSocial } from '../composables/useSeo'
import { jsonLdScript, pageSchema } from '../composables/useStructuredData'

const { t, lang } = useI18n()

useHead(() => ({
  title: t.value.navWork,
  meta: [
    { name: 'description', content: t.value.seoWorkDesc },
    ...seoSocial({ title: t.value.workTitle, description: t.value.seoWorkDesc }),
    ...seoOpenGraph(pagePaths('work'), lang.value),
  ],
  link: seoLinks(pagePaths('work'), lang.value),
  script: [jsonLdScript(pageSchema(lang.value, 'work', t.value.workTitle, t.value.seoWorkDesc))],
}))
</script>

<template>
  <PageLayout :title="t.workTitle" :lead="t.workLead" :picture="chip">
    <PageSection tone="white">
      <WorkGroupSection v-for="group in workByGroup" :key="group.id" :group="group" />
    </PageSection>
  </PageLayout>
</template>
