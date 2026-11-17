/**
 * Authentication Tests - Module 4
 * Сценарий 1: Successful user authentication
 *
 * Демонстрирует все 3 интерфейса Chai:
 * - assert (TDD стиль)
 * - should (BDD стиль, chainable)
 * - expect (BDD стиль, chainable)
 *
 * Использует WDIO команды: $, $$, click, setValue, addValue,
 * isDisplayed, isExisting, waitForDisplayed, waitForExist,
 * execute, executeAsync, waitUntil, setCookies, getCookies, deleteCookies,
 * Local/Session Storage, Actions, getAttribute, getProperty
 */

const LoginPage = require('../pageobjects/LoginPage');
const ProductsPage = require('../pageobjects/ProductsPage');

describe('Feature: Authentication Management', () => {

  beforeEach(async () => {
    await LoginPage.open();
  });

  describe('Scenario: Successful user authentication', () => {

    it('should login with valid credentials using ASSERT interface', async () => {
      // ASSERT интерфейс - классический TDD стиль
      await LoginPage.login('standard_user', 'secret_sauce');

      // Ждем загрузки каталога
      await ProductsPage.waitForPageLoad();

      // assert.equal / assert.strictEqual
      const url = await browser.getUrl();
      assert.strictEqual(url.includes('/inventory.html'), true, 'URL should contain inventory.html');

      // assert.isTrue / assert.isFalse
      const isProductsLoaded = await ProductsPage.inventoryContainer.isDisplayed();
      assert.isTrue(isProductsLoaded, 'Product catalog should be displayed');

      // assert.equal для текста
      const cartCount = await ProductsPage.getCartCount();
      assert.equal(cartCount, 0, 'Cart should be empty initially');

      // assert.property / assert.propertyVal (для объектов)
      const cookies = await browser.getCookies();
      assert.propertyVal(cookies.find(c => c.name === 'session-username'), 'value', 'standard_user');
    });

    it('should verify login form elements using SHOULD interface', async () => {
      // SHOULD интерфейс - BDD chainable стиль
      // В WDIO v8 элементы нужно проверять через await isExisting()/isDisplayed()

      // Проверка существования элементов
      (await LoginPage.usernameInput.isExisting()).should.be.true;
      (await LoginPage.passwordInput.isExisting()).should.be.true;
      (await LoginPage.loginButton.isExisting()).should.be.true;

      // Проверка видимости
      (await LoginPage.usernameInput.isDisplayed()).should.be.true;
      (await LoginPage.passwordInput.isDisplayed()).should.be.true;
      (await LoginPage.loginButton.isDisplayed()).should.be.true;

      // Проверка атрибутов через should
      const usernameType = await LoginPage.getUsernameInputType();
      usernameType.should.equal('text');

      // Проверка placeholder (getAttribute)
      const usernamePlaceholder = await LoginPage.usernameInput.getAttribute('placeholder');
      usernamePlaceholder.should.equal('Username');

      const passwordPlaceholder = await LoginPage.passwordInput.getAttribute('placeholder');
      passwordPlaceholder.should.equal('Password');

      // Проверка текста кнопки (input[type=submit] использует value атрибут)
      const buttonText = await LoginPage.loginButton.getAttribute('value');
      buttonText.should.equal('Login');
    });

    it('should demonstrate cookie and storage operations using EXPECT interface', async () => {
      // EXPECT интерфейс - BDD chainable, не модифицирует Object.prototype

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

      // Очистка
      await browser.execute(() => localStorage.clear());
      await browser.execute(() => sessionStorage.clear());
    });

    it('should demonstrate WDIO commands: click, setValue, addValue, waitForDisplayed', async () => {
      // click - уже используется в login()
      // setValue - уже используется в login()

      // addValue - добавление к существующему значению
      await LoginPage.usernameInput.setValue('standard');
      await LoginPage.appendToUsername('_user');
      const usernameValue = await LoginPage.getUsernameInputValue();
      expect(usernameValue).to.equal('standard_user');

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
      // execute - синхронное выполнение JS в браузере
      const title = await LoginPage.getPageTitleViaExecute();
      expect(title).to.equal('Swag Labs');

      // executeAsync - асинхронное выполнение с callback
      const loadTime = await LoginPage.getPageLoadTimeAsync();
      expect(loadTime).to.be.a('number');
      expect(loadTime).to.be.greaterThan(0);

      // waitUntil - ожидание условия (делаем логин и ждем редирект)
      await LoginPage.login('standard_user', 'secret_sauce');
      await browser.waitUntil(
        async () => {
          const url = await browser.getUrl();
          return url.includes('/inventory.html');
        },
        { timeout: 10000, timeoutMsg: 'Login redirect timeout' }
      );

      const finalUrl = await browser.getUrl();
      expect(finalUrl).to.include('/inventory.html');
    });

    it('should demonstrate Actions (hover) and getAttribute/getProperty', async () => {
      // Сначала откроем страницу логина (beforeEach уже это делает, но для чистоты)
      await LoginPage.open();

      // Actions - hover
      await LoginPage.hoverLoginButton();
      // После hover можно проверить стили или просто что не упало

      // getAttribute vs getProperty - проверяем НА СТРАНИЦЕ ЛОГИНА (до ввода данных)
      const attrType = await LoginPage.usernameInput.getAttribute('type');
      const propType = await LoginPage.usernameInput.getProperty('type');
      expect(attrType).to.equal(propType); // для type обычно одинаковы

      // Вводим значение и проверяем property (текущее значение DOM)
      await LoginPage.usernameInput.setValue('standard_user');
      const attrValue = await LoginPage.usernameInput.getAttribute('value');
      const propValue = await LoginPage.usernameInput.getProperty('value');
      // attribute может обновляться вместе с property (зависит от браузера/сайта)
      // Главное - property всегда отражает текущее значение
      expect(propValue).to.equal('standard_user'); // DOM property обновляется
      // attribute тоже может быть обновлен (проверяем что он не пустой)
      expect(attrValue).to.not.be.empty;
    });
  });

  describe('Negative: Invalid credentials', () => {

    it('should show error with locked_out_user using ASSERT', async () => {
      await LoginPage.login('locked_out_user', 'secret_sauce');
      await LoginPage.waitForErrorMessage();

      const errorText = await LoginPage.errorMessage.getText();
      assert.include(errorText, 'locked out', 'Error should mention locked out');
      assert.isTrue(await LoginPage.errorMessage.isDisplayed());
    });

    it('should show error with invalid password using SHOULD', async () => {
      await LoginPage.login('standard_user', 'wrong_password');
      await LoginPage.waitForErrorMessage();

      const errorText = await LoginPage.errorMessage.getText();
      errorText.should.include('Username and password do not match');
      (await LoginPage.errorMessage.isDisplayed()).should.be.true;
    });

    it('should show error with empty credentials using EXPECT', async () => {
      await LoginPage.login('', '');
      await LoginPage.waitForErrorMessage();

      const errorText = await LoginPage.errorMessage.getText();
      expect(errorText).to.include('Username is required');
    });
  });
});