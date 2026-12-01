require('dotenv').config({ path: './test/.env' });

const LoginPage = require('../pageobjects/LoginPage');
const testUsers = require('../testdata/users.json');

describe('Authentication Management', () => {

  beforeEach(async () => {
    await LoginPage.open();
  });

  describe('Invalid credentials', () => {
    it('should show error with invalid email', async () => {
      const error = await LoginPage.loginExpectingError(testUsers.invalidUser.email, testUsers.invalidUser.password);
      assert.include(error, 'Invalid email');
    });

    it('should show error with invalid password', async () => {
      const error = await LoginPage.loginExpectingError(testUsers.validUser.email, 'wrong_password');
      assert.isTrue(
        error.includes('Invalid email or password') || error.includes('Account locked'),
        `Expected error message, got: ${error}`
      );
    });

    it('should show error with empty credentials', async () => {
      const error = await LoginPage.loginExpectingError('', '');
      assert.include(error, 'Email is required');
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