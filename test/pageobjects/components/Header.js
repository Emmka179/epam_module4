class Header {
  get homeLink() { return $('[data-test="nav-home"]'); }
  get signInLink() { return $('[data-test="nav-sign-in"]'); }
  get userMenu() { return $('[data-test="nav-menu"]'); }
  get cartCounter() { return $('[data-test="cart-quantity"]'); }
  get languageButton() { return $('[data-test="language-select"]'); }

  languageOption(code) {
    return $(`[data-test="lang-${code}"]`);
  }

  async openLoginPage() {
    await this.signInLink.waitForClickable();
    await this.signInLink.click();
  }

  async waitForUserMenu() {
    await this.userMenu.waitForDisplayed({ timeoutMsg: 'User is not logged in' });
  }

  async getCartCount() {
    await this.cartCounter.waitForDisplayed();
    return Number(await this.cartCounter.getText());
  }

  async selectLanguage(code) {
    await this.languageButton.click();
    await this.languageOption(code).waitForClickable();
    await this.languageOption(code).click();
  }

  async waitForHomeText(text) {
    await browser.waitUntil(
      async () => (await this.homeLink.getText()) === text,
      { timeoutMsg: `Home link text did not change to ${text}` }
    );
  }
}

module.exports = Header;
