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

  async getPageTitle() {
    return await browser.getTitle();
  }

  async waitForPageToLoad() {
    await browser.waitUntil(
      async () => await browser.execute(
        () => document.readyState === 'complete'
      ),
      {
        timeout: 10000,
        timeoutMsg: 'Page did not load completely'
      }
    );
  }

  async waitForElement(element, timeout = 5000) {
    await element.waitForDisplayed({ timeout });
  }

  async getCurrentUrl() {
    return await browser.getUrl();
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