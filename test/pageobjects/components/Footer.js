
class Footer {
  // Locators - using actual data-test attributes from practicesoftwaretesting.com
  get exploreSection() {
    return $('[data-test="footer-explore"]');
  }

  get learnCoursesLink() {
    return $('[data-test="footer-learn-courses"]');
  }

  get learnSpectorLink() {
    return $('[data-test="footer-learn-spector"]');
  }

  get learnGithubLink() {
    return $('[data-test="footer-learn-github"]');
  }

  get copyright() {
    // Copyright text is in the footer but may not have data-test
    // We'll find it by text content
    return $('footer .container-fluid');
  }

  // Actions
  async clickLearnCourses() {
    await this.learnCoursesLink.waitForClickable({ timeout: 5000 });
    await this.learnCoursesLink.click();
  }

  async clickLearnSpector() {
    await this.learnSpectorLink.waitForClickable({ timeout: 5000 });
    await this.learnSpectorLink.click();
  }

  async clickLearnGithub() {
    await this.learnGithubLink.waitForClickable({ timeout: 5000 });
    await this.learnGithubLink.click();
  }

  // Checks
  async isExploreSectionDisplayed() {
    try {
      return await this.exploreSection.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isLearnCoursesLinkDisplayed() {
    try {
      return await this.learnCoursesLink.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isLearnSpectorLinkDisplayed() {
    try {
      return await this.learnSpectorLink.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isLearnGithubLinkDisplayed() {
    try {
      return await this.learnGithubLink.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async isCopyrightDisplayed() {
    try {
      return await this.copyright.isDisplayed();
    } catch (e) {
      return false;
    }
  }

  async getCopyrightText() {
    if (await this.isCopyrightDisplayed()) {
      return await this.copyright.getText();
    }
    return '';
  }

  // Get attribute/property demonstrations
  async getLearnCoursesLinkHref() {
    return await this.learnCoursesLink.getAttribute('href');
  }

  async getLearnCoursesLinkProperty(prop) {
    return await this.learnCoursesLink.getProperty(prop);
  }
}

module.exports = Footer;