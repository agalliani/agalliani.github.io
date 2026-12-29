<script setup lang="ts">
import PageSection from '../layout/PageSection.vue'
import SectionTitle from '../layout/SectionTitle.vue'
import TextLink from '../layout/TextLink.vue'
import { RouterLink } from 'vue-router'
import { featuredWork } from '@/content/work'
import { useI18n } from '@/composables/useI18n'

const { t, tr, to } = useI18n()
</script>

<template>
  <PageSection tone="paper">
    <SectionTitle>{{ t.workTitle }}</SectionTitle>
    <ul class="mt-7 grid list-none gap-x-7 gap-y-5 p-0 sm:grid-cols-3">
      <li v-for="item in featuredWork" :key="item.id">
        <RouterLink :to="`${to('work')}#${item.id}`" class="flex items-center gap-4 sm:block">
          <img
            :src="item.photo.src"
            :alt="tr(item.photo.alt)"
            width="960"
            height="720"
            loading="lazy"
            class="aspect-[4/3] w-[42%] shrink-0 object-cover sm:w-full"
          />
          <span class="link sm:mt-3 sm:block text-[18px] font-semibold leading-[1.4]">{{ tr(item.caption) }}</span>
        </RouterLink>
      </li>
    </ul>
    <TextLink :to="to('work')" class="mt-5">{{ t.workAll }}</TextLink>
  </PageSection>
</template>
