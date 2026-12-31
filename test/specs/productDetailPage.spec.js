const LoginPage = require('../pageobjects/LoginPage');
const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const testData = require('../testdata/products.json');

describe('Product Details', () => {
  before(async () => {
    await LoginPage.loginAsValidUser();
  });

  beforeEach(async () => {
    await ProductLinePage.open();
  });

  testData.products.forEach((productName) => {
    it(`should show details of ${productName}`, async () => {
      await ProductLinePage.search(productName);
      await ProductLinePage.openProduct(productName);
      expect(await ProductDetailPage.getProductName()).to.equal(productName);
      expect(await ProductDetailPage.getProductPrice()).to.be.above(0);
      expect(await ProductDetailPage.getSpecifications()).to.not.equal('');
    });
  });
});
