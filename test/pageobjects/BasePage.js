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

  async waitForElement(element) {
    await element.waitForDisplayed();
  }
}

module.exports = BasePage;