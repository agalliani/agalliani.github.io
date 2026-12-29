<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { trackOutbound } from '@/composables/useAnalytics'

// The orange button. Internal path or hash → RouterLink, anything else → <a>.
const props = defineProps<{ to: string; label: string; context: string }>()
const internal = /^[/#]/.test(props.to)
const look =
  'inline-block bg-flare px-6 py-[15px] text-[18px] font-bold text-space no-underline transition-colors hover:bg-white'
</script>

<template>
  <RouterLink v-if="internal" :to="to" :class="look">{{ label }}</RouterLink>
  <a v-else :href="to" target="_blank" rel="noopener" :class="look" @click="trackOutbound(to, label, context)">
    {{ label }}
  </a>
</template>
