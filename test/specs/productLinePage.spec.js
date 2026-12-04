const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const LoginPage = require('../pageobjects/LoginPage');
const testUsers = require('../testdata/users.json');
const testProducts = require('../testdata/products.json');

describe('Product Catalog', () => {

  beforeEach(async () => {
    await LoginPage.open();
    await LoginPage.login(testUsers.validUser.email, testUsers.validUser.password);
    await ProductLinePage.open();
  });

  describe('Catalog display', () => {
    it('should display product catalog', async () => {
      const isDisplayed = await (await ProductLinePage.productCards[0]).isDisplayed();
      assert.isTrue(isDisplayed);
      const count = await ProductLinePage.getProductCount();
      assert.isAtLeast(count, 1);
    });

    it('should have product names', async () => {
      const names = await ProductLinePage.getProductNames();
      names.should.be.an('array').that.is.not.empty;
      const hasKnown = names.some(n => n.includes(testProducts.knownProduct));
      assert.isTrue(hasKnown, `Expected to find "${testProducts.knownProduct}" in catalog`);
    });

    it('should have product prices', async () => {
      const prices = await ProductLinePage.getProductPrices();
      const names = await ProductLinePage.getProductNames();
      expect(prices).to.be.an('array').that.is.not.empty;
      prices.forEach(price => {
        expect(price).to.be.a('number');
        expect(price).to.be.greaterThan(0);
      });
    });
  });

  describe('Sorting', () => {
    const sortOptions = [ //Implemented only for this case, if it's not allowed, I can change it
      { value: 'name,asc', label: 'Name (A - Z)' },
      { value: 'name,desc', label: 'Name (Z - A)' },
      { value: 'price,desc', label: 'Price (High - Low)' },
      { value: 'price,asc', label: 'Price (Low - High)' },
      { value: 'co2_rating,asc', label: 'CO2 Rating (A - E)' },
      { value: 'co2_rating,desc', label: 'CO2 Rating (E - A)' }
    ];

    sortOptions.forEach(option => {
      it(`should sort by ${option.label}`, async () => {
        await ProductLinePage.sortBy(option.value);
        const currentValue = await ProductLinePage.getSortSelectValue();
        assert.equal(currentValue, option.value);
      });
    });
  });

  describe('Search', () => {
    it('should find products by Pliers', async () => {
      await ProductLinePage.search(testProducts.searchTerms.pliers);
      const names = await ProductLinePage.getProductNames();
      assert.isAbove(names.length, 0);
      const hasMatch = names.some(n => n.toLowerCase().includes('pliers'));
      assert.isTrue(hasMatch, 'At least one result should contain "pliers"');
    });

    it('should find products by Hammer', async () => {
      await ProductLinePage.search(testProducts.searchTerms.hammer);
      const names = await ProductLinePage.getProductNames();
      assert.isAbove(names.length, 0);
      const hasMatch = names.some(n => n.toLowerCase().includes('hammer'));
      assert.isTrue(hasMatch, 'At least one result should contain "hammer"');
    });

    it('should return results for non-existent product (site behavior)', async () => {
      await ProductLinePage.search(testProducts.nonExistentSearch);
      const names = await ProductLinePage.getProductNames();
      assert.isAbove(names.length, 0, 'Site returns full catalog for unknown search');
    });
  });

  describe('Product Details', () => {
    it('should navigate to product details', async () => {
      await ProductLinePage.clickProductByName(testProducts.knownProduct);
      await ProductDetailPage.waitForPageLoad();
      const url = await browser.getUrl();
      assert.include(url, '/product/');
      const detailName = await ProductDetailPage.getProductName();
      assert.equal(detailName.trim(), testProducts.knownProduct);
    });

    it('should show product details', async () => {
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();
      const desc = await ProductDetailPage.getProductDescription();
      expect(desc).to.be.a('string').that.is.not.empty;
      const price = await ProductDetailPage.getProductPrice();
      price.should.not.be.empty;
    });
  });

  describe('Accessing product details from catalog', () => {
    it('should show full details for known product', async () => {
      await ProductLinePage.search(testProducts.knownProduct);
      await ProductLinePage.clickProductByName(testProducts.knownProduct);
      await ProductDetailPage.waitForPageLoad();
      const detailName = await ProductDetailPage.getProductName();
      assert.equal(detailName.trim(), testProducts.knownProduct);
      const price = await ProductDetailPage.getProductPrice();
      assert.isNotEmpty(price);
      const desc = await ProductDetailPage.getProductDescription();
      assert.isNotEmpty(desc);
    });
  });

  describe('Quantity', () => {
    it('should increase and decrease quantity', async () => {
      await ProductLinePage.clickProductByName(testProducts.knownProduct);
      await ProductDetailPage.waitForPageLoad();
      const initialQty = await ProductDetailPage.getQuantity();
      assert.equal(initialQty, '1');
      await ProductDetailPage.clickIncreaseQuantity();
      const qtyAfterIncrease = await ProductDetailPage.getQuantity();
      assert.equal(qtyAfterIncrease, '2');
      await ProductDetailPage.clickDecreaseQuantity();
      const qtyAfterDecrease = await ProductDetailPage.getQuantity();
      assert.equal(qtyAfterDecrease, '1');
    });

    it('should increase quantity multiple times', async () => {
      await ProductLinePage.clickProductByName(testProducts.knownProduct);
      await ProductDetailPage.waitForPageLoad();
      await ProductDetailPage.clickIncreaseQuantity();
      await ProductDetailPage.clickIncreaseQuantity();
      await ProductDetailPage.clickIncreaseQuantity();
      const qty = await ProductDetailPage.getQuantity();
      qty.should.equal('4');
    });
  });
});