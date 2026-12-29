/// <reference types="cypress" />

// Google Analytics and Clarity are only loaded on the production host, so what
// can be checked here is the question itself, and that nothing leaves the site.
const outsideHosts = (win: Cypress.AUTWindow) =>
  win.performance
    .getEntriesByType('resource')
    .map((r) => new URL(r.name).host)
    .filter((host) => host !== win.location.host)

describe('tracking consent', () => {
  for (const [button, stored] of [
    ['Accetta', 'granted'],
    ['Rifiuta', 'denied'],
  ]) {
    it(`remembers "${button}" and lets the visitor change it`, () => {
      cy.visit('/')
      cy.contains('button', button).should('be.visible')
      cy.window().then((win) => expect(outsideHosts(win)).to.deep.equal([]))
      cy.contains('button', button).click()
      cy.contains('button', button).should('not.exist')
      cy.window().then((win) => expect(win.localStorage.getItem('ag-consent')).to.eq(stored))

      cy.reload()
      cy.get('main').should('be.visible')
      cy.contains('button', button).should('not.exist')
      cy.contains('button', 'Preferenze sui cookie').click()
      cy.contains('button', button).should('be.visible')
    })
  }
})
