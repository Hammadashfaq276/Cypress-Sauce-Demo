class InventoryPage {
  verifyPage() {
    cy.url().should('include', '/inventory.html')
  }

  addItemByIndex(index) {
    cy.get('.inventory_item').eq(index).within(() => {
      cy.contains('Add to cart').click()
    })
  }

  goToCart() {
    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart.html')
  }

  continueShopping() {
    cy.get('#continue-shopping').click()
    this.verifyPage()
  }
}

export default InventoryPage
