require('dotenv').config({ path: './test/.env' });

const LoginPage = require('../pageobjects/LoginPage');
const testUsers = require('../testdata/users.json');

describe('Authentication Management', () => {

  beforeEach(async () => {
    await LoginPage.open();
  });

  describe('Invalid credentials', () => {
    it('should show error with invalid email', async () => {
      await LoginPage.login(testUsers.invalidUser.email, testUsers.invalidUser.password);
      assert.isNotEmpty(await LoginPage.getErrorMessageText());
    });

    it('should show error with invalid password', async () => {
      await LoginPage.login(testUsers.validUser.email, 'wrong_password');
      await LoginPage.loginErrorMessage.waitForDisplayed({ timeout: 5000 });
      assert.isNotEmpty(await LoginPage.loginErrorMessage.getText());
    });

    it('should show error with empty credentials', async () => {
      await LoginPage.login('', '');
      await LoginPage.emailErrorMessage.waitForDisplayed({ timeout: 5000 });
      assert.isNotEmpty(await LoginPage.emailErrorMessage.getText());
    });
  });

  describe('Registration', () => {
    it('should navigate to registration page', async () => {
      await LoginPage.goToRegister();
      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/auth/register'),
        { timeout: 5000 }
      );
      assert.include(await browser.getUrl(), '/auth/register');
    });
  });

  describe('Form elements', () => {
    it('should have all login form elements', async () => {
      (await LoginPage.emailInput.isExisting()).should.be.true;
      (await LoginPage.passwordInput.isExisting()).should.be.true;
      (await LoginPage.loginButton.isExisting()).should.be.true;
      (await LoginPage.registerLink.isExisting()).should.be.true;
    });
  });
});