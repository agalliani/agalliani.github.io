<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { useI18n } from '../composables/useI18n'
import { useConsent } from '../composables/useConsent'

const { t } = useI18n()
const { consent, grant, deny } = useConsent()

// Client-only render. Two reasons: localStorage isn't readable during the
// vite-ssg prerender (so the banner would always be baked in as "undecided"),
// and shipping it in the static HTML would put a cookie bar in front of every
// crawler. Flipping the flag in onMounted keeps the server output empty.
const mounted = ref(false)

// main.ts has already read the stored answer by the time this mounts.
onMounted(() => {
  mounted.value = true
})
</script>

<template>
  <div
    v-if="mounted && consent === null"
    class="fixed inset-x-0 bottom-0 z-50 border-t border-night-line bg-night px-[clamp(24px,5vw,48px)] py-4 font-ui"
    role="region"
    aria-label="Cookie consent"
  >
    <div class="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-4">
      <p class="m-0 max-w-[620px] text-[14px] leading-[1.5] text-night-text">{{ t.consentText }}</p>
      <div class="flex shrink-0 gap-2.5">
        <Button variant="night" size="pill" @click="deny">
          {{ t.consentReject }}
        </Button>
        <Button variant="brand" size="pill" @click="grant">
          {{ t.consentAccept }}
        </Button>
      </div>
    </div>
  </div>
</template>
