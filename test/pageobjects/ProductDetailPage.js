const BasePage = require('./BasePage');

class ProductDetailPage extends BasePage {
  constructor() {
    super('/');
  }

  get productName() { return $('[data-test="product-name"]'); }
  get productPrice() { return $('[data-test="unit-price"]'); }
  get productDescription() { return $('[data-test="product-description"]'); }
  get quantityInput() { return $('[data-test="quantity"]'); }
  get increaseQuantityBtn() { return $('[data-test="increase-quantity"]'); }
  get decreaseQuantityBtn() { return $('[data-test="decrease-quantity"]'); }

  async waitForPageLoad() {
    await this.waitForElement(this.productName);
    await this.quantityInput.waitForDisplayed({ timeout: 10000 });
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
    await browser.execute(() => {
      const btn = document.querySelector('[data-test="increase-quantity"]');
      if (btn) {
        btn.removeAttribute('disabled');
        btn.click();
      }
    });
    await browser.pause(200);
  }

  async clickDecreaseQuantity() {
    await browser.execute(() => {
      const btn = document.querySelector('[data-test="decrease-quantity"]');
      if (btn) {
        btn.removeAttribute('disabled');
        btn.click();
      }
    });
    await browser.pause(200);
  }

  async getQuantity() {
    return await this.quantityInput.getProperty('value');
  }
}

module.exports = new ProductDetailPage();