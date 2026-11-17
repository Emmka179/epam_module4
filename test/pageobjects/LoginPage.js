/**
 * Login Page Object - SauceDemo
 * Демонстрирует использование WDIO команд: $, $$, click, setValue, addValue,
 * isDisplayed, isExisting, waitForDisplayed, waitForExist
 */

class LoginPage {
  // Селекторы
  get usernameInput() { return $('#user-name'); }
  get passwordInput() { return $('#password'); }
  get loginButton() { return $('#login-button'); }
  get errorMessage() { return $('[data-test="error"]'); }
  get loginContainer() { return $('.login_container'); }
  get credentialList() { return $$('#login_credentials li'); }

  // URL
  get url() { return '/'; }

  // Действия
  async open() {
    await browser.url(this.url);
    await this.loginContainer.waitForDisplayed({ timeout: 5000 });
  }

  async login(username, password) {
    await this.usernameInput.waitForDisplayed({ timeout: 5000 });
    await this.usernameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.loginButton.click();
  }

  // Демонстрация addValue (добавление к существующему значению)
  async appendToUsername(text) {
    await this.usernameInput.addValue(text);
  }

  // Демонстрация getAttribute / getProperty
  async getUsernameInputType() {
    return await this.usernameInput.getAttribute('type');
  }

  async getUsernameInputValue() {
    return await this.usernameInput.getProperty('value');
  }

  // Демонстрация waitForExist / waitForDisplayed
  async waitForErrorMessage() {
    await this.errorMessage.waitForExist({ timeout: 5000 });
    await this.errorMessage.waitForDisplayed({ timeout: 5000 });
  }

  // Проверки
  async isLoginButtonDisplayed() {
    return await this.loginButton.isDisplayed();
  }

  async isErrorMessageExisting() {
    return await this.errorMessage.isExisting();
  }

  // Демонстрация execute / executeAsync
  async getPageTitleViaExecute() {
    return await browser.execute(() => document.title);
  }

  // Демонстрация cookie работы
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

  // Демонстрация Local/Session Storage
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

  // Демонстрация Actions (drag, hover, etc.)
  async hoverLoginButton() {
    await this.loginButton.moveTo();
  }

  // Демонстрация executeAsync
  async getPageLoadTimeAsync() {
    return await browser.executeAsync((done) => {
      const timing = window.performance.timing;
      done(timing.loadEventEnd - timing.navigationStart);
    });
  }
}

module.exports = new LoginPage();
