/// <reference types="vite/client" />

import 'vue-router'
import type { PageId } from './src/i18n/routing'

declare module 'vue-router' {
  interface RouteMeta {
    /** Set on the static pages, so the language switch can find the twin. */
    page?: PageId
  }
}
