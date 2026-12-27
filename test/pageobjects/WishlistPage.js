const BasePage = require('./BasePage');

class WishlistPage extends BasePage {
  constructor() {
    super('/account/favorites');
  }

  productTitle(productName) {
    return $(`//h5[@data-test="product-name"][normalize-space()="${productName}"]`);
  }

  deleteButton(productName) {
    return $(`//div[starts-with(@data-test, "favorite-")][.//h5[normalize-space()="${productName}"]]//button[@data-test="delete"]`);
  }

  async isProductInWishlist(productName) {
    try {
      await this.productTitle(productName).waitForDisplayed({ timeout: 5000 });
      return true;
    } catch (error) {
      return false;
    }
  }

  async removeProduct(productName) {
    await this.open();
    if (await this.isProductInWishlist(productName)) {
      await this.deleteButton(productName).click();
      await this.productTitle(productName).waitForDisplayed({ reverse: true });
    }
  }
}

module.exports = new WishlistPage();
