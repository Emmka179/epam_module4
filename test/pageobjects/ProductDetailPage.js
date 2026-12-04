const BasePage = require('./BasePage');

class ProductDetailPage extends BasePage {
  constructor() {
    super();
  }

  get productName() { return $('[data-test="product-name"]'); }
  get productPrice() { return $('[data-test="unit-price"]'); }
  get productDescription() { return $('[data-test="product-description"]'); }
  get quantityInput() { return $('[data-test="quantity"]'); }
  get increaseQuantityBtn() { return $('[data-test="increase-quantity"]'); }
  get decreaseQuantityBtn() { return $('[data-test="decrease-quantity"]'); }
  get addToWishlistBtn() { return $('[data-test="add-to-favorites"]'); }
  get wishlistMessage() { return $('[data-test="wishlist-message"]'); }

  async openById(id) {
    await browser.url(`/product/${id}`);
  }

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
    await this._changeQuantity(this.increaseQuantityBtn, 'increase');
  }

  async clickDecreaseQuantity() {
    await this._changeQuantity(this.decreaseQuantityBtn, 'decrease');
  }

  async _changeQuantity(btn, action) {
    const current = await this.getQuantity();
    let expected;
    if (action === 'increase') {
      expected = String(Number(current) + 1);
    } else {
      expected = String(Number(current) - 1);
    }
    await btn.waitForClickable({ timeout: 10000 });
    await btn.scrollIntoView();
    await btn.click();
    await browser.waitUntil(
      async () => (await this.getQuantity()) === expected,
      { timeout: 5000, timeoutMsg: `Quantity did not ${action}` }
    );
  }

  async getQuantity() {
    return await this.quantityInput.getProperty('value');
  }

  async clickAddToWishlist() {
    await this.addToWishlistBtn.waitForDisplayed({ timeout: 5000 });
    await this.addToWishlistBtn.click();
    await this.addToWishlistBtn.waitForClickable({ timeout: 5000 });
  }

  async isAddedToWishlist() {
    const btn = await this.addToWishlistBtn;
    const classAttr = await btn.getAttribute('class');
    return classAttr.includes('active') || classAttr.includes('filled') || classAttr.includes('added');
  }
}

module.exports = new ProductDetailPage();