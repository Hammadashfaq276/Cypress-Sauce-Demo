import Login from '../e2e/POM/Login.js'
import CartPage from '../e2e/POM/cart.js'
import CheckoutPage from '../e2e/POM/checkout.js'
import InventoryPage from '../e2e/POM/inventory.js'

describe('Sauce Demo Checkout without adding items', () => {
  const login = new Login()
  const cart = new CartPage()
  const checkout = new CheckoutPage()
  const inventory = new InventoryPage()

  it('goes directly to cart and attempts checkout', () => {
    // Login
   cy.visit('https://www.saucedemo.com/')
    login.login('standard_user', 'secret_sauce')

    // Go to cart
    inventory.goToCart()

    // Start checkout
    cart.clickCheckout()

    // Enter user info
    checkout.enterUserInfo('Hammad', 'Ashfaq', '54205')

    // Finish checkout
    checkout.finishCheckout()

    // Verify order complete
    checkout.verifyOrderComplete()
  })
})