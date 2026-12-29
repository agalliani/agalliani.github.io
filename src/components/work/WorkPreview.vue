<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PageSection from '../layout/PageSection.vue'
import SectionTitle from '../layout/SectionTitle.vue'
import TextLink from '../layout/TextLink.vue'
import { featuredWork } from '@/content/work'
import { useI18n } from '@/composables/useI18n'

const { t, tr, to } = useI18n()
</script>

<template>
  <PageSection tone="space">
    <SectionTitle>{{ t.workTitle }}</SectionTitle>
    <!-- The first picture is large, the others fill the grid beside it. -->
    <ul class="mt-7 grid list-none grid-cols-2 gap-x-4 gap-y-6 p-0 md:grid-cols-4">
      <li v-for="(item, i) in featuredWork" :key="item.id" :data-work="item.id" :class="i === 0 && 'col-span-2 md:row-span-2'">
        <RouterLink :to="`${to('work')}#${item.id}`" class="flex h-full flex-col">
          <img
            :src="item.photo.src"
            :alt="tr(item.photo.alt)"
            :width="item.photo.width"
            :height="item.photo.height"
            loading="lazy"
            class="w-full object-cover"
            :class="i === 0 ? 'aspect-[4/3] md:aspect-auto md:min-h-0 md:flex-1 md:basis-0' : 'aspect-[4/3]'"
          />
          <span class="link mt-2.5 block text-[17px] font-semibold leading-[1.35]" :class="i > 0 && 'md:min-h-[2.7em]'">
            {{ tr(item.caption) }}
          </span>
        </RouterLink>
      </li>
    </ul>
    <TextLink :to="to('work')" class="mt-5">{{ t.workAll }}</TextLink>
  </PageSection>
</template>
