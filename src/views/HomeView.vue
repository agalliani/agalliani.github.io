<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PageLayout from '../components/layout/PageLayout.vue'
import MissionHero from '../components/mission/MissionHero.vue'
import SkyStripes from '../components/mission/SkyStripes.vue'
import MissionStatus from '../components/mission/MissionStatus.vue'
import FlightProfile from '../components/mission/FlightProfile.vue'
import LogbookPreview from '../components/logbook/LogbookPreview.vue'
import WorkPreview from '../components/work/WorkPreview.vue'
import { useI18n } from '../composables/useI18n'
import { pagePaths } from '../i18n/routing'
import { seoLinks, seoOpenGraph, seoSocial } from '../composables/useSeo'
import { homeSchema, jsonLdScript } from '../composables/useStructuredData'

const { t, lang } = useI18n()

useHead(() => ({
  title: t.value.seoHomeTitle,
  meta: [
    { name: 'description', content: t.value.seoHomeDesc },
    ...seoSocial({ title: t.value.seoHomeTitle, description: t.value.seoHomeDesc }),
    ...seoOpenGraph(pagePaths('home'), lang.value),
  ],
  link: seoLinks(pagePaths('home'), lang.value),
  // The page that defines the Person entity the whole site refers back to.
  script: [jsonLdScript(homeSchema(lang.value, t.value.seoHomeDesc))],
}))
</script>

<!-- A page is a list of sections: reorder, add or remove them here. -->
<template>
  <PageLayout>
    <template #top><MissionHero /></template>
    <SkyStripes />
    <MissionStatus />
    <LogbookPreview />
    <FlightProfile />
    <WorkPreview />
  </PageLayout>
</template>
