const BasePage = require('./BasePage');

class ProductLinePage extends BasePage {
  constructor() {
    super('/');
  }

  get productCards() { return $$('[data-test^="product-"]'); }
  get productNames() { return $$('[data-test^="product-"] h5[data-test="product-name"]'); }
  get productPrices() { return $$('[data-test^="product-"] span[data-test="product-price"]'); }

  get sortSelect() { return $('select[data-test="sort"]'); }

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

  async clickProductByName(productName) {
    const products = await this.productCards;
    for (const product of products) {
      const nameEl = this.getNameInCard(product);
      if ((await nameEl.getText()).trim() === productName) {
        await nameEl.click();
        break;
      }
    }
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/product/'),
      { timeout: 10000, timeoutMsg: `Product "${productName}" not found` }
    );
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
    await browser.pause(1000);
  }

  async getSortSelectValue() {
    return await this.sortSelect.getProperty('value');
  }

  async search(query) {
    await this.header.search(query);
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