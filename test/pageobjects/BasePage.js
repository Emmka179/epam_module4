// Base Page Object - common functionality for all pages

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

  // Common wait for specific element
  async waitForElement(element, timeout = 5000) {
    await element.waitForDisplayed({ timeout });
  }

  // Get current URL
  async getCurrentUrl() {
    return await browser.getUrl();
  }

  // Check if element is displayed
  async isElementDisplayed(element) {
    try {
      return await element.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  // Check if element exists in DOM
  async isElementExisting(element) {
    try {
      return await element.isExisting();
    } catch (e) {
      return false;
    }
  }
}

module.exports = BasePage;
