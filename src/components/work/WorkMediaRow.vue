<script setup lang="ts">
import type { WorkMedia } from '@/content/types'
import { useI18n } from '@/composables/useI18n'

// Pictures of different shapes on one line at the same height: each one takes
// a width in proportion to its aspect ratio. They wrap on a phone.

defineProps<{ media: WorkMedia[] }>()
const { tr } = useI18n()
const ratio = (m: WorkMedia) => m.width / m.height
</script>

<template>
  <div class="mt-4 flex flex-wrap gap-3">
    <div
      v-for="m in media"
      :key="m.src"
      :style="{
        flex: `${ratio(m)} 1 ${Math.round(ratio(m) * 130)}px`,
        maxWidth: `${Math.round(ratio(m) * 340)}px`,
        aspectRatio: ratio(m),
      }"
    >
      <!-- Plays on request only: nothing on the page moves by itself. -->
      <video
        v-if="m.video"
        :src="m.video"
        :poster="m.src"
        :aria-label="tr(m.alt)"
        controls
        muted
        playsinline
        preload="none"
        class="size-full object-cover"
      />
      <img
        v-else
        :src="m.src"
        :alt="tr(m.alt)"
        :width="m.width"
        :height="m.height"
        loading="lazy"
        class="size-full object-cover"
      />
    </div>
  </div>
</template>
