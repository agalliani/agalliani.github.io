<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/composables/useI18n'
import { useConsent } from '@/composables/useTracking'

const { t } = useI18n()
const { asking, accept, refuse } = useConsent()

// Never in the prerendered HTML: the stored answer is only known in the browser.
const mounted = ref(false)
onMounted(() => (mounted.value = true))
</script>

<template>
  <!-- Sticky rather than fixed: at the end of the page it sits below the footer
       instead of covering it. The two answers look the same on purpose. -->
  <div
    v-if="mounted && asking"
    role="region"
    :aria-label="t.consentTitle"
    class="sticky bottom-0 z-40 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-night-line bg-night px-4 py-2.5 font-ui"
  >
    <p class="max-w-[82ch] text-[14px] leading-[1.4] text-night-text">{{ t.consentText }}</p>
    <div class="flex gap-2.5">
      <Button variant="night" size="pill" @click="refuse">{{ t.consentRefuse }}</Button>
      <Button variant="night" size="pill" @click="accept">{{ t.consentAccept }}</Button>
    </div>
  </div>
</template>
