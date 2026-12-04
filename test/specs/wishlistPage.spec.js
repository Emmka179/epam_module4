const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const LoginPage = require('../pageobjects/LoginPage');
const testUsers = require('../testdata/users.json');
const testProducts = require('../testdata/products.json');

describe('Wishlist / Favourites', () => {

  beforeEach(async () => {
    await LoginPage.open();
    await LoginPage.login(testUsers.validUser.email, testUsers.validUser.password);
    await ProductLinePage.open();
  });

  it('should add product to wishlist', async () => {
    await ProductLinePage.clickProductByName(testProducts.knownProduct);
    await ProductDetailPage.waitForPageLoad();
    await ProductDetailPage.clickAddToWishlist();
    const btn = await ProductDetailPage.addToWishlistBtn;
    await btn.waitForClickable({ timeout: 5000 });
  });
});