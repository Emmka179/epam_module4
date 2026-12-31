const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor() {
    super('/auth/login');
  }

  get emailInput() { return $('[data-test="email"]'); }
  get passwordInput() { return $('[data-test="password"]'); }
  get loginButton() { return $('[data-test="login-submit"]'); }

  async login(email, password) {
    await this.waitForElement(this.emailInput);
    await this.emailInput.setValue(email);
    await this.passwordInput.setValue(password);
    await this.loginButton.click();
    await this.header.waitForUserMenu();
  }

  async loginAsValidUser() {
    await this.open();
    await this.login(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
  }
}

module.exports = new LoginPage();
