/// <reference types="vite/client" />

import 'vue-router'
import type { PageId } from './src/i18n/routing'

declare module 'vue-router' {
  interface RouteMeta {
    /** Set on the static pages, so the language switch can find the twin. */
    page?: PageId
  }
}

// The globals of the two tags loaded by composables/useTracking.
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}
