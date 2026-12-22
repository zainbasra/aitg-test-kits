// Engineer-verified. Based on the Cypress docs (cy.get on data-* attributes, else cy.contains)
describe('T1', () => {
  it('logs in, buys the Mechanical keyboard and gets an order number', () => {
    cy.visit(`${Cypress.expose('startPage')}.html`)

    cy.contains('a', 'Log in').click()
    cy.get('[data-testid="email"]').type('demo@aitg.test')
    cy.get('[data-testid="password"]').type('Demo123!')
    cy.get('[data-testid="login-button"]').click()
    cy.contains('Demo User').should('be.visible')

    cy.contains('[data-testid="product-card"]', 'Mechanical keyboard')
      .find('[data-testid="add-to-cart"]')
      .click()

    cy.contains('nav a', 'Cart').click()
    cy.get('[data-testid="cart-row"]').should('contain', 'Mechanical keyboard')
    cy.get('[data-testid="total"]').should('have.text', '$56.00')
    cy.get('[data-testid="checkout"]').click()

    cy.get('[data-testid="name"]').type('Demo User')
    cy.get('[data-testid="email"]').type('demo@aitg.test')
    cy.get('[data-testid="phone"]').type('5551234567')
    cy.get('[data-testid="address"]').type('1 Test Street')
    cy.get('[data-testid="zip"]').type('12345')
    cy.get('[data-testid="country"]').select('United States')
    cy.get('[data-testid="terms"]').check()
    cy.get('[data-testid="place-order"]').click()

    cy.get('[data-testid="confirmation-title"]').should('be.visible')
    cy.get('[data-testid="order-id"]').invoke('text').should('match', /\S+/)
  })
})
