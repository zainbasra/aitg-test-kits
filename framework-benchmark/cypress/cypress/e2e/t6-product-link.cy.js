// Engineer-verified. Based on the Cypress docs
describe('T6', () => {
  it('opens the Mechanical keyboard page with its name and $49.00 price', () => {
    cy.visit(`${Cypress.expose('startPage')}.html`)
    cy.contains('[data-testid="product-link"]', 'Mechanical keyboard').click()
    cy.get('[data-testid="product-name"]').should('have.text', 'Mechanical keyboard')
    cy.get('[data-testid="price"]').should('have.text', '$49.00')
  })
})
