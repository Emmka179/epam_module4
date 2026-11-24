class Header {
  get logo() {
    return $('[data-test="nav-home"]');
  }

  get categoriesButton() {
    return $('[data-test="nav-categories"]');
  }

  get handToolsLink() {
    return $('[data-test="nav-hand-tools"]');
  }

  get powerToolsLink() {
    return $('[data-test="nav-power-tools"]');
  }

  get otherLink() {
    return $('[data-test="nav-other"]');
  }

  get specialToolsLink() {
    return $('[data-test="nav-special-tools"]');
  }

  get rentalsLink() {
    return $('[data-test="nav-rentals"]');
  }

  get contactLink() {
    return $('[data-test="nav-contact"]');
  }

  get loginButton() {
    return $('[data-test="nav-sign-in"]');
  }

  get languageSelect() {
    return $('[data-test="language-select"]');
  }

  get cartBadge() {
    return $('[data-test="cart-count"]');
  }

  get cartLink() {
    return $('[data-test="cart-link"]');
  }

  get searchInput() {
    return $('[data-test="search-query"]');
  }

  get searchButton() {
    return $('[data-test="search-submit"]');
  }

  get searchReset() {
    return $('[data-test="search-reset"]');
  }

  get userMenu() {
    return $('[data-test="nav-account"]');
  }

  get logoutButton() {
    return $('[data-test="nav-sign-out"]');
  }

  async clickLogo() {
    await this.logo.waitForClickable({ timeout: 5000 });
    await this.logo.click();
  }

  async clickLogin() {
    await this.loginButton.waitForClickable({ timeout: 5000 });
    await this.loginButton.click();
  }

  async clickContact() {
    await this.contactLink.waitForClickable({ timeout: 5000 });
    await this.contactLink.click();
  }

  async clickUserMenu() {
    await this.userMenu.waitForClickable({ timeout: 5000 });
    await this.userMenu.click();
  }

  async clickLogout() {
    await this.logoutButton.waitForClickable({ timeout: 5000 });
    await this.logoutButton.click();
  }

  async clickCart() {
    await this.cartLink.waitForClickable({ timeout: 5000 });
    await this.cartLink.click();
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes('/cart'),
      { timeout: 5000, timeoutMsg: 'Cart page not loaded' }
    );
  }

  async search(query) {
    await this.searchInput.waitForDisplayed({ timeout: 5000 });
    await this.searchInput.setValue(query);
    await this.searchButton.click();
    await browser.pause(1000);
  }

  async clearSearch() {
    await this.searchReset.waitForClickable({ timeout: 5000 });
    await this.searchReset.click();
  }

  async isLogoDisplayed() {
    try {
      return await this.logo.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isLoginButtonDisplayed() {
    try {
      return await this.loginButton.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isContactLinkDisplayed() {
    try {
      return await this.contactLink.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isUserMenuDisplayed() {
    try {
      return await this.userMenu.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isCartBadgeDisplayed() {
    try {
      return await this.cartBadge.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async getCartCount() {
    if (await this.isCartBadgeDisplayed()) {
      const text = await this.cartBadge.getText();
      return parseInt(text, 10) || 0;
    }
    return 0;
  }

  async hoverUserMenu() {
    await this.userMenu.moveTo();
  }

  async getLogoAttribute(attr) {
    return await this.logo.getAttribute(attr);
  }

  async getLogoProperty(prop) {
    return await this.logo.getProperty(prop);
  }

  async getSearchInputAttribute(attr) {
    return await this.searchInput.getAttribute(attr);
  }

  async getSearchInputProperty(prop) {
    return await this.searchInput.getProperty(prop);
  }

  async getLoginButtonAttribute(attr) {
    return await this.loginButton.getAttribute(attr);
  }

  async getLoginButtonProperty(prop) {
    return await this.loginButton.getProperty(prop);
  }
}

module.exports = Header;