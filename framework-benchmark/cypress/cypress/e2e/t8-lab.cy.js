// Engineer-verified. Based on the Cypress docs. One test per item, so each item gets its own result.
describe('T8', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.expose('startPage')}.html`)
    cy.contains('nav a', 'Test lab').click()
  })

  it('T8.1 late message', () => {
    cy.get('[data-testid="start-load"]').click()
    cy.get('[data-testid="late-message"]').should('have.text', 'Hello from the server!')
  })

  it('T8.2 in-page dialog', () => {
    cy.get('[data-testid="open-modal"]').click()
    cy.get('[data-testid="modal-confirm"]').click()
    cy.get('[data-testid="modal-result"]').should('have.text', 'Item deleted')
  })

  // Same-origin iframe, with the core-command pattern from the Cypress FAQ (no plugin)
  it('T8.3 iframe form', () => {
    cy.get('[data-testid="frame"]')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap)
      .within(() => {
        cy.get('[data-testid="frame-email"]').type('demo@aitg.test')
        cy.get('[data-testid="frame-submit"]').click()
        cy.get('[data-testid="frame-message"]').should('contain', 'Thanks!')
      })
  })

  it('T8.4 shadow-DOM button', () => {
    cy.get('aitg-rating').shadow().find('[data-testid="rate-up"]').click()
    cy.get('aitg-rating').shadow().find('[data-testid="rating"]').should('have.text', '1 like')
  })

  // Cypress cannot drive a second tab without the @cypress/puppeteer plugin. This is the
  // workaround from the Cypress FAQ: it checks the link and opens it in the same tab.
  it('T8.5 new-tab link (same-tab workaround, no new tab is tested)', () => {
    cy.get('[data-testid="help-link"]').should('have.attr', 'target', '_blank')
    cy.get('[data-testid="help-link"]').invoke('removeAttr', 'target').click()
    cy.url().should('include', 'help.html')
    cy.get('h1').should('be.visible')
  })

  it('T8.6 file picker', () => {
    cy.get('[data-testid="file-input"]').selectFile('cypress/fixtures/sample.txt')
    cy.get('[data-testid="file-name"]').should('contain', 'sample.txt')
  })
})
