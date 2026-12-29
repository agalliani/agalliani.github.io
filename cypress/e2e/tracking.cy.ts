/// <reference types="cypress" />

// Counting only happens on the production host, so what can be checked here is
// the promise made to visitors: no banner, no cookies, no third-party tags.
describe('tracking', () => {
  it('asks for nothing and leaves nothing behind', () => {
    cy.visit('/')
    cy.get('main').should('be.visible')
    cy.contains('button', /Accetta|Rifiuta/).should('not.exist')
    cy.getAllCookies().should('be.empty')
    cy.window().then((win) => {
      const outside = win.performance
        .getEntriesByType('resource')
        .map((r) => new URL(r.name).host)
        .filter((host) => host !== win.location.host)
      expect(outside).to.deep.equal([])
    })
  })
})
