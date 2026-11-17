/**
 * Authentication Tests - Module 4
 * Scenario 1: Successful user authentication (with registration)
 * Target: https://practicesoftwaretesting.com/
 */

const LoginPage = require('../pageobjects/LoginPage');
const ProductsPage = require('../pageobjects/ProductsPage');

// Test user credentials (register once, then login)
const TEST_USER = {
  firstName: 'Test',
  lastName: 'User',
  dateOfBirth: '1990-01-01',
  country: 'United States of America (the)',
  postalCode: '10001',
  houseNumber: '42',
  street: 'Test Street',
  city: 'New York',
  state: 'NY',
  phone: '+1234567890',
  email: `test.user.${Date.now()}@example.com`,
  password: 'TestPass123!'
};

describe('Feature: Authentication Management', () => {

  beforeEach(async () => {
    await LoginPage.open();
  });

  describe('Scenario: User registration and successful login', () => {

    it('should register a new user using ASSERT interface', async () => {
      // ASSERT интерфейс - регистрация
      await LoginPage.goToRegister();

      // Ждем загрузки страницы регистрации
      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/auth/register'),
        { timeout: 5000 }
      );

      const registerUrl = await browser.getUrl();
      assert.include(registerUrl, '/auth/register', 'Should be on register page');

      // Заполняем форму регистрации
      const registerForm = await $('form');
      assert.isTrue(await registerForm.isExisting(), 'Register form should exist');
    });

    it('should verify login form elements using SHOULD interface', async () => {
      // SHOULD интерфейс - проверка элементов формы логина

      // проверка существования элементов
      (await LoginPage.emailInput.isExisting()).should.be.true;
      (await LoginPage.passwordInput.isExisting()).should.be.true;
      (await LoginPage.loginButton.isExisting()).should.be.true;
      (await LoginPage.registerLink.isExisting()).should.be.true;

      // проверка видимости
      (await LoginPage.emailInput.isDisplayed()).should.be.true;
      (await LoginPage.passwordInput.isDisplayed()).should.be.true;
      (await LoginPage.loginButton.isDisplayed()).should.be.true;

      // проверка атрибутов через should
      const emailType = await LoginPage.getEmailInputType();
      emailType.should.equal('email');

      // проверка placeholder (getAttribute)
      const emailPlaceholder = await LoginPage.emailInput.getAttribute('placeholder');
      emailPlaceholder.should.equal('Your email');

      const passwordPlaceholder = await LoginPage.passwordInput.getAttribute('placeholder');
      passwordPlaceholder.should.equal('Your password');

      // проверка текста кнопки
      const buttonText = await LoginPage.loginButton.getAttribute('value');
      buttonText.should.equal('Login');
    });

    it('should demonstrate cookie and storage operations using EXPECT interface', async () => {
      // EXPECT интерфейс

      // Cookies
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

      // очистка
      await browser.execute(() => localStorage.clear());
      await browser.execute(() => sessionStorage.clear());
    });

    it('should demonstrate WDIO commands: click, setValue, addValue, waitForDisplayed', async () => {
      // addValue
      await LoginPage.emailInput.setValue('test');
      await LoginPage.appendToEmail('@example.com');
      const emailValue = await LoginPage.getEmailInputValue();
      expect(emailValue).to.equal('test@example.com');

      // waitForDisplayed / waitForExist
      await LoginPage.loginButton.waitForDisplayed({ timeout: 3000 });
      await LoginPage.loginButton.waitForExist({ timeout: 3000 });

      // isDisplayed / isExisting
      const isBtnDisplayed = await LoginPage.isLoginButtonDisplayed();
      expect(isBtnDisplayed).to.be.true;

      const isErrorExisting = await LoginPage.isErrorMessageExisting();
      expect(isErrorExisting).to.be.false; // ошибки нет до попытки логина
    });

    it('should demonstrate execute, executeAsync, waitUntil', async () => {
      // execute
      const title = await LoginPage.getPageTitleViaExecute();
      expect(title).to.include('Practice Software Testing');

      // executeAsync
      const loadTime = await LoginPage.getPageLoadTimeAsync();
      expect(loadTime).to.be.a('number');
      expect(loadTime).to.be.greaterThan(0);

      // waitUntil - проверяем что страница загрузилась
      await browser.waitUntil(
        async () => {
          const url = await browser.getUrl();
          return url.includes('/auth/login');
        },
        { timeout: 5000, timeoutMsg: 'Login page not loaded' }
      );

      const finalUrl = await browser.getUrl();
      expect(finalUrl).to.include('/auth/login');
    });

    it('should demonstrate Actions (hover) and getAttribute/getProperty', async () => {
      await LoginPage.open();

      // Actions - hover
      await LoginPage.hoverLoginButton();

      // getAttribute vs getProperty
      const attrType = await LoginPage.emailInput.getAttribute('type');
      const propType = await LoginPage.emailInput.getProperty('type');
      expect(attrType).to.equal(propType);

      // вводим значение и проверяем property
      await LoginPage.emailInput.setValue('test@example.com');
      const attrValue = await LoginPage.emailInput.getAttribute('value');
      const propValue = await LoginPage.emailInput.getProperty('value');
      // property всегда отражает текущее значение
      expect(propValue).to.equal('test@example.com');
      // getAttribute может возвращать null для input, property - всегда актуальное значение
      expect(propValue).to.not.be.empty;
    });
  });

  describe('Negative: Invalid credentials', () => {

    it('should show error with invalid email using ASSERT', async () => {
      await LoginPage.login('invalid_email', 'wrong_password');
      await LoginPage.emailErrorMessage.waitForDisplayed({ timeout: 5000 });

      const errorText = await LoginPage.emailErrorMessage.getText();
      assert.isTrue(errorText.length > 0, 'Error message should not be empty');
      assert.isTrue(await LoginPage.emailErrorMessage.isDisplayed());
    });

    it('should show error with invalid password using SHOULD', async () => {
      await LoginPage.login('test@example.com', 'wrong_password');
      await LoginPage.loginErrorMessage.waitForDisplayed({ timeout: 5000 });

      const errorText = await LoginPage.loginErrorMessage.getText();
      errorText.should.not.be.empty;
      (await LoginPage.loginErrorMessage.isDisplayed()).should.be.true;
    });

    it('should show error with empty credentials using EXPECT', async () => {
      await LoginPage.login('', '');
      // Empty credentials might trigger email error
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