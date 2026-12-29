// Thin typed wrapper over gtag.js (Google Analytics 4). The tag is *not* in
// index.html: startAnalytics() adds it, and only useConsent calls that, once the
// visitor accepts. Until then, and for anyone who refuses, nothing is requested
// from Google and every helper here is a silent no-op, so call sites never need
// a guard. The same goes for the vite-ssg prerender pass, which has no `window`.

const MEASUREMENT_ID = 'G-7NJFPWY2XD'

/** Load gtag.js. Call only after consent; calling it twice does nothing. */
export function startAnalytics(): void {
  if (typeof window === 'undefined' || window.gtag) return
  const layer = (window.dataLayer ??= [])
  // gtag.js reads the `arguments` object itself, so a rest array won't do.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments)
  }
  // Consent has been given for analytics. The site runs no ads, so those stay off.
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  // No automatic page_view: this is a client-routed SPA, so every view is sent
  // from the router hook in main.ts (and from useConsent for the current page).
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
  document.head.append(script)
}

/**
 * Every custom event the site sends. Keeping it a union means a typo fails
 * `npm run type-check` instead of silently creating a junk event in GA4.
 */
export type AnalyticsEvent =
  | 'page_view'
  | 'outbound_click'
  | 'contact_click'
  | 'cta_click'
  | 'nav_click'
  | 'blog_post_click'
  | 'language_switch'
  | 'page_not_found'
  | 'scroll_depth'
  | 'read_complete'

export type AnalyticsParams = Record<string, string | number | boolean>

function gtag(): ((...args: unknown[]) => void) | undefined {
  if (typeof window === 'undefined') return undefined
  return typeof window.gtag === 'function' ? window.gtag : undefined
}

export function track(name: AnalyticsEvent, params: AnalyticsParams = {}): void {
  gtag()?.('event', name, params)
}

/**
 * Manual page_view — `send_page_view: false` in the gtag config means GA4 never
 * sends one on its own, so this is the single source of pageviews (initial load
 * included). Called from the router hook in main.ts.
 */
export function trackPageView(path: string, title: string): void {
  gtag()?.('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: typeof window !== 'undefined' ? window.location.href : path,
  })
}

/**
 * Click on a link leaving the site. `context` says *where* on the site it was
 * (work_page, footer_social, post_body, …) — that's the part
 * worth segmenting on, so register it as a custom dimension in GA4.
 */
export function trackOutbound(url: string, label: string, context: string): void {
  track('outbound_click', {
    link_url: url,
    link_domain: hostnameOf(url),
    link_label: label,
    context,
  })
}

function hostnameOf(url: string): string {
  try {
    // Relative URLs would throw without a base; they're not outbound anyway, so
    // the base only exists to keep this total.
    return new URL(url, typeof window !== 'undefined' ? window.location.href : 'https://andreagalliani.com')
      .hostname
  } catch {
    return ''
  }
}
