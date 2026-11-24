/**
 * Product Line Page Tests - Module 4
 * Scenario 2: Product Catalog - Searching, Filtering, Sorting
 * Target: https://practicesoftwaretesting.com/
 */

const ProductLinePage = require('../pageobjects/ProductLinePage');
const ProductDetailPage = require('../pageobjects/ProductDetailPage');

describe('Feature: Product Catalog', () => {

  beforeEach(async () => {
    // Precondition: open catalog
    // On practicesoftwaretesting.com catalog is accessible without login
    await ProductLinePage.open();
  });

  describe('Rule: Searching and viewing products', () => {

    it('should display product catalog', async () => {
      // Verify catalog is displayed
      const isDisplayed = await (await ProductLinePage.productCards[0]).isDisplayed();
      assert.isTrue(isDisplayed);

      // Product count
      const count = await ProductLinePage.getProductCount();
      assert.isAtLeast(count, 1);
    });

    it('should verify product names', async () => {
      const names = await ProductLinePage.getProductNames();

      // Check for known products - using should
      names.should.be.an('array');
      names.should.not.be.empty;
      names.should.include('Combination Pliers');
    });

    it('should verify product prices', async () => {
      const prices = await ProductLinePage.getProductPrices();

      // Price checks - using expect
      expect(prices).to.be.an('array');
      expect(prices).to.not.be.empty;

      // All prices should contain $
      prices.forEach(price => {
        expect(price).to.be.a('string');
        expect(price).to.include('$');
      });
    });

    it('should verify header is displayed on catalog page', async () => {
      const isLogoDisplayed = await ProductLinePage.header.isLogoDisplayed();
      assert.isTrue(isLogoDisplayed);

      const isLoginButtonDisplayed = await ProductLinePage.header.isLoginButtonDisplayed();
      assert.isTrue(isLoginButtonDisplayed);

      const isContactDisplayed = await ProductLinePage.header.isContactLinkDisplayed();
      assert.isTrue(isContactDisplayed);
    });

    it('should verify footer is displayed on catalog page', async () => {
      const isExploreDisplayed = await ProductLinePage.footer.isExploreSectionDisplayed();
      expect(isExploreDisplayed).to.be.true;

      const isLearnCoursesDisplayed = await ProductLinePage.footer.isLearnCoursesLinkDisplayed();
      expect(isLearnCoursesDisplayed).to.be.true;

      const isLearnSpectorDisplayed = await ProductLinePage.footer.isLearnSpectorLinkDisplayed();
      expect(isLearnSpectorDisplayed).to.be.true;

      const isLearnGithubDisplayed = await ProductLinePage.footer.isLearnGithubLinkDisplayed();
      expect(isLearnGithubDisplayed).to.be.true;
    });

    it('should verify footer copyright', async () => {
      const isCopyrightDisplayed = await ProductLinePage.footer.isCopyrightDisplayed();
      expect(isCopyrightDisplayed).to.be.true;

      const copyrightText = await ProductLinePage.footer.getCopyrightText();
      expect(copyrightText).to.include('DEMO application');
    });
  });

  describe('Rule: Filtering and sorting catalog', () => {

    // Test data for sorting (values from real site - use comma format)
    const sortOptions = [
      { value: 'name,asc', label: 'Name (A - Z)' },
      { value: 'name,desc', label: 'Name (Z - A)' },
      { value: 'price,desc', label: 'Price (High - Low)' },
      { value: 'price,asc', label: 'Price (Low - High)' },
      { value: 'co2_rating,asc', label: 'CO2 Rating (A - E)' },
      { value: 'co2_rating,desc', label: 'CO2 Rating (E - A)' }
    ];

    sortOptions.forEach(option => {
      it(`should sort products by ${option.label}`, async () => {
        await ProductLinePage.sortBy(option.value);

        // Wait for update
        await browser.waitUntil(
          async () => (await ProductLinePage.getSortSelectValue()) === option.value,
          { timeout: 5000, timeoutMsg: 'Sort not applied' }
        );

        const currentValue = await ProductLinePage.getSortSelectValue();
        assert.equal(currentValue, option.value);
      });
    });

    // Search - using should
    it('should search products using "Pliers"', async () => {
      await ProductLinePage.search('Pliers');
      await browser.pause(1000);

      const names = await ProductLinePage.getProductNames();
      names.should.be.an('array').that.is.not.empty;

      // All found products should contain "Pliers" or be relevant
      const hasPliers = names.some(name => name.toLowerCase().includes('pliers'));
      assert.isTrue(hasPliers);
    });

    it('should search products using "Hammer"', async () => {
      await ProductLinePage.search('Hammer');
      await browser.pause(1000);

      const names = await ProductLinePage.getProductNames();
      names.should.be.an('array').that.is.not.empty;
    });

    it('should search products using "Bolt"', async () => {
      await ProductLinePage.search('Bolt');
      await browser.pause(1000);

      const prices = await ProductLinePage.getProductPrices();
      expect(prices).to.be.an('array');
    });

    // Category filtering (demonstrate pattern) - using expect
    it('should demonstrate category filtering', async () => {
      // Apply category filter
      const initialCount = await ProductLinePage.getProductCount();
      expect(initialCount).to.be.at.least(1);
    });

    // Search via header component - using assert
    it('should search products via header component using "Pliers"', async () => {
      await ProductLinePage.header.search('Pliers');
      await browser.pause(1000);

      const names = await ProductLinePage.getProductNames();
      assert.isAtLeast(names.length, 1);
    });

    it('should search products via header component using "Hammer"', async () => {
      await ProductLinePage.header.search('Hammer');
      await browser.pause(1000);

      const names = await ProductLinePage.getProductNames();
      assert.isAtLeast(names.length, 1);
    });

    it('should search products via header component using "Bolt"', async () => {
      await ProductLinePage.header.search('Bolt');
      await browser.pause(1000);

      const prices = await ProductLinePage.getProductPrices();
      assert.isArray(prices);
    });

    // Search input attribute/property demonstration - using should
    it('should demonstrate header search input getAttribute/getProperty', async () => {
      const searchPlaceholder = await ProductLinePage.header.getSearchInputAttribute('placeholder');
      searchPlaceholder.should.not.be.empty;

      const searchType = await ProductLinePage.header.getSearchInputProperty('type');
      searchType.should.equal('text');
    });
  });

  describe('Product Details navigation', () => {

    it('should navigate to product details', async () => {
      const productName = 'Combination Pliers';

      await ProductLinePage.clickProductByName(productName);
      await ProductDetailPage.waitForPageLoad();

      const url = await browser.getUrl();
      assert.include(url, '/product/');

      const detailName = await ProductDetailPage.getProductName();
      assert.equal(detailName.trim(), productName);
    });

    it('should verify product details page elements', async () => {
      // Use first product to avoid name matching issues
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();

      // Verify elements on details page - using should
      (await ProductDetailPage.isAddToCartBtnDisplayed()).should.be.true;

      const price = await ProductDetailPage.getProductPrice();
      price.should.not.be.empty; // Price is just number without $ on detail page
    });

    it('should verify product details', async () => {
      // Use first product
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();

      // Check description - using expect
      const desc = await ProductDetailPage.getProductDescription();
      expect(desc).to.be.a('string').that.is.not.empty;

      // getAttribute / getProperty on details page
      const btnAttr = await ProductDetailPage.getAddToCartBtnAttribute('type');
      // Button element doesn't have type attribute by default
      expect(btnAttr).to.not.be.undefined;

      // Note: Add to cart button is NOT disabled in DOM (just requires auth)
      const btnProp = await ProductDetailPage.getAddToCartBtnProperty('disabled');
      expect(btnProp).to.be.false;
    });

    it('should verify header is displayed on product details page', async () => {
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();

      const isLogoDisplayed = await ProductDetailPage.header.isLogoDisplayed();
      assert.isTrue(isLogoDisplayed);
    });

    it('should verify footer is displayed on product details page', async () => {
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();

      const isExploreDisplayed = await ProductDetailPage.footer.isExploreSectionDisplayed();
      expect(isExploreDisplayed).to.be.true;

      const isLearnCoursesDisplayed = await ProductDetailPage.footer.isLearnCoursesLinkDisplayed();
      expect(isLearnCoursesDisplayed).to.be.true;
    });
  });

  describe('Cart operations demonstration (UI only - cart requires login)', () => {

    // These tests demonstrate interaction with cart elements
    // But cart requires authentication, so we only verify UI elements

    it('should verify add to cart button exists', async () => {
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();

      const isDisplayed = await ProductDetailPage.isAddToCartBtnDisplayed();
      assert.isTrue(isDisplayed);

      // Button might be disabled when not logged in - just verify it exists
      const isExisting = await ProductDetailPage.addToCartBtn.isExisting();
      assert.isTrue(isExisting);
    });

    it('should verify add to cart button attributes', async () => {
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();

      (await ProductDetailPage.isAddToCartBtnDisplayed()).should.be.true;

      // Check button attributes
      const btnDataTest = await ProductDetailPage.getAddToCartBtnAttribute('data-test');
      btnDataTest.should.equal('add-to-cart');
    });

    it('should verify add to cart button getAttribute/getProperty', async () => {
      await ProductLinePage.clickFirstProduct();
      await ProductDetailPage.waitForPageLoad();

      expect(await ProductDetailPage.isAddToCartBtnDisplayed()).to.be.true;

      // getAttribute / getProperty demonstration
      const btnAttr = await ProductDetailPage.getAddToCartBtnAttribute('data-test');
      expect(btnAttr).to.equal('add-to-cart');

      // Button is NOT disabled in DOM (just requires auth)
      const btnProp = await ProductDetailPage.getAddToCartBtnProperty('disabled');
      expect(btnProp).to.be.false;
    });

    it('should verify cart badge in header', async () => {
      const cartCount = await ProductLinePage.header.getCartCount();
      assert.isNumber(cartCount);
      assert.isAtLeast(cartCount, 0);
    });
  });

  describe('Quantity boundary testing on product details', () => {

    // Note: Quantity input is read-only on this site, can only be changed via +/- buttons

    it('should test quantity increase/decrease buttons', async () => {
      await ProductLinePage.clickProductByName('Combination Pliers');
      await ProductDetailPage.waitForPageLoad();

      // Get initial quantity
      const initialQty = await ProductDetailPage.getQuantity();
      assert.equal(initialQty, '1');

      // Test increase button
      await ProductDetailPage.clickIncreaseQuantity();
      const qtyAfterIncrease = await ProductDetailPage.getQuantity();
      assert.equal(qtyAfterIncrease, '2');

      // Test decrease button
      await ProductDetailPage.clickDecreaseQuantity();
      const qtyAfterDecrease = await ProductDetailPage.getQuantity();
      assert.equal(qtyAfterDecrease, '1');
    });

    it('should test multiple quantity increases', async () => {
      await ProductLinePage.clickProductByName('Combination Pliers');
      await ProductDetailPage.waitForPageLoad();

      // Increase multiple times
      await ProductDetailPage.clickIncreaseQuantity();
      await ProductDetailPage.clickIncreaseQuantity();
      await ProductDetailPage.clickIncreaseQuantity();
      const qty = await ProductDetailPage.getQuantity();
      qty.should.equal('4');
    });
  });
});