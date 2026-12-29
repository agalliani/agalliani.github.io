<script setup lang="ts">
import type { Tone } from '@/content/types'

// The one building block every page is made of: a full-width band of colour
// with the content column inside. A new section is a <PageSection tone="…">.

withDefaults(defineProps<{ tone: Tone; as?: string; pad?: 'none' | 'band' | 'section' }>(), {
  as: 'section',
  pad: 'section',
})

const TONES: Record<Tone, string> = {
  space: 'bg-space text-snow',
  high: 'bg-sky-high text-snow',
  mid: 'bg-sky-mid text-white',
  low: 'bg-sky-low text-space',
  air: 'bg-air text-space',
  ground: 'bg-ground text-soil',
  paper: 'bg-paper text-space',
  white: 'bg-white text-space',
  soil: 'bg-soil text-ground',
}
const PADS = { none: '', band: 'py-11', section: 'py-16' }
</script>

<template>
  <component :is="as" class="px-gutter" :class="[TONES[tone], PADS[pad]]">
    <div class="mx-auto max-w-[1152px]"><slot /></div>
  </component>
</template>
