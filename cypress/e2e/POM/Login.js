class Login {
  // Page Factory style: getter methods for elements
  get username() { return cy.get('#user-name') }
  get password() { return cy.get('#password') }
  get loginButton() { return cy.get('#login-button') }

  // Actions
  login(user, pass) {
    this.username.type(user)
    this.password.type(pass)
    this.loginButton.click()
  }
}

export default Login