// Product Line Page Object (Catalog) - PracticeSoftwareTesting

const BasePage = require('./BasePage');

class ProductLinePage extends BasePage {
  constructor() {
    super('/');
  }

  // Selectors
  // Product cards - cards with data-test="product-{id}"
  get productCards() { return $$('[data-test^="product-"]'); }
  // Names inside cards - h5[data-test="product-name"] inside card
  get productNames() { return $$('[data-test^="product-"] h5[data-test="product-name"]'); }
  // Prices inside cards - span[data-test="product-price"]
  get productPrices() { return $$('[data-test^="product-"] span[data-test="product-price"]'); }

  // Sorting and filters (in sidebar)
  get sortSelect() { return $('select[data-test="sort"]'); }
  get searchInput() { return $('input[data-test="search-query"]'); }
  get searchButton() { return $('button[data-test="search-submit"]'); }

  // Categories, brands, eco filters (checkboxes in sidebar)
  get categoryCheckboxes() { return $$('[data-test^="category-"] input[type="checkbox"]'); }
  get brandCheckboxes() { return $$('[data-test^="brand-"] input[type="checkbox"]'); }
  get ecoCheckboxes() { return $$('[data-test^="eco-"] input[type="checkbox"]'); }

  // Actions
  async waitForPageLoad() {
    // Wait for first product card to appear
    await browser.waitUntil(
      async () => (await this.productCards).length > 0,
      { timeout: 20000, timeoutMsg: 'Products not loaded' }
    );
  }

  async open() {
    await super.open();
    await this.waitForPageLoad();
  }

  // Get product list
  async getProductCount() {
    const products = await this.productCards;
    return products.length;
  }

  async getProductNames() {
    const names = [];
    for (const el of await this.productNames) {
      names.push((await el.getText()).trim());
    }
    return names;
  }

  async getProductPrices() {
    const prices = [];
    for (const el of await this.productPrices) {
      prices.push(await el.getText());
    }
    return prices;
  }

  // Click product to navigate to details page
  async clickProductByName(productName) {
    const products = await this.productCards;
    for (const product of products) {
      const nameEl = await product.$('h5[data-test="product-name"]');
      const name = await nameEl.getText();
      if (name.trim() === productName) {
        await nameEl.click();
        break;
      }
    }
    // Wait for details page to load
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/product/'),
      { timeout: 10000, timeoutMsg: 'Product details page not loaded' }
    );
  }

  // Click first product (fallback)
  async clickFirstProduct() {
    const products = await this.productCards;
    if (products.length > 0) {
      const nameEl = await products[0].$('h5[data-test="product-name"]');
      await nameEl.click();
      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/product/'),
        { timeout: 10000, timeoutMsg: 'Product details page not loaded' }
      );
    }
  }

  // Sorting
  async sortBy(value) {
    await this.sortSelect.selectByAttribute('value', value);
    // Wait for list to update
    await browser.pause(1000);
  }

  async getSortSelectValue() {
    return await this.sortSelect.getProperty('value');
  }

  async getSortSelectOptions() {
    const options = await this.sortSelect.$$('option');
    const values = [];
    for (const opt of options) {
      values.push(await opt.getAttribute('value'));
    }
    return values;
  }

  // Search using header component
  async search(query) {
    await this.header.search(query);
  }

  // Category/Brand filters
  async applyCategoryFilter(categoryName) {
    const checkboxes = await this.categoryCheckboxes;
    for (const cb of checkboxes) {
      const label = await cb.$('..'); // parent label
      const text = await label.getText();
      if (text.includes(categoryName)) {
        await cb.click();
        await browser.pause(1000);
        break;
      }
    }
  }

  async applyBrandFilter(brandName) {
    const checkboxes = await this.brandCheckboxes;
    for (const cb of checkboxes) {
      const label = await cb.$('..'); // parent label
      const text = await label.getText();
      if (text.includes(brandName)) {
        await cb.click();
        await browser.pause(1000);
        break;
      }
    }
  }

  // Cart - using header component
  async getCartCount() {
    return await this.header.getCartCount();
  }

  async openCart() {
    await this.header.clickCart();
  }

  // Checks
  async isProductDisplayed(productName) {
    const products = await this.productCards;
    for (const product of products) {
      const nameEl = await product.$('h5[data-test="product-name"]');
      const name = await nameEl.getText();
      if (name.trim() === productName) {
        return await nameEl.isDisplayed();
      }
    }
    return false;
  }

  // Demonstrate executeAsync
  async getPageLoadTimeAsync() {
    return await browser.executeAsync((done) => {
      const timing = window.performance.timing;
      done(timing.loadEventEnd - timing.navigationStart);
    });
  }
}

module.exports = new ProductLinePage();
