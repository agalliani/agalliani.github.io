import { ref } from 'vue'
import { startAnalytics, trackPageView } from './useAnalytics'
import { startClarity } from './useClarity'

// Analytics consent state, shaped exactly like useI18n(): one module-level ref
// shared by every importer, hydrated from localStorage on the client only.
//
// SSR note: vite-ssg prerenders with `consent` at null and ConsentBanner is
// gated behind an onMounted flag, so the banner never lands in the static HTML.
// Never read localStorage at module load — it doesn't exist on the server.

const STORAGE_KEY = 'ag-consent'

export type Consent = 'granted' | 'denied'

/** null = the visitor hasn't chosen yet (the only state that shows the banner). */
const consent = ref<Consent | null>(null)

/** The only place that loads third-party tags. A refusal loads none of them. */
function loadTags(): void {
  startAnalytics()
  startClarity()
}

/**
 * Read the persisted choice, and load the tags if it was a yes. Client only,
 * never at module load. Runs in main.ts before the first pageview, so a
 * returning visitor's landing page is counted.
 */
export function initConsentFromStorage(): void {
  if (typeof window === 'undefined') return
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved !== 'granted' && saved !== 'denied') return
  consent.value = saved
  if (saved === 'granted') loadTags()
}

export function useConsent() {
  const set = (value: Consent) => {
    consent.value = value
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, value)
  }

  const grant = () => {
    set('granted')
    if (typeof window === 'undefined') return
    loadTags()
    // The router hook ran before there was a tag to send to: count this page now.
    trackPageView(window.location.pathname + window.location.search, document.title)
  }

  const deny = () => set('denied')

  return { consent, grant, deny }
}
