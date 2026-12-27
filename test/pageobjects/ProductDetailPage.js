const BasePage = require('./BasePage');

class ProductDetailPage extends BasePage {
  get productName() { return $('h1[data-test="product-name"]'); }
  get productPrice() { return $('[data-test="unit-price"]'); }
  get productCategory() { return $('[aria-label="category"]'); }
  get specifications() { return $('[data-test="product-specs"]'); }
  get quantityInput() { return $('[data-test="quantity"]'); }
  get addToCartButton() { return $('[data-test="add-to-cart"]'); }
  get addToWishlistButton() { return $('[data-test="add-to-favorites"]'); }
  get message() { return $('.toast-message'); }

  async getProductName() {
    await this.waitForElement(this.productName);
    return await this.productName.getText();
  }

  async getProductPrice() {
    return Number(await this.productPrice.getText());
  }

  async getSpecifications() {
    await this.waitForElement(this.specifications);
    return await this.specifications.getText();
  }

  async getProductCategories(links) {
    const categories = [];
    for (const link of links) {
      await this.openUrl(link);
      await this.waitForElement(this.productCategory);
      categories.push(await this.productCategory.getText());
    }
    return categories;
  }

  async addToWishlist() {
    await this.addToWishlistButton.waitForClickable();
    await this.addToWishlistButton.click();
  }

  async addToCart(quantity) {
    await this.quantityInput.waitForClickable({ timeoutMsg: 'Product is out of stock' });
    await this.quantityInput.click();
    await browser.keys(['Control', 'a']);
    await this.quantityInput.addValue(quantity);
    await this.addToCartButton.click();
  }

  async getMessage() {
    await this.waitForElement(this.message);
    return await this.message.getText();
  }
}

module.exports = new ProductDetailPage();
