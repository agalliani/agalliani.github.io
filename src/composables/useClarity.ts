// Thin typed wrapper over Microsoft Clarity (@microsoft/clarity), the session
// replay / heatmap counterpart to the GA4 wrapper in useAnalytics.ts.
//
// The npm package only queues calls onto `window.clarity` and injects the tag
// script, so importing it is safe during the vite-ssg prerender pass — but every
// call *does* touch `window`, hence the guards here. Nothing throws, so call
// sites never need one of their own.
//
// Consent: init() is what downloads the tag, so it is called only by useConsent
// and only after the visitor accepts. Before that, and after a refusal, nothing
// is requested from Microsoft.

import Clarity from '@microsoft/clarity'

const PROJECT_ID = 'y3pjsamd7b'

function ready(): boolean {
  return typeof window !== 'undefined' && typeof window.clarity === 'function'
}

/** Load Clarity. Call only after consent; calling it twice does nothing. */
export function startClarity(): void {
  if (typeof window === 'undefined' || ready()) return
  Clarity.init(PROJECT_ID)
  // The site runs no ads, so ad storage stays denied.
  Clarity.consentV2({ ad_Storage: 'denied', analytics_Storage: 'granted' })
}

/**
 * Tag the current session with an arbitrary key/value, to filter recordings by
 * it in the Clarity dashboard.
 */
export function setClarityTag(key: string, value: string | string[]): void {
  if (!ready()) return
  Clarity.setTag(key, value)
}

/** Custom event, surfaced next to Clarity's own Smart events. */
export function trackClarityEvent(name: string): void {
  if (!ready()) return
  Clarity.event(name)
}
