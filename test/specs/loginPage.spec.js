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
      await browser.waitUntil(
        async () => await LoginPage.emailErrorMessage.isDisplayed() || await LoginPage.loginErrorMessage.isDisplayed(),
        { timeout: 5000 }
      );
      const errorText = await LoginPage.emailErrorMessage.isDisplayed()
        ? await LoginPage.emailErrorMessage.getText()
        : await LoginPage.loginErrorMessage.getText();
      assert.isNotEmpty(errorText);
    });

    it('should show error with invalid password', async () => {
      await LoginPage.login(testUsers.validUser.email, 'wrong_password');
      await LoginPage.loginErrorMessage.waitForDisplayed({ timeout: 5000 });
      const errorText = await LoginPage.loginErrorMessage.getText();
      errorText.should.not.be.empty;
    });

    it('should show error with empty credentials', async () => {
      await LoginPage.login('', '');
      await browser.waitUntil(
        async () => await LoginPage.emailErrorMessage.isDisplayed() || await LoginPage.loginErrorMessage.isDisplayed(),
        { timeout: 5000 }
      );
      const errorText = await LoginPage.emailErrorMessage.isDisplayed()
        ? await LoginPage.emailErrorMessage.getText()
        : await LoginPage.loginErrorMessage.getText();
      expect(errorText).to.not.be.empty;
    });
  });

  describe('Registration', () => {
    it('should navigate to registration page', async () => {
      await LoginPage.goToRegister();
      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/auth/register'),
        { timeout: 5000 }
      );
      const url = await browser.getUrl();
      assert.include(url, '/auth/register');
    });
  });

  describe('Form elements', () => {
    it('should have all login form elements', async () => {
      (await LoginPage.emailInput.isExisting()).should.be.true;
      (await LoginPage.passwordInput.isExisting()).should.be.true;
      (await LoginPage.loginButton.isExisting()).should.be.true;
      (await LoginPage.registerLink.isExisting()).should.be.true;
    });

    it('should have correct input types and placeholders', async () => {
      const emailType = await LoginPage.getEmailInputType();
      emailType.should.equal('email');
      const emailPlaceholder = await LoginPage.emailInput.getAttribute('placeholder');
      emailPlaceholder.should.equal('Your email');
    });
  });
});