class Header {
  get cartBadge() {
    return $('[data-test="cart-count"]');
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