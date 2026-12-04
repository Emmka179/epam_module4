const BasePage = require('./BasePage');

class ProductLinePage extends BasePage {
  constructor() {
    super('/');
  }

  get productCards() { return $$('a.card'); }
  get productNames() { return $$('a.card h5[data-test="product-name"]'); }
  get productPrices() { return $$('a.card span[data-test="product-price"]'); }

  get sortSelect() { return $('select[data-test="sort"]'); }

  get searchInput() { return $('[data-test="search-query"]'); }
  get searchButton() { return $('[data-test="search-submit"]'); }

  getNameInCard(card) {
    return card.$('h5[data-test="product-name"]');
  }

  async waitForPageLoad() {
    await browser.waitUntil(
      async () => (await this.productCards).length > 0,
      { timeout: 20000, timeoutMsg: 'Products not loaded' }
    );
  }

  async open() {
    await super.open();
    await this.waitForPageLoad();
  }

  async getProductCount() {
    const products = await this.productCards;
    return products.length;
  }

  async getProductNames() {
    const names = [];
    const cards = await this.productCards;
    for (const card of cards) {
      const nameEl = await card.$('h5[data-test="product-name"]');
      const text = await nameEl.getText();
      names.push(text.trim());
    }
    return names;
  }

  async getProductPrices() {
    const prices = [];
    const cards = await this.productCards;
    for (const card of cards) {
      const priceEl = await card.$('span[data-test="product-price"]');
      const text = await priceEl.getText();
      const clean = text.replace(/[^\d.,]/g, '').replace(',', '.').trim();
      prices.push(parseFloat(clean));
    }
    return prices;
  }

  async clickProductByName(productName) {
    const cards = await this.productCards;
    for (const card of cards) {
      const nameEl = await card.$('h5[data-test="product-name"]');
      const name = await nameEl.getText();
      if (name.trim() === productName) {
        await card.waitForClickable({ timeout: 5000 });
        await card.click();
        await browser.waitUntil(
          async () => (await browser.getUrl()).includes('/product/'),
          { timeout: 10000, timeoutMsg: `Product "${productName}" not found` }
        );
        return;
      }
    }
    throw new Error(`Product "${productName}" not found in catalog`);
  }

  async clickFirstProduct() {
    const nameEl = await this.productNames[0];
    await nameEl.waitForClickable({ timeout: 5000 });
    await nameEl.click();
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/product/'),
      { timeout: 10000 }
    );
  }

  async sortBy(value) {
    await this.sortSelect.selectByAttribute('value', value);
    await this.waitForPageLoad();
  }

  async getSortSelectValue() {
    return await this.sortSelect.getProperty('value');
  }

  async search(query) {
    await this.searchInput.waitForDisplayed({ timeout: 5000 });
    await this.searchInput.setValue(query);
    await this.searchButton.click();
    await this.waitForSearchResults();
  }

  async waitForSearchResults() {
    await browser.waitUntil(
      async () => (await this.productCards).length > 0,
      { timeout: 10000, timeoutMsg: 'Search results not loaded' }
    );
  }
}

module.exports = new ProductLinePage();