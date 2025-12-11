class Home {
  get appLogo() { return cy.get('.app_logo') }
  get menuButton() { return cy.get('#react-burger-menu-btn') }
  get logoutLink() { return cy.get('#logout_sidebar_link') }

  // Action: verify logo
  verifyLogo() {
    this.appLogo.should('have.text', 'Swag Labs')
  }

  // Action: logout
  logout() {
    this.menuButton.click()
    this.logoutLink.click()
  }
}

export default Home