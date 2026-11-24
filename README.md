# Module 4: WDIO + Mocha + Chai Framework

Автоматизация 2 сценариев Module 4: **Authentication Management** и **Product Catalog** на [PracticeSoftwareTesting](https://practicesoftwaretesting.com/).

## Стек
- **WDIO v8** + **Mocha** (BDD) + **Chai** (assert/should/expect)
- **ChromeDriver** через `wdio-chromedriver-service`
- **Allure** репортер

## Структура
```
module4/
├── package.json
├── wdio.conf.js
├── test/
│   ├── specs/
│   │   ├── auth.test.js       # 9 тестов (Сценарий 1)
│   │   └── catalog.test.js    # 24 теста (Сценарий 2)
│   ├── pageobjects/
│   │   ├── LoginPage.js
│   │   ├── ProductsPage.js
│   │   └── ProductDetailPage.js
│   └── utils/chai-setup.js
```

## Установка и запуск
```bash
cd module4
npm install
npm test              # все тесты
npm run test:auth     # только auth (9 тестов)
npm run test:catalog  # только catalog (24 теста)
npm run test:headed   # с открытым браузером
```

## Покрытие требований
| Требование | Статус |
|------------|--------|
| WDIO + Mocha setup | ✅ |
| Chai: assert, should, expect | ✅ (все 3 интерфейса) |
| WDIO команды (18+) | ✅ |
| Page Object Pattern | ✅ |
| 2 сценария Module 2 | ✅ |

## WDIO команды в тестах
`$`, `$$`, `click`, `setValue`, `addValue`, `isDisplayed`, `isExisting`, `waitForDisplayed`, `waitForExist`, `execute`, `executeAsync`, `waitUntil`, `setCookies`/`getCookies`/`deleteCookies`, `localStorage`/`sessionStorage`, `Actions` (hover), `getAttribute`/`getProperty`

## Chai интерфейсы
- **assert** — TDD: `assert.equal()`, `assert.isTrue()`
- **should** — BDD chainable: `value.should.equal()`, `(await el.isDisplayed()).should.be.true`
- **expect** — BDD chainable: `expect(value).to.equal()`, рекомендуемый

## Allure отчет
```bash
npx allure generate allure-results -o allure-report --clean
npx allure open allure-report
```

## Git / MR
```bash
git init && git add . && git commit -m "feat: WDIO+Mocha+Chai framework"
git remote add origin <url> && git push -u origin main
# Merge Request
```