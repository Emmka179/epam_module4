/**
 * WDIO Configuration for Module 4
 * Framework: WDIO + Mocha + Chai
 */
const path = require('path');

exports.config = {
  //
  // ==================== Runner Configuration ====================
  //
  runner: 'local',

  //
  // ==================== Test Files ====================
  //
  specs: [
    './test/specs/**/*.test.js'
  ],

  //
  // ==================== Capabilities ====================
  //
  maxInstances: 1,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: [
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--window-size=1920,1080'
        // '--headless' // раскомментируй для headless режима
      ]
    }
  }],

  //
  // ==================== Test Configurations ====================
  //
  logLevel: 'info',
  bail: 0,
  baseUrl: 'https://www.saucedemo.com', // демо-сайт для практики (login + catalog)
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  //
  // ==================== Framework ====================
  //
  framework: 'mocha',

  //
  // ==================== Reporters ====================
  //
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false
    }]
  ],

  //
  // ==================== Mocha Options ====================
  //
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
    require: [
      './test/utils/chai-setup.js' // подключаем Chai глобально
    ]
  },

  //
  // ==================== Services ====================
  //
  services: ['chromedriver'],

  //
  // ==================== Hooks ====================
  //
  beforeSession: function (config, capabilities, specs) {
    // Глобальный require chai для всех тестов
    require('./test/utils/chai-setup.js');
  },

  before: function (capabilities, specs) {
    // Глобальные переменные для Chai интерфейсов
    global.assert = require('chai').assert;
    global.should = require('chai').should();
    global.expect = require('chai').expect;
  },

  beforeTest: function (test, context) {
    // Можно добавить логику перед каждым тестом
  },

  afterTest: function (test, context, { error, result, duration, passed, retries }) {
    // Скриншот при падении
    if (!passed) {
      browser.saveScreenshot(`./test/screenshots/${test.title.replace(/\s+/g, '-')}-${Date.now()}.png`);
    }
  }
};