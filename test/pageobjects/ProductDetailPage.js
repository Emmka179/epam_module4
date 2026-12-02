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
    const current = await this.getQuantity();
    await this.increaseQuantityBtn.waitForDisplayed({ timeout: 10000 });
    await browser.execute(() => {
      const btn = document.querySelector('[data-test="increase-quantity"]');
      if (btn) {
        btn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
    });
    await browser.waitUntil(
      async () => (await this.getQuantity()) !== current,
      { timeout: 5000, timeoutMsg: 'Quantity did not increase' }
    );
  }

  async clickDecreaseQuantity() {
    const current = await this.getQuantity();
    await this.decreaseQuantityBtn.waitForDisplayed({ timeout: 10000 });
    await browser.execute(() => {
      const btn = document.querySelector('[data-test="decrease-quantity"]');
      if (btn) {
        btn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
    });
    await browser.waitUntil(
      async () => (await this.getQuantity()) !== current,
      { timeout: 5000, timeoutMsg: 'Quantity did not decrease' }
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