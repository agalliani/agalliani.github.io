// Everything the site measures, in one module: Google Analytics (pages and the
// events below) and Microsoft Clarity (recordings and heatmaps).
//
// Neither is contacted before the visitor accepts, nor after a refusal: load()
// is the only code that requests them, and it runs only on a yes. Never put
// their tags in index.html.
//
//   page_view       every page, by address: /en/... says which language was read
//   work_select     a piece of work was picked from the home page {work}
//   work_click      a link of a piece of work was opened {work, link_url}
//   read_complete   a logbook entry was read to the end {slug}
//   contact_click   LinkedIn or the CV was opened {method}
//   outbound_click  any other link that leaves the site {link_domain, link_url}
//
// Components don't call anything when a link is clicked: one listener covers
// them all, and gives each click exactly one event. To tie links to a piece of
// work, put `data-work="<id>"` on the element around them.

import { nextTick, onBeforeUnmount, onMounted, readonly, ref, watch, type Ref } from 'vue'
import type { Router } from 'vue-router'
import { PROFILES } from '@/site/links'
import { ANALYTICS_ID, CLARITY_ID, COUNTED_HOSTS } from '@/site/tracking'

type Params = Record<string, string>
type Event = [name: string, params: Params]

// --- Consent -----------------------------------------------------------------

const STORAGE_KEY = 'ag-consent'

/** Whether the question is on screen. Only ever written in the browser, so the
 *  pages prerendered side by side can't affect each other. */
const asking = ref(false)

function savedAnswer(): string | null {
  // Reading storage throws where the browser blocks it: ask again, then.
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function saveAnswer(answer: 'granted' | 'denied'): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, answer)
  } catch {
    // Not remembered, but it still holds for this visit.
  }
  asking.value = false
}

export function useConsent() {
  return {
    asking: readonly(asking),
    /** Ask again, for whoever wants to change the answer. */
    ask: () => (asking.value = true),
    accept: () => {
      saveAnswer('granted')
      if (window.gtag) return
      load()
      // This page was opened before there was anything to send it to.
      sendPage()
    },
    refuse: () => {
      saveAnswer('denied')
      if (window.gtag) unload()
    },
  }
}

// --- The two services --------------------------------------------------------

function addScript(src: string): void {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.append(script)
}

/** Call only after a yes. */
function load(): void {
  if (window.gtag || !COUNTED_HOSTS.includes(window.location.hostname)) return

  const layer = (window.dataLayer ??= [])
  // Both tags read the `arguments` object itself, so a rest array won't do.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments)
  }
  // The site runs no ads, so everything about ads stays off.
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  // Pages are sent by sendPage(): the site changes page without reloading.
  window.gtag('config', ANALYTICS_ID, { send_page_view: false })
  addScript(`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`)

  const queue: unknown[] = []
  window.clarity = Object.assign(
    function () {
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments)
    },
    { q: queue },
  )
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
  addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`)
}

/** A yes turned into a no: delete their cookies and restart without the tags. */
function unload(): void {
  window.clarity?.('consent', false)
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (!/^(_ga|_clck|_clsk)/.test(name)) continue
    for (const domain of ['', `; domain=${window.location.hostname}`, `; domain=${COUNTED_HOSTS[0]}`]) {
      document.cookie = `${name}=; max-age=0; path=/${domain}`
    }
  }
  window.location.reload()
}

/** Does nothing until load() has run. */
function send(name: string, params: Params): void {
  window.gtag?.('event', name, params)
}

const sendPage = () =>
  send('page_view', { page_title: document.title, page_location: window.location.href })

// --- What is counted ---------------------------------------------------------

/** The one event a clicked link counts as, or null for one that isn't counted. */
function eventOf(link: HTMLAnchorElement): Event | null {
  const isLink = (address: string) => link.href === new URL(address, window.location.href).href
  if (isLink(PROFILES.linkedin)) return ['contact_click', { method: 'linkedin' }]
  if (isLink(PROFILES.cv)) return ['contact_click', { method: 'cv' }]
  if (!/^https?:$/.test(link.protocol)) return null
  const work = link.closest<HTMLElement>('[data-work]')?.dataset.work
  if (link.host === window.location.host) return work ? ['work_select', { work }] : null
  if (work) return ['work_click', { work, link_url: link.href }]
  return ['outbound_click', { link_domain: link.hostname, link_url: link.href }]
}

function onClick(e: MouseEvent): void {
  // auxclick also fires for the right button, which opens a menu, not the link.
  if (e.type === 'auxclick' && e.button !== 1) return
  const link = (e.target as Element | null)?.closest?.('a')
  const event = link && eventOf(link)
  if (event) send(...event)
}

/** Count pages and link clicks. Called once from main.ts, client only. */
export function startTracking(router: Router): void {
  const answer = savedAnswer()
  if (answer === 'granted') load()
  else if (answer !== 'denied') asking.value = true

  document.addEventListener('click', onClick, true)
  document.addEventListener('auxclick', onClick, true)

  let last = ''
  const countPage = async (path: string) => {
    // Also skips jumps to an anchor (#contact) inside the same page.
    if (path === last) return
    last = path
    // unhead writes document.title in a timer it sets once the new view has
    // rendered; a timer queued after that one reads the right title.
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve))
    sendPage()
  }

  router.isReady().then(() => countPage(router.currentRoute.value.path))
  router.afterEach((to) => void countPage(to.path))
}

/** Reaching the end sooner than this is scrolling, not reading. */
const MIN_READING_MS = 30_000

/**
 * Count an entry as read, once, when its end has been on screen and at least
 * MIN_READING_MS have passed since it was opened.
 */
export function useReadToEnd(body: Ref<HTMLElement | null>, slug: Ref<string>): void {
  let openedAt = 0
  let done = false
  let timer: number | undefined

  const check = () => {
    if (done || !body.value) return
    if (body.value.getBoundingClientRect().bottom > window.innerHeight) return
    done = true
    const params = { slug: slug.value }
    timer = window.setTimeout(() => send('read_complete', params), openedAt + MIN_READING_MS - Date.now())
  }
  const restart = () => {
    window.clearTimeout(timer)
    openedAt = Date.now()
    done = false
  }

  onMounted(() => {
    restart()
    window.addEventListener('scroll', check, { passive: true })
  })
  onBeforeUnmount(() => {
    window.clearTimeout(timer)
    window.removeEventListener('scroll', check)
  })
  watch(slug, restart)
}
