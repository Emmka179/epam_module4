# Module 4: WDIO + Mocha + Chai

Автотесты для сайта [Practice Software Testing](https://practicesoftwaretesting.com/) по сценариям из feature-файла.

## Установка

```bash
npm install
```

Скопировать `test/.env.example` в `test/.env` и заполнить логин и пароль тестового пользователя.

## Запуск

```bash
npm test
```

Браузер открывается в обычном режиме. Для запуска без окна нужна переменная окружения `HEADLESS=true`.

## Тесты

8 тестов, по одному файлу на каждую фичу из `scenarios_final.txt`. Параметры лежат в `test/testdata`.

| № | Фича | Файл | Команда |
|---|---|---|---|
| 1 | Authentication Management | `loginPage.spec.js` | `npm run test:login` |
| 2 | Product Catalog | `productLinePage.spec.js` | `npm run test:catalog` |
| 3 | Product Details | `productDetailPage.spec.js` | `npm run test:details` |
| 4 | Wishlist / Favourites | `wishlistPage.spec.js` | `npm run test:wishlist` |
| 5 | Cart Operations for Authenticated Users | `cartPage.spec.js` | `npm run test:cart` |
| 6 | Checkout Process for Authenticated Users | `checkoutPage.spec.js` | `npm run test:checkout` |
| 7 | Cart Operations for Guest Users | `guestCartPage.spec.js` | `npm run test:guest-cart` |
| 8 | Guest Preferences | `homePage.spec.js` | `npm run test:language` |

## Allure-отчёт

```bash
npx allure-commandline generate allure-results -o allure-report --clean
npx allure-commandline open allure-report
```
