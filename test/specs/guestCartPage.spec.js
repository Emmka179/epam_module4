const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const CheckoutPage = require('../pageobjects/CheckoutPage');
const testData = require('../testdata/products.json');

const SUCCESS_MESSAGE = 'Product added to shopping cart.';

describe('Cart Operations for Guest Users', () => {
  beforeEach(async () => {
    await ProductLinePage.open();
  });

  afterEach(async () => {
    await CheckoutPage.clearCart();
  });

  testData.cartItems.forEach((item) => {
    it(`should add ${item.quantity} ${item.name} to cart as a guest`, async () => {
      await ProductLinePage.openProduct(item.name);
      await ProductDetailPage.addToCart(item.quantity);
      expect(await ProductDetailPage.getMessage()).to.equal(SUCCESS_MESSAGE);
      expect(await ProductDetailPage.header.getCartCount()).to.equal(item.quantity);
    });
  });
});
