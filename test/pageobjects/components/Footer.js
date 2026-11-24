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
}

module.exports = Footer;