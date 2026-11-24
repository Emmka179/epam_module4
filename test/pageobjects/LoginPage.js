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
  get loginContainer() { return $('[data-test="login-form"]'); }
  get registerLink() { return $('[data-test="register-link"]'); }

  async open() {
    await super.open();
    await this.waitForElement(this.loginContainer);
  }

  async enterEmail(email) {
    await this.waitForElement(this.emailInput);
    await this.emailInput.setValue(email);
  }

  async enterPassword(password) {
    await this.passwordInput.setValue(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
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

  async getEmailInputValue() {
    return await this.emailInput.getProperty('value');
  }

  async isLoginButtonDisplayed() {
    return await this.isElementDisplayed(this.loginButton);
  }

  async isErrorMessageExisting() {
    return await this.isElementExisting(this.emailErrorMessage) || await this.isElementExisting(this.loginErrorMessage);
  }

  async getPageTitle() {
    return await browser.getTitle();
  }

  async setTestCookie(name, value) {
    await browser.setCookies([{ name, value }]);
  }

  async getTestCookie(name) {
    const cookies = await browser.getCookies();
    return cookies.find(c => c.name === name);
  }

  async deleteTestCookie(name) {
    await browser.deleteCookies(name);
  }

  async setLocalStorage(key, value) {
    await browser.execute((k, v) => localStorage.setItem(k, v), key, value);
  }

  async getLocalStorage(key) {
    return await browser.execute((k) => localStorage.getItem(k), key);
  }

  async setSessionStorage(key, value) {
    await browser.execute((k, v) => sessionStorage.setItem(k, v), key, value);
  }

  async getSessionStorage(key) {
    return await browser.execute((k) => sessionStorage.getItem(k), key);
  }
}

module.exports = new LoginPage();