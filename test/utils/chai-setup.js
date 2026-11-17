/**
 * Chai Setup Utility
 * Настраивает все 3 интерфейса Chai: assert, should, expect
 * Импортируется в wdio.conf.js через mochaOpts.require
 */

const chai = require('chai');

// Включаем should() интерфейс глобально
// Это модифицирует Object.prototype, поэтому делаем это один раз
chai.should();

// Настройка для лучших сообщений об ошибках
chai.config.truncateThreshold = 0; // не обрезать длинные строки в diff
chai.config.includeStack = true;   // включать stack trace

// Экспортируем для явного использования если нужно
module.exports = chai;

// Также делаем доступными глобально (на случай если хук не сработал)
global.assert = chai.assert;
global.should = chai.should();
global.expect = chai.expect;

console.log('✅ Chai configured with all 3 interfaces: assert, should, expect');
