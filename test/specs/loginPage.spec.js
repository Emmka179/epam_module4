/**
 * Login Page Tests - Module 4
 * Scenario 1: Successful user authentication (with registration)
 * Target: https://practicesoftwaretesting.com/
 */

require('dotenv').config({ path: './test/.env' });

const LoginPage = require('../pageobjects/LoginPage');
const ProductLinePage = require('../pageobjects/ProductLinePage');
const testUsers = require('../testdata/users.json');

describe('Feature: Authentication Management', () => {

  beforeEach(async () => {
    await LoginPage.open();
  });

  describe('Scenario: User registration and successful login', () => {

    it('should display the header on the login page', async () => {
      const isLogoDisplayed = await LoginPage.header.isLogoDisplayed();
      assert.isTrue(isLogoDisplayed);
    });

    it('should display the login button in the header', async () => {
      const isLoginButtonDisplayed = await LoginPage.header.isLoginButtonDisplayed();
      assert.isTrue(isLoginButtonDisplayed);
    });

    it('should display the contact link in the header', async () => {
      const isContactDisplayed = await LoginPage.header.isContactLinkDisplayed();
      assert.isTrue(isContactDisplayed);
    });

    it('should navigate to registration page', async () => {
      await LoginPage.goToRegister();
      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/auth/register'),
        { timeout: 5000 }
      );
      const registerUrl = await browser.getUrl();
      assert.include(registerUrl, '/auth/register');
    });

    it('should verify login form elements exist and are visible', async () => {
      // Check existence of elements - using should
      (await LoginPage.emailInput.isExisting()).should.be.true;
      (await LoginPage.passwordInput.isExisting()).should.be.true;
      (await LoginPage.loginButton.isExisting()).should.be.true;
      (await LoginPage.registerLink.isExisting()).should.be.true;

      // Check visibility
      (await LoginPage.emailInput.isDisplayed()).should.be.true;
      (await LoginPage.passwordInput.isDisplayed()).should.be.true;
      (await LoginPage.loginButton.isDisplayed()).should.be.true;

      // Check attributes
      const emailType = await LoginPage.getEmailInputType();
      emailType.should.equal('email');

      // Check placeholders
      const emailPlaceholder = await LoginPage.emailInput.getAttribute('placeholder');
      emailPlaceholder.should.equal('Your email');

      const passwordPlaceholder = await LoginPage.passwordInput.getAttribute('placeholder');
      passwordPlaceholder.should.equal('Your password');

      // Check button text
      const buttonText = await LoginPage.loginButton.getAttribute('value');
      buttonText.should.equal('Login');
    });

    it('should demonstrate cookie and storage operations', async () => {
      // Cookies - using expect
      await LoginPage.setTestCookie('test_cookie', 'test_value');
      const cookie = await LoginPage.getTestCookie('test_cookie');
      expect(cookie).to.exist;
      expect(cookie.value).to.equal('test_value');

      await LoginPage.deleteTestCookie('test_cookie');
      const deletedCookie = await LoginPage.getTestCookie('test_cookie');
      expect(deletedCookie).to.be.undefined;

      // LocalStorage
      await LoginPage.setLocalStorage('test_key', 'local_value');
      const localValue = await LoginPage.getLocalStorage('test_key');
      expect(localValue).to.equal('local_value');

      // SessionStorage
      await LoginPage.setSessionStorage('session_key', 'session_value');
      const sessionValue = await LoginPage.getSessionStorage('session_key');
      expect(sessionValue).to.equal('session_value');

      // Cleanup
      await browser.execute(() => localStorage.clear());
      await browser.execute(() => sessionStorage.clear());
    });

    it('should demonstrate WDIO commands: click, setValue, addValue, waitForDisplayed', async () => {
      // addValue
      await LoginPage.emailInput.setValue('test');
      await LoginPage.emailInput.addValue('@example.com');
      const emailValue = await LoginPage.getEmailInputValue();
      assert.equal(emailValue, 'test@example.com');

      // waitForDisplayed / waitForExist
      await LoginPage.loginButton.waitForDisplayed({ timeout: 3000 });
      await LoginPage.loginButton.waitForExist({ timeout: 3000 });

      // isDisplayed / isExisting
      const isBtnDisplayed = await LoginPage.isLoginButtonDisplayed();
      assert.isTrue(isBtnDisplayed);

      const isErrorExisting = await LoginPage.isErrorMessageExisting();
      assert.isFalse(isErrorExisting);
    });

    it('should demonstrate execute, executeAsync, waitUntil', async () => {
      // execute
      const title = await LoginPage.getPageTitleViaExecute();
      assert.include(title, 'Practice Software Testing');

      // executeAsync
      const loadTime = await LoginPage.getPageLoadTimeAsync();
      assert.isNumber(loadTime);
      assert.isAbove(loadTime, 0);

      // waitUntil - verify page loaded
      await browser.waitUntil(
        async () => {
          const url = await browser.getUrl();
          return url.includes('/auth/login');
        },
        { timeout: 5000, timeoutMsg: 'Login page not loaded' }
      );

      const finalUrl = await browser.getUrl();
      assert.include(finalUrl, '/auth/login');
    });

    it('should demonstrate Actions (hover) and getAttribute/getProperty', async () => {
      await LoginPage.open();

      // Actions - hover
      await LoginPage.hoverLoginButton();

      // getAttribute vs getProperty
      const attrType = await LoginPage.emailInput.getAttribute('type');
      const propType = await LoginPage.emailInput.getProperty('type');
      assert.equal(attrType, propType);

      // Enter value and check property
      await LoginPage.emailInput.setValue('test@example.com');
      const attrValue = await LoginPage.emailInput.getAttribute('value');
      const propValue = await LoginPage.emailInput.getProperty('value');
      assert.equal(propValue, 'test@example.com');
      assert.isNotEmpty(propValue);
    });

    it('should verify header component getAttribute/getProperty', async () => {
      const logoHref = await LoginPage.header.getLogoAttribute('href');
      expect(logoHref).to.equal('/');

      const loginBtnAttr = await LoginPage.header.getLoginButtonAttribute('data-test');
      expect(loginBtnAttr).to.equal('nav-sign-in');
    });
  });

  describe('Negative: Invalid credentials', () => {

    it('should show error with invalid email', async () => {
      await LoginPage.login(testUsers.invalidUser.email, testUsers.invalidUser.password);
      await LoginPage.emailErrorMessage.waitForDisplayed({ timeout: 5000 });

      const errorText = await LoginPage.emailErrorMessage.getText();
      assert.isNotEmpty(errorText);
      assert.isTrue(await LoginPage.emailErrorMessage.isDisplayed());
    });

    it('should show error with invalid password', async () => {
      await LoginPage.login('test@example.com', 'wrong_password');
      await LoginPage.loginErrorMessage.waitForDisplayed({ timeout: 5000 });

      const errorText = await LoginPage.loginErrorMessage.getText();
      errorText.should.not.be.empty;
      (await LoginPage.loginErrorMessage.isDisplayed()).should.be.true;
    });

    it('should show error with empty credentials', async () => {
      await LoginPage.login(testUsers.emptyCredentials.email, testUsers.emptyCredentials.password);
      await browser.waitUntil(
        async () => await LoginPage.emailErrorMessage.isDisplayed() || await LoginPage.loginErrorMessage.isDisplayed(),
        { timeout: 5000, timeoutMsg: 'No error message displayed' }
      );

      const errorText = await LoginPage.emailErrorMessage.isDisplayed()
        ? await LoginPage.emailErrorMessage.getText()
        : await LoginPage.loginErrorMessage.getText();
      expect(errorText).to.not.be.empty;
    });
  });
});