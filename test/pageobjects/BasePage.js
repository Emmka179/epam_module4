const Header = require('./components/Header');
const Footer = require('./components/Footer');

class BasePage {
  constructor(endpoint = '/') {
    this.endpoint = endpoint;
    this.header = new Header();
    this.footer = new Footer();
  }

  async open() {
    await browser.url(this.endpoint);
  }

  async waitForElement(element, timeout = 5000) {
    await element.waitForDisplayed({ timeout });
  }

  async isElementDisplayed(element) {
    try {
      return await element.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isElementExisting(element) {
    try {
      return await element.isExisting();
    } catch (e) {
      return false;
    }
  }
}

module.exports = BasePage;