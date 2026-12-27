const LoginPage = require('../pageobjects/LoginPage');
const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const CheckoutPage = require('../pageobjects/CheckoutPage');
const testProducts = require('../testdata/products.json');
const testCheckout = require('../testdata/checkout.json');

describe('Checkout Process for Authenticated Users', () => {
  before(async () => {
    await LoginPage.loginAsValidUser();
  });

  beforeEach(async () => {
    for (const productName of testProducts.products) {
      await ProductLinePage.open();
      await ProductLinePage.openProduct(productName);
      await ProductDetailPage.addToCart(1);
      await ProductDetailPage.getMessage();
    }
    await CheckoutPage.open();
  });

  it('should complete checkout with credit card', async () => {
    await CheckoutPage.confirmCart();
    await CheckoutPage.confirmAccount();
    await CheckoutPage.enterAddress(testCheckout.address);
    await CheckoutPage.confirmAddress();
    await CheckoutPage.enterCreditCard(testCheckout.card);
    await CheckoutPage.checkPayment();
    await CheckoutPage.confirmOrder();
    const confirmation = await CheckoutPage.getOrderConfirmation();
    assert.include(confirmation, 'Thanks for your order!');
    assert.match(confirmation, /INV-\d+/);
  });
});
