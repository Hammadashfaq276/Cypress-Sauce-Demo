import Login from '../e2e/POM/Login.js'
import InventoryPage from '../e2e/POM/inventory.js'
import CartPage from '../e2e/POM/cart.js'

describe('Sauce Demo Add and Remove Items', () => {
  const login = new Login()
  const inventoryPage = new InventoryPage()
  const cartPage = new CartPage()

  it('adds 2 items, continues shopping, adds 2 more, then removes 1', () => {
    // Login
    cy.visit('https://www.saucedemo.com/')
    login.login('standard_user', 'secret_sauce')
   
    inventoryPage.verifyPage()

    // Add first 2 items
    inventoryPage.addItemByIndex(0)
    inventoryPage.addItemByIndex(1)

    // Go to cart
    inventoryPage.goToCart()

    // Continue shopping
    inventoryPage.continueShopping()

    // Add next 2 items
    inventoryPage.addItemByIndex(2)
    inventoryPage.addItemByIndex(3)

    // Go to cart
    inventoryPage.goToCart()

    // Remove first item
    cartPage.removeItemByIndex(0)

    // Verify cart badge and item count
    cartPage.verifyCartBadge('3')
    cartPage.verifyCartItems(3)
  })
})
