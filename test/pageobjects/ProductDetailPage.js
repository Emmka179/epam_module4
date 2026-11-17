// Product Detail Page Object - PracticeSoftwareTesting

class ProductDetailPage {
  // Селекторы
  get productName() { return $('[data-test="product-name"]'); }
  get productPrice() { return $('[data-test="unit-price"]'); } // Цена на странице деталей
  get productDescription() { return $('[data-test="product-description"]'); }
  get co2Rating() { return $('[data-test="co2-rating-badge"]'); }
  get specificationsTable() { return $('[data-test="product-specs"]'); }
  get quantityInput() { return $('[data-test="quantity"]'); }
  get increaseQuantityBtn() { return $('[data-test="increase-quantity"]'); }
  get decreaseQuantityBtn() { return $('[data-test="decrease-quantity"]'); }
  get addToCartBtn() { return $('[data-test="add-to-cart"]'); }
  get addToFavouritesBtn() { return $('[data-test="add-to-favorites"]'); }
  get compareBtn() { return $('[data-test="add-to-compare"]'); }
  get backToProductsLink() { return $('a[href="/"]'); }

  // Действия
  async waitForPageLoad() {
    await this.productName.waitForDisplayed({ timeout: 10000 });
  }

  async getProductName() {
    return await this.productName.getText();
  }

  async getProductPrice() {
    return await this.productPrice.getText();
  }

  async getProductDescription() {
    return await this.productDescription.getText();
  }

  // Изменение количества
  async setQuantity(quantity) {
    await this.quantityInput.setValue(String(quantity));
  }

  async increaseQuantity() {
    await this.increaseQuantityBtn.click();
    await browser.pause(200);
  }

  async decreaseQuantity() {
    await this.decreaseQuantityBtn.click();
    await browser.pause(200);
  }

  async getQuantity() {
    return await this.quantityInput.getProperty('value');
  }

  // Добавление в корзину
  async addToCart() {
    await this.addToCartBtn.waitForDisplayed({ timeout: 5000 });
    await this.addToCartBtn.waitForClickable({ timeout: 5000 });
    await this.addToCartBtn.click();
    await browser.pause(1000); // Ждем уведомление/обновление корзины
  }

  // Навигация обратно
  async goBackToProducts() {
    await this.backToProductsLink.click();
    await browser.waitUntil(
      async () => !(await browser.getUrl()).includes('/product/'),
      { timeout: 5000 }
    );
  }

  // Проверки
  async isAddToCartBtnDisplayed() {
    return await this.addToCartBtn.isDisplayed();
  }

  async isAddToCartBtnEnabled() {
    return await this.addToCartBtn.isEnabled();
  }

  // Демонстрация getAttribute / getProperty
  async getAddToCartBtnAttribute(attr) {
    return await this.addToCartBtn.getAttribute(attr);
  }

  async getAddToCartBtnProperty(prop) {
    return await this.addToCartBtn.getProperty(prop);
  }

  // Демонстрация executeAsync
  async getPageLoadTimeAsync() {
    return await browser.executeAsync((done) => {
      const timing = window.performance.timing;
      done(timing.loadEventEnd - timing.navigationStart);
    });
  }
}

module.exports = new ProductDetailPage();