const LoginPage = require('../pageobjects/LoginPage');
const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const testData = require('../testdata/products.json');

describe('Product Catalog', () => {
  before(async () => {
    await LoginPage.loginAsValidUser();
  });

  beforeEach(async () => {
    await ProductLinePage.open();
  });

  testData.searchProducts.forEach((productName) => {
    it(`should find product ${productName} by name`, async () => {
      await ProductLinePage.search(productName);
      const names = await ProductLinePage.getProductNames();
      expect(names).to.include(productName);
    });
  });

  testData.categories.forEach((category) => {
    it(`should show only ${category.name} products after filtering`, async () => {
      await ProductLinePage.filterByCategory(category.name);
      const links = await ProductLinePage.getProductLinks();
      const productCategories = await ProductDetailPage.getProductCategories(links);
      assert.isNotEmpty(productCategories);
      assert.includeMembers(category.subcategories, productCategories);
    });
  });

  it('should sort products by price in descending order', async () => {
    await ProductLinePage.sortBy('price,desc');
    const prices = await ProductLinePage.getProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    assert.isNotEmpty(prices);
    assert.deepEqual(prices, sortedPrices);
  });

  it('should sort products by price in ascending order', async () => {
    await ProductLinePage.sortBy('price,asc');
    const prices = await ProductLinePage.getProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    assert.isNotEmpty(prices);
    assert.deepEqual(prices, sortedPrices);
  });
});
