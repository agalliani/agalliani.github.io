// Everything the site measures, in one module. It sends plain counts to
// GoatCounter (https://www.goatcounter.com/help/pixel): no cookies, nothing
// stored in the browser, no third-party script, hence no consent banner.
//
// Pages are counted by address, so /en/... already says which language was read.
// The rest are events, named so that they sort together in the dashboard:
//
//   home/<id>         a piece of work was picked from the home page
//   lavoro/<id>       a link of a piece of work was opened
//   letto/<slug>      a logbook entry was read to the end
//   contatto/<what>   LinkedIn or the CV was opened
//   esterno/<host>    any other link that leaves the site
//
// Components don't call anything when a link is clicked: one listener covers
// them all, and gives each click exactly one name. To tie links to a piece of
// work, put `data-work="<id>"` on the element around them.

import { nextTick, onBeforeUnmount, onMounted, watch, type Ref } from 'vue'
import type { Router } from 'vue-router'
import { PROFILES } from '@/site/links'
import { COUNTED_HOSTS, GOATCOUNTER_CODE } from '@/site/tracking'

function send(params: Record<string, string>): void {
  if (!GOATCOUNTER_CODE || !COUNTED_HOSTS.includes(window.location.hostname)) return
  const query = new URLSearchParams({
    ...params,
    s: String(window.screen.width),
    rnd: Math.random().toString(36).slice(2, 7),
  })
  const url = `https://${GOATCOUNTER_CODE}.goatcounter.com/count?${query}`
  // A beacon survives the page being left, which is when most clicks happen.
  if (!navigator.sendBeacon?.(url)) new Image().src = url
}

const sendEvent = (name: string) => send({ p: name, t: name, e: 'true' })

/** The one name a clicked link is counted under, or null for one that isn't counted. */
function nameOf(link: HTMLAnchorElement): string | null {
  const isLink = (address: string) => link.href === new URL(address, window.location.href).href
  if (isLink(PROFILES.linkedin)) return 'contatto/linkedin'
  if (isLink(PROFILES.cv)) return 'contatto/cv'
  if (!/^https?:$/.test(link.protocol)) return null
  const work = link.closest<HTMLElement>('[data-work]')?.dataset.work
  if (link.host === window.location.host) return work ? `home/${work}` : null
  return work ? `lavoro/${work}` : `esterno/${link.hostname.replace(/^www\./, '')}`
}

function onClick(e: MouseEvent): void {
  // auxclick also fires for the right button, which opens a menu, not the link.
  if (e.type === 'auxclick' && e.button !== 1) return
  const link = (e.target as Element | null)?.closest?.('a')
  const name = link && nameOf(link)
  if (name) sendEvent(name)
}

/** Count pages and link clicks. Called once from main.ts, client only. */
export function startTracking(router: Router): void {
  document.addEventListener('click', onClick, true)
  document.addEventListener('auxclick', onClick, true)

  let last = ''
  const countPage = async (path: string) => {
    // Also skips jumps to an anchor (#contact) inside the same page.
    if (path === last) return
    const landing = last === ''
    last = path
    // unhead writes document.title in a timer it sets once the new view has
    // rendered; a timer queued after that one reads the right title.
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve))
    // Only the landing page has a source: later ones were reached from the site.
    send({
      p: path,
      t: document.title,
      ...(landing && { r: document.referrer, q: window.location.search }),
    })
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
    const name = `letto/${slug.value}`
    timer = window.setTimeout(() => sendEvent(name), openedAt + MIN_READING_MS - Date.now())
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
