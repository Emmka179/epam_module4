const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor() {
    super('/auth/login');
  }

  get emailInput() { return $('[data-test="email"]'); }
  get passwordInput() { return $('[data-test="password"]'); }
  get loginButton() { return $('[data-test="login-submit"]'); }
  get emailErrorMessage() { return $('[data-test="email-error"]'); }
  get loginErrorMessage() { return $('[data-test="login-error"]'); }

  async getErrorMessageText() {
    if (await this.emailErrorMessage.isDisplayed()) {
      return await this.emailErrorMessage.getText();
    }
    return await this.loginErrorMessage.getText();
  }

  get loginContainer() { return $('[data-test="login-form"]'); }
  get registerLink() { return $('[data-test="register-link"]'); }

  async open() {
    await super.open();
    await this.waitForElement(this.loginContainer);
  }

  async login(email, password) {
    await this.waitForElement(this.emailInput);
    await this.emailInput.setValue(email);
  }

  async enterPassword(password) {
    await this.passwordInput.setValue(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
    await browser.waitUntil(
      async () => await this.emailErrorMessage.isDisplayed() || await this.loginErrorMessage.isDisplayed(),
      { timeout: 5000 }
    );
  }

  async goToRegister() {
    await this.registerLink.click();
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/auth/register'),
      { timeout: 5000 }
    );
  }

  async getEmailInputType() {
    return await this.emailInput.getAttribute('type');
  }
}

module.exports = new LoginPage();