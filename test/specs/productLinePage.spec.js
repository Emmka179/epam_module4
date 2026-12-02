const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');
const LoginPage = require('../pageobjects/LoginPage');
const testUsers = require('../testdata/users.json');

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
      names.should.include('Combination Pliers');
    });

    it('should have product prices', async () => {
      const prices = await ProductLinePage.getProductPrices();
      expect(prices).to.be.an('array').that.is.not.empty;
      prices.forEach(price => expect(price).to.include('$'));
    });
  });

  describe('Sorting', () => {
    const sortOptions = [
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
        await browser.waitUntil(
          async () => (await ProductLinePage.getSortSelectValue()) === option.value,
          { timeout: 5000 }
        );
        const currentValue = await ProductLinePage.getSortSelectValue();
        assert.equal(currentValue, option.value);
      });
    });
  });

  describe('Search', () => {
    it('should find products by Pliers', async () => {
      await ProductLinePage.search('Pliers');
      await browser.pause(1000);
      const names = await ProductLinePage.getProductNames();
      const hasPliers = names.some(name => name.toLowerCase().includes('pliers'));
      assert.isTrue(hasPliers);
    });

    it('should find products by Hammer', async () => {
      await ProductLinePage.search('Hammer');
      await browser.pause(1000);
      const names = await ProductLinePage.getProductNames();
      names.should.be.an('array').that.is.not.empty;
    });
  });

  describe('Product Details', () => {
    it('should navigate to product details', async () => {
      await ProductLinePage.clickProductByName('Combination Pliers');
      await ProductDetailPage.waitForPageLoad();
      const url = await browser.getUrl();
      assert.include(url, '/product/');
      const detailName = await ProductDetailPage.getProductName();
      assert.equal(detailName.trim(), 'Combination Pliers');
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
    it('should show full details for "Combination Pliers"', async () => {
      await ProductLinePage.search('Combination Pliers');
      await ProductLinePage.clickProductByName('Combination Pliers');
      await ProductDetailPage.waitForPageLoad();
      const detailName = await ProductDetailPage.getProductName();
      assert.equal(detailName.trim(), 'Combination Pliers');
      const price = await ProductDetailPage.getProductPrice();
      assert.isNotEmpty(price);
      const desc = await ProductDetailPage.getProductDescription();
      assert.isNotEmpty(desc);
    });
  });

  describe('Quantity', () => {
    it('should increase and decrease quantity', async () => {
      await ProductLinePage.clickProductByName('Combination Pliers');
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
      await ProductLinePage.clickProductByName('Combination Pliers');
      await ProductDetailPage.waitForPageLoad();
      await ProductDetailPage.clickIncreaseQuantity();
      await ProductDetailPage.clickIncreaseQuantity();
      await ProductDetailPage.clickIncreaseQuantity();
      const qty = await ProductDetailPage.getQuantity();
      qty.should.equal('4');
    });
  });

  describe('Wishlist / Favourites', () => {
    it('should add product to wishlist', async () => {
      await ProductLinePage.clickProductByName('Combination Pliers');
      await ProductDetailPage.waitForPageLoad();
      await ProductDetailPage.clickAddToWishlist();
    });
  });
});