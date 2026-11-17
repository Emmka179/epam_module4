// Login Page Object - PracticeSoftwareTesting

class LoginPage {
  // Селекторы
  get emailInput() { return $('[data-test="email"]'); } 
  get passwordInput() { return $('[data-test="password"]'); } 
  get loginButton() { return $('[data-test="login-submit"]'); } // input[type="submit"]
  get emailErrorMessage() { return $('[data-test="email-error"]'); } // Email format error
  get loginErrorMessage() { return $('[data-test="login-error"]'); } // Invalid credentials error
  get loginContainer() { return $('form'); } // Form is the container
  get registerLink() { return $('a[href="/auth/register"]'); }

  // URL
  get url() { return '/auth/login'; }

  // Действия
  async open() {
    await browser.url(this.url);
    await this.loginContainer.waitForDisplayed({ timeout: 10000 });
  }

  async login(email, password) {
    await this.emailInput.waitForDisplayed({ timeout: 5000 });
    await this.emailInput.setValue(email);
    await this.passwordInput.setValue(password);
    await this.loginButton.click();
  }

  // Демонстрация addValue
  async appendToEmail(text) {
    await this.emailInput.addValue(text);
  }

  // Демонстрация getAttribute / getProperty
  async getEmailInputType() {
    return await this.emailInput.getAttribute('type');
  }

  async getEmailInputValue() {
    return await this.emailInput.getProperty('value');
  }

  // Демонстрация waitForExist / waitForDisplayed
  async waitForErrorMessage() {
    // Ждем появления любого из сообщений об ошибке
    await browser.waitUntil(
      async () => await this.emailErrorMessage.isDisplayed() || await this.loginErrorMessage.isDisplayed(),
      { timeout: 5000, timeoutMsg: 'No error message displayed' }
    );
  }

  // Проверки
  async isLoginButtonDisplayed() {
    return await this.loginButton.isDisplayed();
  }

  async isErrorMessageExisting() {
    return await this.emailErrorMessage.isExisting() || await this.loginErrorMessage.isExisting();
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

  // Демонстрация Actions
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

  // Переход на регистрацию
  async goToRegister() {
    await this.registerLink.click();
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/auth/register'),
      { timeout: 5000 }
    );
  }
}

module.exports = new LoginPage();