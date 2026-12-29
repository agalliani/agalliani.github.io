// The English tree is only worth having if it is *served* as English: a crawler
// reads the raw response and never runs the app. These specs use cy.request so
// they assert the prerendered HTML on disk, not the hydrated DOM — the one thing
// cy.visit could never tell apart.

const SITE = 'https://andreagalliani.com'

const pairs = [
  { it: '/', en: '/en' },
  { it: '/lavori', en: '/en/work' },
  { it: '/hab', en: '/en/hab' },
  {
    // Localized slugs: the English URL is a real English slug, not the
    // Italian one wearing an /en prefix — see LocalizedBlogPost.langPaths.
    it: '/hab/mandare-un-pezzo-di-me-in-stratosfera',
    en: '/en/hab/send-a-piece-of-myself-to-the-stratosphere',
  },
]

describe('prerendered language trees', () => {
  pairs.forEach(({ it: itPath, en: enPath }) => {
    it(`serves ${enPath} as English HTML with reciprocal hreflang`, () => {
      cy.request(enPath).its('body').then((html: string) => {
        expect(html, 'html lang').to.contain('<html lang="en"')
        expect(html, 'self-referencing canonical').to.contain(
          `<link rel="canonical" href="${SITE}${enPath}">`,
        )
        expect(html, 'alternate it').to.contain(`hreflang="it" href="${SITE}${itPath}"`)
        expect(html, 'alternate en').to.contain(`hreflang="en" href="${SITE}${enPath}"`)
        expect(html, 'x-default points at Italian').to.contain(
          `hreflang="x-default" href="${SITE}${itPath}"`,
        )
      })
    })

    it(`serves ${itPath} as Italian HTML`, () => {
      cy.request(itPath).its('body').then((html: string) => {
        expect(html, 'html lang').to.contain('<html lang="it"')
        expect(html, 'self-referencing canonical').to.contain(
          `<link rel="canonical" href="${SITE}${itPath}">`,
        )
      })
    })
  })

  it('translates the post body, not just the chrome', () => {
    cy.request('/en/hab/send-a-piece-of-myself-to-the-stratosphere')
      .its('body')
      .should('contain', 'In third grade I wrote')
    cy.request('/hab/mandare-un-pezzo-di-me-in-stratosfera')
      .its('body')
      .should('contain', 'In terza elementare')
  })

  it('keeps navigation inside the language tree', () => {
    cy.visit('/en')
    cy.get('nav a[href="/en/hab"]').click()
    cy.location('pathname').should('eq', '/en/hab')
    cy.contains('a', 'I want to send a piece of myself to the stratosphere').click()
    cy.location('pathname').should('eq', '/en/hab/send-a-piece-of-myself-to-the-stratosphere')
  })

  // The regression this guards: the header's language switch used to build the
  // other tree's URL by swapping the /en prefix on the current path. That is
  // right for every page except a post with a localized slug, where it pointed
  // at /en/<italian-slug> (prerendered for no post) and, coming back, at
  // /hab/<english-slug> — a URL that matches nothing and 404s. The switch must
  // read the post's real URL per language (langPaths), so assert the href in
  // the *prerendered* HTML: that is the link a crawler follows to discover the
  // English post at all.
  it('links a post to its counterpart in the other language, localized slug and all', () => {
    pairs
      .filter(({ it: itPath }) => itPath.startsWith('/hab/'))
      .forEach(({ it: itPath, en: enPath }) => {
        cy.request(itPath).its('body').should('contain', `href="${enPath}"`)
        cy.request(enPath).its('body').should('contain', `href="${itPath}"`)
      })
  })

  it('follows the language switch from an Italian post to the English one', () => {
    cy.visit('/hab/mandare-un-pezzo-di-me-in-stratosfera')
    cy.get('nav a[hreflang="en"]').click()
    cy.location('pathname').should('eq', '/en/hab/send-a-piece-of-myself-to-the-stratosphere')
    cy.get('nav a[hreflang="it"]').click()
    cy.location('pathname').should('eq', '/hab/mandare-un-pezzo-di-me-in-stratosfera')
  })

  // The 301s live in vercel.json, which `vite preview` doesn't emulate: `npm run
  // check` verifies they are all listed. This covers the router's own fallback,
  // for returning visitors whose service worker opens an old address offline.
  it('sends old addresses to the new ones', () => {
    cy.visit('/blog')
    cy.location('pathname').should('eq', '/hab')
    cy.visit('/en/projects')
    cy.location('pathname').should('eq', '/en/work')
    cy.visit('/blog/mandare-un-pezzo-di-me-in-stratosfera')
    cy.location('pathname').should('eq', '/hab/mandare-un-pezzo-di-me-in-stratosfera')
  })

  it('lists both languages in the sitemap', () => {
    cy.request('/sitemap.xml').its('body').then((xml: string) => {
      expect(xml).to.contain(`<loc>${SITE}/en/hab</loc>`)
      expect(xml).to.contain(`<loc>${SITE}/hab</loc>`)
      expect(xml).to.contain('xmlns:xhtml')
    })
  })
})
