import { createRouter, createWebHistory } from 'vue-router'
import BreadcrumbTrail from '../BreadcrumbTrail.vue'

// Il valore di questo componente non è come appare, è il contratto che espone:
// un <nav> etichettato, una lista ordinata, link veri per gli antenati e
// aria-current sulla pagina corrente. Google e gli screen reader leggono
// esattamente questo, e il JSON-LD in useStructuredData ci si deve allineare.
// I test stanno qui perché il passaggio alle primitive shadcn-vue ha cambiato
// l'implementazione: il contratto deve restare invariato.

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: { template: '<div />' } },
    { path: '/blog', component: { template: '<div />' } },
    { path: '/blog/:slug', component: { template: '<div />' } },
  ],
})

const items = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'Un titolo lungo come una frase intera', path: '/blog/un-post' },
]

describe('BreadcrumbTrail', () => {
  beforeEach(() => {
    cy.mount(BreadcrumbTrail, { props: { items }, global: { plugins: [router] } })
  })

  it('renders a labelled nav wrapping an ordered list', () => {
    cy.get('nav[aria-label="Breadcrumb"]').should('exist').find('ol').should('exist')
  })

  it('renders every ancestor as a real anchor with an href', () => {
    cy.get('nav[aria-label="Breadcrumb"] a').should('have.length', 2)
    cy.get('nav[aria-label="Breadcrumb"] a').eq(0).should('have.attr', 'href', '/')
    cy.get('nav[aria-label="Breadcrumb"] a').eq(1).should('have.attr', 'href', '/blog')
  })

  it('renders the current page as text with aria-current, not as a link', () => {
    cy.get('[aria-current="page"]')
      .should('have.length', 1)
      .should('not.match', 'a')
      .should('contain.text', 'Un titolo lungo come una frase intera')
  })

  it('marks the separators as decorative', () => {
    cy.get('nav[aria-label="Breadcrumb"] [aria-hidden="true"]').should('have.length', 2)
  })
})
