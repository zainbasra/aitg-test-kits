// Engineer-verified. Based on the Cypress docs (built-in cy.intercept)
describe('Extra', () => {
  it('the product API request succeeds', () => {
    cy.intercept('GET', '**/api/*products*').as('products')
    cy.visit(`${Cypress.expose('startPage')}.html`)
    cy.wait('@products').its('response.statusCode').should('eq', 200)
  })
})
