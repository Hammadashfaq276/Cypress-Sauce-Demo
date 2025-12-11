class CheckoutPage {
  get firstName() { return cy.get('#first-name') }
  get lastName() { return cy.get('#last-name') }
  get postalCode() { return cy.get('#postal-code') }
  get continueButton() { return cy.get('#continue') }
  get finishButton() { return cy.get('#finish') }

  enterUserInfo(first, last, postal) {
    this.firstName.should('be.visible').type(first)
    this.lastName.type(last)
    this.postalCode.type(postal)
    this.continueButton.should('be.visible').click()
  }

  finishCheckout() {
    this.finishButton.should('be.visible').click()
  }

  verifyOrderComplete() {
    cy.contains(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
    ).should('be.visible')
  }
}

export default CheckoutPage
