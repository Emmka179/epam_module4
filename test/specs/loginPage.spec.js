require('dotenv').config({ path: './test/.env' });

const LoginPage = require('../pageobjects/LoginPage');
const testUsers = require('../testdata/users.json');

const ERROR_MESSAGES = {
  invalidCredentials: 'Invalid email or password',
  emptyEmail: 'Email is required'
};

describe('Authentication Management', () => {

  beforeEach(async () => {
    await LoginPage.open();
  });

  describe('Invalid credentials', () => {
    it('should show error with invalid email', async () => {
      await LoginPage.login(testUsers.invalidUser.email, testUsers.invalidUser.password);
      const error = await LoginPage.getErrorMessageText();
      assert.equal(error, ERROR_MESSAGES.invalidCredentials);
    });

    it('should show error with invalid password', async () => {
      await LoginPage.login(testUsers.invalidUser.email, 'wrong_password');
      const error = await LoginPage.getErrorMessageText();
      assert.equal(error, ERROR_MESSAGES.invalidCredentials);
    });

    it('should show error with empty credentials', async () => {
      await LoginPage.login('', '');
      const error = await LoginPage.getErrorMessageText();
      assert.equal(error, ERROR_MESSAGES.emptyEmail);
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