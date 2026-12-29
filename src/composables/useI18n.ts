import { computed, inject, ref, type InjectionKey, type Ref } from 'vue'
import { messages, type Lang, type Localized } from '../i18n/messages'
import { DEFAULT_LANG, pagePath, type PageId } from '../i18n/routing'

// The current language, provided per app instance and derived from the route.
//
// It is *not* a module-level ref, and that isn't a style choice: vite-ssg
// prerenders routes concurrently in a single Node process, so shared mutable
// state gets interleaved between renders and leaks one language into the
// other's HTML. One ref per app, created in main.ts; its router guard is the
// only writer.

export const LANG_KEY: InjectionKey<Ref<Lang>> = Symbol('lang')

// Used when a component is mounted outside the app created by main.ts, chiefly
// Cypress component tests, which mount a single component with no provider.
const fallbackLang = ref<Lang>(DEFAULT_LANG)

/** Creates the per-app language ref. Call once, from the vite-ssg setup hook. */
export function createLangRef(): Ref<Lang> {
  return ref<Lang>(DEFAULT_LANG)
}

export function useI18n() {
  const lang = inject(LANG_KEY, fallbackLang)

  return {
    lang,
    /** UI copy, from i18n/messages.ts. */
    t: computed(() => messages[lang.value]),
    /** The language the switch leads to. */
    other: computed<Lang>(() => (lang.value === 'it' ? 'en' : 'it')),
    /** Reads a bilingual value from src/content in the current language. */
    tr: <T>(value: Localized<T>): T => value[lang.value],
    /** The path of a page in the current language: to('work') → '/lavori'. */
    to: (page: PageId): string => pagePath(page, lang.value),
  }
}
