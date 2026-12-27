const LoginPage = require('../pageobjects/LoginPage');
const ProductLinePage = require('../pageobjects/ProductLinePage');

describe('Authentication Management', () => {
  beforeEach(async () => {
    await ProductLinePage.open();
  });

  it('should log in with valid credentials', async () => {
    await ProductLinePage.header.openLoginPage();
    await LoginPage.login(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
    const isUserMenuVisible = await LoginPage.header.userMenu.isDisplayed();
    isUserMenuVisible.should.equal(true);
  });
});
