class Header {
  get searchInput() {
    return $('[data-test="search-query"]');
  }

  get searchButton() {
    return $('[data-test="search-submit"]');
  }

  get cartBadge() {
    return $('[data-test="cart-count"]');
  }

  async search(query) {
    await this.searchInput.waitForDisplayed({ timeout: 5000 });
    await this.searchInput.setValue(query);
    await this.searchButton.click();
    await browser.pause(1000);
  }

  async getCartCount() {
    try {
      const text = await this.cartBadge.getText();
      return parseInt(text, 10) || 0;
    } catch (e) {
      return 0;
    }
  }
}

module.exports = Header;