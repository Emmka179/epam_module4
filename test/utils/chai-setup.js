// Chai Setup Utility


const chai = require('chai');

// Включаем should() интерфейс глобально
chai.should();

// Настройка сообщений об ошибках
chai.config.truncateThreshold = 0; // не обрезать длинные строки в diff
chai.config.includeStack = true;   // включать stack trace

// Экспортируем chai для использования в тестах
module.exports = chai;

// Также делаем доступными глобально (на случай если хук не сработал)
global.assert = chai.assert;
global.should = chai.should();
global.expect = chai.expect;

console.log('✅ Chai configured with all 3 interfaces: assert, should, expect');
