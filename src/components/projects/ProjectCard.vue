<script setup lang="ts">
import { ref } from 'vue'
import MiniGallery from '../MiniGallery.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useI18n } from '../../composables/useI18n'
import { track, trackOutbound } from '../../composables/useAnalytics'
import type { Project } from '../../data/projects'

const props = defineProps<{ project: Project }>()

const { t } = useI18n()
const expanded = ref(false)

const onToggleExpand = () => {
  expanded.value = !expanded.value
  // Only the opening half is a signal of interest; collapsing isn't.
  if (expanded.value) track('project_expand', { project: props.project.title })
}
</script>

<template>
  <article
    class="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
  >
    <!-- Media: single hero image or a gallery strip -->
    <div v-if="project.image" class="aspect-video overflow-hidden border-b border-line">
      <img
        :src="project.image"
        :alt="project.title"
        class="h-full w-full object-cover object-top"
        loading="lazy"
      />
    </div>
    <div v-else-if="project.gallery && project.gallery.length" class="border-b border-line bg-surface p-3">
      <MiniGallery :images="project.gallery" heightClass="h-40" />
    </div>

    <div class="flex flex-1 flex-col p-6">
      <div v-if="project.status === 'wip'" class="mb-3">
        <Badge variant="meta" class="gap-1.5">
          <span class="h-1.5 w-1.5 rounded-full bg-[#22c55e] animate-pulse" aria-hidden="true"></span>
          {{ t.statusWip }}
        </Badge>
      </div>

      <div v-if="project.badge" class="mb-3">
        <Badge variant="meta">{{ project.badge }}</Badge>
      </div>

      <h3 class="text-[20px] font-semibold tracking-[-0.01em] text-ink">{{ project.title }}</h3>
      <div v-if="project.subtitle" class="mt-1 font-mono text-[13px] text-brand">
        {{ project.subtitle }}
      </div>

      <div class="mt-3">
        <div
          class="text-[15px] leading-[1.55] text-ink-soft"
          :class="{ 'line-clamp-3': !expanded }"
          v-html="project.desc"
        ></div>
        <!--
          Resta un line-clamp e non un Collapsible: il testo completo è sempre
          nel DOM, quindi finisce nell'HTML prerenderizzato ed è indicizzabile.
          Collapsible smonterebbe il contenuto, togliendo le descrizioni dei
          progetti dalle pagine statiche.
        -->
        <Button
          variant="link"
          size="sm"
          class="mt-2 h-auto px-0 text-[13px] font-semibold text-brand"
          @click="onToggleExpand"
        >
          {{ expanded ? t.showLess : t.readMore }}
        </Button>
      </div>

      <div class="mt-4 flex flex-wrap gap-2">
        <Badge v-for="tech in project.tech" :key="tech" variant="tech">{{ tech }}</Badge>
      </div>

      <div class="mt-auto space-y-3 pt-5">
        <a
          v-if="project.link"
          :href="project.link"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand hover:underline"
          @click="trackOutbound(project.link, project.title, 'project_card')"
        >
          {{ project.linkLabel || 'View project' }} <span aria-hidden="true">→</span>
        </a>

        <div v-if="project.links && project.links.length" class="border-t border-line pt-4">
          <span class="mb-2 block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-faint">
            {{ t.resources }}
          </span>
          <div class="flex flex-col gap-2">
            <a
              v-for="l in project.links"
              :key="l.url"
              :href="l.url"
              target="_blank"
              rel="noopener"
              class="text-[14px] text-ink-soft transition-colors hover:text-brand"
              @click="trackOutbound(l.url, `${project.title} — ${l.label}`, 'project_resource')"
            >
              {{ l.label }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
