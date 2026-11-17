# Module 4: WDIO + Mocha + Chai Test Automation Framework

Автоматизация тестовых сценариев для **Module 2** с использованием **WebdriverIO (WDIO)**, **Mocha** и **Chai**.

## 📋 Описание задания

Автоматизированы 2 сценария из Module 2:

1. **Authentication Management** - успешная аутентификация пользователя
2. **Product Catalog** - поиск, фильтрация, сортировка, навигация к деталям продукта

## 🛠 Технологический стек

| Инструмент | Версия | Назначение |
|------------|--------|------------|
| **WebdriverIO** | 8.38+ | Браузерная автоматизация |
| **Mocha** | 8.38+ | Test runner (BDD интерфейс) |
| **Chai** | 4.4+ | Assertion library (3 интерфейса) |
| **ChromeDriver** | 8.1+ | WebDriver для Chrome |

## 📁 Структура проекта

```
module4/
├── package.json              # Зависимости и скрипты
├── wdio.conf.js              # Конфигурация WDIO
├── README.md                 # Этот файл
└── test/
    ├── specs/
    │   ├── auth.test.js      # Тесты аутентификации (Сценарий 1)
    │   └── catalog.test.js   # Тесты каталога (Сценарий 2)
    ├── pageobjects/
    │   ├── LoginPage.js      # Page Object для login страницы
    │   └── ProductsPage.js   # Page Object для каталога продуктов
    └── utils/
        └── chai-setup.js     # Настройка Chai (3 интерфейса)
```

## 🚀 Установка и запуск

### Предварительные требования
- **Node.js** 18+ (проверь: `node --version`)
- **npm** 9+ (проверь: `npm --version`)
- **Chrome** браузер установлен

### Установка зависимостей

```bash
cd module4
npm install
```

### Запуск тестов

```bash
# Все тесты (headless по умолчанию в CI, но с окном локально)
npm test

# С открытым браузером (headed mode)
npm run test:headed

# Только тесты аутентификации
npm run test:auth

# Только тесты каталога
npm run test:catalog

# Конкретный spec файл
npm run test:spec -- test/specs/auth.test.js
```

## 🎯 Покрытие требований задания

### ✅ 1. Build a framework using WDIO and Mocha setup
- `wdio.conf.js` настроен с `framework: 'mocha'`
- `@wdio/mocha-framework` подключен
- `mochaOpts.ui: 'bdd'` для BDD синтаксиса

### ✅ 2. Chai library is set up and used
- `chai-setup.js` подключен через `mochaOpts.require`
- Все 3 интерфейса доступны глобально: `assert`, `should`, `expect`

### ✅ 3. Practice with Assert, Should, Expect interfaces
**auth.test.js:**
- `assert` - тесты успешного логина, негативные кейсы
- `should` - проверка элементов формы, ошибок
- `expect` - cookies, storage, execute/async, waitUntil

**catalog.test.js:**
- `assert` - сортировка, счетчик корзины
- `should` - массивы продуктов, навигация
- `expect` - детали продукта, открытие корзины

### ✅ 4. Understand the differences between interfaces

| Интерфейс | Стиль | Особенности | Когда использовать |
|-----------|-------|-------------|-------------------|
| **assert** | TDD | Функции: `assert.equal()`, `assert.isTrue()` | Классические проверки, совместимость с Node.js assert |
| **should** | BDD | Chainable, модифицирует `Object.prototype` | Читаемые цепочки: `value.should.equal(5)` |
| **expect** | BDD | Chainable, **не** модифицирует прототипы | Современные тесты, лучшие сообщения об ошибках |

### ✅ 5. Использование WDIO команд (все из списка)

| Команда | Где используется |
|---------|------------------|
| `$` / `$$` | Page Objects - селекторы |
| `click` | LoginPage.login(), ProductsPage.addProductToCartByName() |
| `setValue` | LoginPage.login() |
| `addValue` | LoginPage.appendToUsername() |
| `isDisplayed` | Множественные проверки видимости |
| `isExisting` | Проверки существования элементов |
| `waitForDisplayed` | Ожидание элементов |
| `waitForExist` | Ожидание появления в DOM |
| `execute()` | LoginPage.getPageTitleViaExecute() |
| `executeAsync()` | LoginPage.getPageLoadTimeAsync() |
| `waitUntil()` | Ожидание редиректов, сортировки |
| `setCookies()` | LoginPage.setTestCookie() |
| `getCookies()` | LoginPage.getTestCookie(), assert cookies |
| `deleteCookies()` | LoginPage.deleteTestCookie() |
| `Local/Session Storage` | LoginPage.setLocalStorage/getLocalStorage |
| `Actions` (hover) | LoginPage.hoverLoginButton() |
| `getAttribute()` / `getProperty()` | Проверка атрибутов vs свойств |

## 🌐 Тестовый стенд

Используется **[SauceDemo](https://www.saucedemo.com)** - официальный демо-сайт для практики автоматизации:

| Пользователь | Пароль | Описание |
|--------------|--------|----------|
| `standard_user` | `secret_sauce` | Стандартный пользователь |
| `locked_out_user` | `secret_sauce` | Заблокированный |
| `problem_user` | `secret_sauce` | С багами UI |
| `performance_glitch_user` | `secret_sauce` | Медленный |

## 📊 Отчетность

- **Spec Reporter** - вывод в консоль (по умолчанию)
- **Allure** - HTML отчеты в `allure-results/`

```bash
# Генерация Allure отчета
npx allure generate allure-results -o allure-report --clean
npx allure open allure-report
```

## 🔧 Полезные команды

```bash
# Проверить конфигурацию WDIO
npx wdio config

# Запуск в debug режиме
npm test -- --logLevel=debug

# Запуск конкретного теста по имени (grep)
npm test -- --mochaOpts.grep="should login"

# Параллельный запуск (maxInstances > 1 в wdio.conf.js)
```

## 🐛 Troubleshooting

| Проблема | Решение |
|----------|---------|
| `chromedriver` не найден | `npm install` подтянет `wdio-chromedriver-service` |
| Таймауты | Увеличь `waitforTimeout` в `wdio.conf.js` |
| Элементы не найдены | Проверь селекторы в DevTools (F12) |
| Headless не работает | Раскомментируй `--headless` в capabilities |

## 📝 Примеры использования Chai интерфейсов

```javascript
// ASSERT (TDD)
assert.equal(actual, expected, 'message');
assert.isTrue(condition);
assert.include(array, item);
assert.propertyVal(obj, 'prop', value);

// SHOULD (BDD) - требует chai.should()
value.should.equal(expected);
array.should.have.lengthOf(3);
obj.should.have.property('key', 'value');

// EXPECT (BDD) - рекомендуемый
expect(value).to.equal(expected);
expect(array).to.have.lengthOf(3);
expect(obj).to.have.property('key', 'value');
expect(promise).to.eventually.equal(value); // для промисов
```

## 🔗 Git / Merge Request

```bash
git init
git add .
git commit -m "feat: WDIO + Mocha + Chai framework for Module 4"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
# Создай Merge Request в GitHub/GitLab/Bitbucket
```

## ✅ Критерии приемки (Assessment Criteria)

| Критерий | Статус |
|----------|--------|
| WDIO, Mocha, Chai настроены | ✅ |
| Все 3 интерфейса Chai используются | ✅ (assert, should, expect) |
| WDIO команды из списка применены | ✅ (все 18+ команд) |
| Page Object Pattern | ✅ |
| Тесты покрывают 2 сценария Module 2 | ✅ |
| README с инструкциями | ✅ |

---

**Автор:** QA Intern  
**Дата:** 2024  
**Модуль:** Module 4 - Test Automation Framework