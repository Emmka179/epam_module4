/**
 * Products Page Object (Catalog) - SauceDemo
 * Демонстрирует: $$, click, isDisplayed, isExisting, waitForDisplayed,
 * getAttribute, getProperty, waitUntil
 */

class ProductsPage {
  // Селекторы
  get inventoryContainer() { return $('#inventory_container'); }
  get productList() { return $$('.inventory_item'); }
  get productNames() { return $$('.inventory_item_name'); }
  get productPrices() { return $$('.inventory_item_price'); }
  // На каталоге кнопки имеют data-test="add-to-cart-{product-slug}", используем ^=
  get addToCartButtons() { return $$('[data-test^="add-to-cart"]'); }
  get cartBadge() { return $('.shopping_cart_badge'); }
  get cartLink() { return $('.shopping_cart_link'); }
  get sortSelect() { return $('.product_sort_container'); }
  get menuButton() { return $('#react-burger-menu-btn'); }
  get logoutLink() { return $('#logout_sidebar_link'); }

  // Действия
  async waitForPageLoad() {
    await this.inventoryContainer.waitForDisplayed({ timeout: 10000 });
    // waitUntil пример - ждем пока загрузятся продукты
    await browser.waitUntil(
      async () => (await this.productList).length > 0,
      { timeout: 5000, timeoutMsg: 'Products not loaded' }
    );
  }

  // Получение списка продуктов
  async getProductCount() {
    const products = await this.productList;
    return products.length;
  }

  async getProductNames() {
    const names = [];
    for (const el of await this.productNames) {
      names.push(await el.getText());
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

  // Добавление в корзину по имени продукта (через глобальный селектор - надежнее)
  async addProductToCartByName(productName) {
    // SauceDemo: data-test="add-to-cart-{slug}" где slug = название в нижнем регистре с дефисами
    const slug = productName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const btn = await $(`[data-test="add-to-cart-${slug}"]`);
    await btn.waitForDisplayed({ timeout: 5000 });
    await btn.waitForClickable({ timeout: 5000 });
    await btn.click();
    // Небольшая пауза для стабильности после клика
    await browser.pause(500);
  }

  // Демонстрация getAttribute / getProperty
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

  // Сортировка
  async sortBy(value) {
    await this.sortSelect.selectByAttribute('value', value);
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
  }

  // Меню / Logout
  async openMenu() {
    await this.menuButton.click();
    await this.logoutLink.waitForDisplayed({ timeout: 3000 });
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/'),
      { timeout: 5000, timeoutMsg: 'Logout failed' }
    );
  }

  // Проверки
  async isProductDisplayed(productName) {
    const products = await this.productList;
    for (const product of products) {
      const nameEl = await product.$('.inventory_item_name');
      const name = await nameEl.getText();
      if (name === productName) {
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
