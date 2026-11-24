class Footer {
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
    return $('footer .container-fluid');
  }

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

  async getLearnCoursesLinkHref() {
    return await this.learnCoursesLink.getAttribute('href');
  }

  async getLearnCoursesLinkProperty(prop) {
    return await this.learnCoursesLink.getProperty(prop);
  }
}

module.exports = Footer;