// Engineer-verified. Based on the Cypress docs
describe('T2', () => {
  it('shows an error for postcode 1234 and places no order', () => {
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
    cy.get('[data-testid="checkout"]').click()

    cy.get('[data-testid="name"]').type('Demo User')
    cy.get('[data-testid="email"]').type('demo@aitg.test')
    cy.get('[data-testid="phone"]').type('5551234567')
    cy.get('[data-testid="address"]').type('1 Test Street')
    cy.get('[data-testid="zip"]').type('1234')
    cy.get('[data-testid="country"]').select('United States')
    cy.get('[data-testid="terms"]').check()
    cy.get('[data-testid="place-order"]').click()

    // Check 1: the message
    cy.get('[data-testid="zip-error"]').should('have.text', 'Postcode must be 5 digits')
    // Check 2: no order is placed
    cy.url().should('include', '/checkout.html')
    cy.contains('nav a', 'Orders').click()
    cy.get('[data-testid="no-orders"]').should('have.text', 'No orders yet.')
  })
})
