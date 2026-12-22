// Engineer-verified. Based on the Cypress docs
describe('T6', () => {
  it('ships 4 Wireless mice ($100.00) free', () => {
    cy.visit(`${Cypress.expose('startPage')}.html`)
    cy.contains('[data-testid="product-card"]', 'Wireless mouse')
      .find('[data-testid="add-to-cart"]')
      .click()
    cy.contains('nav a', 'Cart').click()
    cy.get('[data-testid="qty"]').type('{selectall}4{enter}')
    cy.get('[data-testid="subtotal"]').should('have.text', '$100.00')
    cy.get('[data-testid="shipping"]').should('have.text', 'Free')
    cy.get('[data-testid="total"]').should('have.text', '$100.00')
  })
})
