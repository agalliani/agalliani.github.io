import '@fontsource-variable/bricolage-grotesque'
import './assets/main.css'

import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'

import App from './App.vue'
import { routes } from './router'
import { startTracking } from './composables/useTracking'
import { createLangRef, LANG_KEY } from './composables/useI18n'
import { langFromPath } from './i18n/routing'

// vite-ssg builds the router (right history mode per environment), manages the
// unhead instance, and handles mount — so no manual createApp/createUnhead/mount.
export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    // Always land at the top of the new page on navigation (Vue Router keeps
    // the previous scroll offset by default, which otherwise drops visitors
    // mid-page when they navigated from further down the home page).
    // A hash target (/#milestones) wins over that.
    scrollBehavior(to, _from, savedPosition) {
      if (to.hash) return { el: to.hash, behavior: 'smooth' }
      return savedPosition ?? { top: 0 }
    },
  },
  ({ app, router, isClient }) => {
    app.use(createPinia())

    // The /en prefix *is* the language state (see composables/useI18n). The ref
    // belongs to this app instance — vite-ssg prerenders routes concurrently, so
    // a shared one would let the passes overwrite each other's language — and
    // the guard below is its only writer. It runs during prerender too, which is
    // what makes vite-ssg emit real English HTML into dist/en/** rather than
    // Italian markup that only turns English once JS boots.
    const lang = createLangRef()
    app.provide(LANG_KEY, lang)
    router.beforeEach((to) => {
      lang.value = langFromPath(to.path)
    })

    if (isClient) startTracking(router)
  },
)

// Lazy-loaded route chunks are fetched by hashed filename. If the site was
// redeployed while a tab (especially a long-lived mobile/PWA tab) stayed open,
// that hash no longer exists on the server and the dynamic import silently
// fails — clicking a link then does nothing. Recover by reloading once.
if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', () => {
    window.location.reload()
  })
}
