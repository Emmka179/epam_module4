const BasePage = require('./BasePage');

class ProductLinePage extends BasePage {
  constructor() {
    super('/');
  }

  get productCards() { return $$('a.card[data-test^="product-"]'); }
  get productNames() { return $$('h5[data-test="product-name"]'); }
  get productPrices() { return $$('[data-test="product-price"]'); }
  get searchInput() { return $('[data-test="search-query"]'); }
  get searchButton() { return $('[data-test="search-submit"]'); }
  get sortSelect() { return $('[data-test="sort"]'); }
  get searchCompleted() { return $('[data-test="search_completed"]'); }
  get filterCompleted() { return $('[data-test="filter_completed"]'); }
  get sortingCompleted() { return $('[data-test="sorting_completed"]'); }

  productTitle(productName) {
    return $(`//h5[@data-test="product-name"][normalize-space()="${productName}"]`);
  }

  categoryCheckbox(category) {
    return $(`//label[normalize-space()="${category}"]/input`);
  }

  async open() {
    await super.open();
    await this.waitForElement($('h5[data-test="product-name"]'));
  }

  async search(productName) {
    await this.searchInput.setValue(productName);
    await this.searchButton.click();
    await this.searchCompleted.waitForExist();
  }

  async filterByCategory(category) {
    await this.categoryCheckbox(category).waitForClickable();
    await this.categoryCheckbox(category).click();
    await this.filterCompleted.waitForExist();
  }

  async sortBy(value) {
    await this.sortSelect.selectByAttribute('value', value);
    await this.sortingCompleted.waitForExist();
  }

  async openProduct(productName) {
    await this.productTitle(productName).waitForClickable();
    await this.productTitle(productName).click();
  }

  async getProductNames() {
    const names = [];
    for (const element of await this.productNames) {
      names.push(await element.getText());
    }
    return names;
  }

  async getProductPrices() {
    const prices = [];
    for (const element of await this.productPrices) {
      const text = await element.getText();
      prices.push(Number(text.replace('$', '')));
    }
    return prices;
  }

  async getProductLinks() {
    const links = [];
    for (const card of await this.productCards) {
      links.push(await card.getAttribute('href'));
    }
    return links;
  }
}

module.exports = new ProductLinePage();
