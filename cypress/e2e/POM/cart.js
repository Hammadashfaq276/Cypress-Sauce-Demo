class CartPage {
 get checkoutButton() { return cy.get('#checkout') }

  removeItemByIndex(index) {
    cy.get('.cart_item').eq(index).within(() => {
      cy.contains('Remove').click()
    })
  }

  verifyCartBadge(count) {
    cy.get('.shopping_cart_badge').should('have.text', count)
  }

  verifyCartItems(count) {
    cy.get('.cart_item').should('have.length', count)
  }
clickCheckout() {
    this.checkoutButton
      .should('be.visible')      // wait until button is visible
      .and('not.be.disabled')    // ensure button is clickable
      .click()                   // click the button
  }

}

export default CartPage
