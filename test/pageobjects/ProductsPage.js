// Products Page Object (Catalog) - PracticeSoftwareTesting

class ProductsPage {
  // Селекторы
  // Карточки товаров - карточки с data-test="product-{id}"
  get productCards() { return $$('[data-test^="product-"]'); }
  // Названия внутри карточек - h5[data-test="product-name"] внутри карточки
  get productNames() { return $$('[data-test^="product-"] h5[data-test="product-name"]'); }
  // Цены внутри карточек - span[data-test="product-price"]
  get productPrices() { return $$('[data-test^="product-"] span[data-test="product-price"]'); }

  // Корзина в хедере
  get cartBadge() { return $('[data-test="cart-count"]'); }
  get cartLink() { return $('[data-test="cart-link"]'); }

  // Фильтры и сортировка (в сайдбаре)
  get sortSelect() { return $('select[data-test="sort"]'); }
  get searchInput() { return $('input[data-test="search-query"]'); }
  get searchButton() { return $('button[data-test="search-submit"]'); }

  // Категории, бренды, эко-фильтры (чекбоксы в сайдбаре)
  get categoryCheckboxes() { return $$('[data-test^="category-"] input[type="checkbox"]'); }
  get brandCheckboxes() { return $$('[data-test^="brand-"] input[type="checkbox"]'); }
  get ecoCheckboxes() { return $$('[data-test^="eco-"] input[type="checkbox"]'); }

  // Действия
  async waitForPageLoad() {
    // Ждем появления первой карточки товара
    await browser.waitUntil(
      async () => (await this.productCards).length > 0,
      { timeout: 20000, timeoutMsg: 'Products not loaded' }
    );
  }

  // Получение списка продуктов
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

  // Клик на продукт для перехода на страницу деталей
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
    // Ждем загрузки страницы деталей
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/product/'),
      { timeout: 10000, timeoutMsg: 'Product details page not loaded' }
    );
  }

  // Клик на первый продукт (fallback)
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

  // Сортировка
  async sortBy(value) {
    await this.sortSelect.selectByAttribute('value', value);
    // Ждем обновления списка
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

  // Поиск
  async search(query) {
    await this.searchInput.setValue(query);
    await this.searchButton.click();
    await browser.pause(1000);
  }

  // Фильтры по категориям/брендам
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

  // Корзина
  async getCartCount() {
    if (await this.cartBadge.isExisting()) {
      return parseInt(await this.cartBadge.getText(), 10);
    }
    return 0;
  }

  async openCart() {
    await this.cartLink.click();
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/cart'),
      { timeout: 5000 }
    );
  }

  // Проверки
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

  // Демонстрация executeAsync
  async getPageLoadTimeAsync() {
    return await browser.executeAsync((done) => {
      const timing = window.performance.timing;
      done(timing.loadEventEnd - timing.navigationStart);
    });
  }
}

module.exports = new ProductsPage();