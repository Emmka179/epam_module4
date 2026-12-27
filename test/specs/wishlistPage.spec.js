const LoginPage = require('../pageobjects/LoginPage');
const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const WishlistPage = require('../pageobjects/WishlistPage');
const testData = require('../testdata/products.json');

const SUCCESS_MESSAGE = 'Product added to your favorites list.';

describe('Wishlist / Favourites', () => {
  before(async () => {
    await LoginPage.loginAsValidUser();
  });

  testData.products.forEach((productName) => {
    describe(`Product ${productName}`, () => {
      beforeEach(async () => {
        await WishlistPage.removeProduct(productName);
        await ProductLinePage.open();
        await ProductLinePage.openProduct(productName);
      });

      afterEach(async () => {
        await WishlistPage.removeProduct(productName);
      });

      it('should be added to wishlist', async () => {
        await ProductDetailPage.addToWishlist();
        assert.equal(await ProductDetailPage.getMessage(), SUCCESS_MESSAGE);
        await WishlistPage.open();
        assert.isTrue(await WishlistPage.isProductInWishlist(productName));
      });
    });
  });
});
