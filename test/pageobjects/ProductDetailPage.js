const BasePage = require('./BasePage');

class ProductDetailPage extends BasePage {
  constructor() {
    super('/');
  }

  get productName() { return $('[data-test="product-name"]'); }
  get productPrice() { return $('[data-test="unit-price"]'); }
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

  async waitForPageLoad() {
    await this.waitForElement(this.productName);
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

  async clickIncreaseQuantity() {
    await this.increaseQuantityBtn.click();
    await browser.pause(200);
  }

  async clickDecreaseQuantity() {
    await this.decreaseQuantityBtn.click();
    await browser.pause(200);
  }

  async getQuantity() {
    return await this.quantityInput.getProperty('value');
  }

  async clickAddToCart() {
    await this.addToCartBtn.waitForDisplayed({ timeout: 5000 });
    await this.addToCartBtn.waitForClickable({ timeout: 5000 });
    await this.addToCartBtn.click();
    await browser.pause(1000);
  }

  async clickBackToProducts() {
    await this.backToProductsLink.click();
    await browser.waitUntil(
      async () => !(await browser.getUrl()).includes('/product/'),
      { timeout: 5000 }
    );
  }

  async isAddToCartBtnDisplayed() {
    return await this.isElementDisplayed(this.addToCartBtn);
  }

  async isAddToCartBtnEnabled() {
    return await this.addToCartBtn.isEnabled();
  }

  async getAddToCartBtnAttribute(attr) {
    return await this.addToCartBtn.getAttribute(attr);
  }

  async getAddToCartBtnProperty(prop) {
    return await this.addToCartBtn.getProperty(prop);
  }
}

module.exports = new ProductDetailPage();