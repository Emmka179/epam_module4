const path = require('path');
require('dotenv').config({ path: './test/.env' });

const isHeadless = process.env.HEADLESS === 'true';

exports.config = {
  runner: 'local',
  specs: ['./test/specs/**/*.{test,spec}.js'],
  cacheDir: path.join(__dirname, '.wdio-cache'),
  maxInstances: 1,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: [
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--window-size=1920,1080',
        '--disable-password-manager-reauthentication',
        '--disable-save-password-bubble',
        '--disable-features=PasswordManager,PasswordGeneration,PasswordLeakDetection',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-popup-blocking',
        ...(isHeadless ? ['--headless=new'] : [])
      ],
      prefs: {
        'credentials_enable_service': false,
        'profile.password_manager_enabled': false,
        'profile.password_manager_leak_detection': false,
        'profile.default_content_setting_values.notifications': 2,
        'profile.default_content_setting_values.popups': 2,
        'autofill.profile_enabled': false,
        'autofill.credit_card_enabled': false,
        'autofill.enabled': false
      }
    }
  }],
  logLevel: 'info',
  bail: 0,
  baseUrl: 'https://practicesoftwaretesting.com',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false
    }]
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 120000
  },
  before: function () {
    global.assert = require('chai').assert;
    global.should = require('chai').should();
    global.expect = require('chai').expect;
  },
  afterTest: async function (test, context, { passed }) {
    if (!passed) {
      const fs = require('fs');
      const dir = './test/screenshots';
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      await browser.saveScreenshot(`${dir}/${test.title.replace(/\s+/g, '-')}-${Date.now()}.png`);
    }
  }
};