const ProductLinePage = require('../pageobjects/ProductLinePage');
const languages = require('../testdata/languages.json');

describe('Guest Preferences', () => {
  beforeEach(async () => {
    await ProductLinePage.open();
  });

  languages.forEach((language) => {
    it(`should change language to ${language.name}`, async () => {
      await ProductLinePage.header.selectLanguage(language.code);
      await ProductLinePage.header.waitForHomeText(language.homeText);
      const homeText = await ProductLinePage.header.homeLink.getText();
      homeText.should.equal(language.homeText);
    });
  });
});
