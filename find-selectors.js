const { remote } = require('webdriverio');

(async () => {
  const browser = await remote({
    capabilities: {
      browserName: 'chrome'
    }
  });

  await browser.url('https://practicesoftwaretesting.com/');
  await browser.pause(3000);

  // Find all elements with data-test attribute
  const elements = await browser.$$('[data-test]');
  console.log('=== Elements with data-test attribute ===');
  for (const el of elements) {
    const attr = await el.getAttribute('data-test');
    const tag = await el.getTagName();
    const text = await el.getText();
    console.log(`data-test="${attr}" | tag: ${tag} | text: "${text.substring(0, 50)}"`);
  }

  await browser.deleteSession();
})();
