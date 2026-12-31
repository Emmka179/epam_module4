const LoginPage = require('../pageobjects/LoginPage');
const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const CheckoutPage = require('../pageobjects/CheckoutPage');
const testData = require('../testdata/products.json');

const SUCCESS_MESSAGE = 'Product added to shopping cart.';

describe('Cart Operations for Authenticated Users', () => {
  before(async () => {
    await LoginPage.loginAsValidUser();
  });

  beforeEach(async () => {
    await ProductLinePage.open();
  });

  afterEach(async () => {
    await CheckoutPage.clearCart();
  });

  testData.cartItems.forEach((item) => {
    it(`should add ${item.quantity} ${item.name} to cart`, async () => {
      await ProductLinePage.openProduct(item.name);
      await ProductDetailPage.addToCart(item.quantity);
      assert.equal(await ProductDetailPage.getMessage(), SUCCESS_MESSAGE);
      assert.equal(await ProductDetailPage.header.getCartCount(), item.quantity);
    });
  });
});
