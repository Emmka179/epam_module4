/**
 * WDIO Config for Module 4
 * Framework: WDIO + Mocha + Chai
 */
const path = require('path');

exports.config = {
  // runner config
  runner: 'local',

  // test files
  specs: [
    './test/specs/**/*.test.js'
  ],

  // capabilities
  maxInstances: 1,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: [
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--window-size=1920,1080',
        // Disabled Google Push-ups (Password Manager, Save Password)
        '--disable-password-manager-reauthentication',
        '--disable-save-password-bubble',
        '--disable-autofill-keyboard-accessory-view',
        '--disable-features=AutofillServerCommunication,PasswordManager,PasswordGeneration,PasswordLeakDetection',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-popup-blocking',
        '--disable-translate',
        '--disable-background-networking',
        '--disable-background-timer-throttling',
        '--disable-renderer-backgrounding',
        '--disable-ipc-flooding-protection',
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

  // Test configs
  logLevel: 'info',
  bail: 0,
  baseUrl: 'https://practicesoftwaretesting.com', 
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // framework
  framework: 'mocha',

  // reporters
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false
    }]
  ],

  // mocha options
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
    require: [
      './test/utils/chai-setup.js' // Chai глобально
    ]
  },

  // services
  services: ['chromedriver'],

  // hookd
  beforeSession: function (config, capabilities, specs) {
    // глобальные требования chai для всех тестов
    require('./test/utils/chai-setup.js');
  },

  before: function (capabilities, specs) {
    // глобальные переменные для chai интерфейсов
    global.assert = require('chai').assert;
    global.should = require('chai').should();
    global.expect = require('chai').expect;
  },

  beforeTest: function (test, context) {
    // если нужно будет добавить логику перед тестом
  },

  afterTest: function (test, context, { error, result, duration, passed, retries }) {
    // скрин при падении
    if (!passed) {
      browser.saveScreenshot(`./test/screenshots/${test.title.replace(/\s+/g, '-')}-${Date.now()}.png`);
    }
  }
};