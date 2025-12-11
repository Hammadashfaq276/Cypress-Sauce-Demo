import Login from '../e2e/POM/Login.js'
import Home from '../e2e/POM/Home.js'

describe('Sauce Demo Login and Logout POM Test', () => {
  const login = new Login()
  const home = new Home()

  it('should login and logout successfully', () => {
    // Visit login page
    cy.visit('https://www.saucedemo.com/')

    // Login
    login.login('standard_user', 'secret_sauce')

    // Verify home page
    cy.url().should('include', '/inventory.html')
    home.verifyLogo()

    // Logout
    home.logout()
  })
})

it('1', function() {});