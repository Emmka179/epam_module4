/**
 * Catalog Tests - Module 4
 * Сценарий 2: Product Catalog - Searching, Filtering, Sorting
 *
 * Демонстрирует все 3 интерфейса Chai:
 * - assert (TDD стиль)
 * - should (BDD стиль, chainable)
 * - expect (BDD стиль, chainable)
 *
 * Использует WDIO команды: $, $$, click, isDisplayed, isExisting,
 * waitForDisplayed, waitForExist, getAttribute, getProperty, waitUntil,
 * selectByAttribute
 */

const LoginPage = require('../pageobjects/LoginPage');
const ProductsPage = require('../pageobjects/ProductsPage');

describe('Feature: Product Catalog', () => {

  beforeEach(async () => {
    // Предусловие: пользователь залогинен и на странице каталога
    await LoginPage.open();
    await LoginPage.login('standard_user', 'secret_sauce');
    await ProductsPage.waitForPageLoad();
  });

  describe('Rule: Searching and viewing products', () => {

    it('should display product catalog using ASSERT interface', async () => {
      // ASSERT - проверка что каталог отображается
      const isDisplayed = await ProductsPage.inventoryContainer.isDisplayed();
      assert.isTrue(isDisplayed, 'Product catalog container should be displayed');

      // Количество продуктов (должно быть 6 на saucedemo)
      const count = await ProductsPage.getProductCount();
      assert.equal(count, 6, 'Should have 6 products in catalog');
    });

    it('should verify product names using SHOULD interface', async () => {
      const names = await ProductsPage.getProductNames();

      // SHOULD - chainable проверки массива
      names.should.be.an('array');
      names.should.have.lengthOf(6);
      names.should.include('Sauce Labs Backpack');
      names.should.include('Sauce Labs Bolt T-Shirt');
      names.should.include('Sauce Labs Onesie');
    });

    it('should verify product prices using EXPECT interface', async () => {
      const prices = await ProductsPage.getProductPrices();

      // EXPECT - проверки цен
      expect(prices).to.be.an('array');
      expect(prices).to.have.lengthOf(6);

      // Все цены должны быть строками с $
      prices.forEach(price => {
        expect(price).to.be.a('string');
        expect(price).to.match(/^\$\d+\.\d{2}$/);
      });
    });
  });

  describe('Rule: Filtering and sorting catalog', () => {

    // Тестовые данные для сортировки (как в сценариях)
    const sortOptions = [
      { value: 'az', label: 'Name (A to Z)', order: 'ascending' },
      { value: 'za', label: 'Name (Z to A)', order: 'descending' },
      { value: 'lohi', label: 'Price (low to high)', order: 'ascending' },
      { value: 'hilo', label: 'Price (high to low)', order: 'descending' }
    ];

    sortOptions.forEach(option => {
      it(`should sort products by ${option.label} using ASSERT`, async () => {
        // ASSERT интерфейс для сортировки
        await ProductsPage.sortBy(option.value);

        // Ждем обновления
        await browser.waitUntil(
          async () => (await ProductsPage.getSortSelectValue()) === option.value,
          { timeout: 3000, timeoutMsg: 'Sort not applied' }
        );

        const names = await ProductsPage.getProductNames();
        const sortedNames = [...names].sort((a, b) =>
          option.order === 'ascending' ? a.localeCompare(b) : b.localeCompare(a)
        );

        // Для price сортировки проверяем цены
        if (option.value === 'lohi' || option.value === 'hilo') {
          const prices = await ProductsPage.getProductPrices();
          const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
          const sortedPrices = [...numericPrices].sort((a, b) =>
            option.order === 'ascending' ? a - b : b - a
          );
          assert.deepEqual(numericPrices, sortedPrices, `Prices should be sorted ${option.order}`);
        } else {
          assert.deepEqual(names, sortedNames, `Names should be sorted ${option.order}`);
        }
      });

      it(`should sort products by ${option.label} using SHOULD`, async () => {
        await ProductsPage.sortBy(option.value);

        await browser.waitUntil(
          async () => (await ProductsPage.getSortSelectValue()) === option.value,
          { timeout: 3000 }
        );

        const currentValue = await ProductsPage.getSortSelectValue();
        currentValue.should.equal(option.value);

        // Проверка options в селекте
        const options = await ProductsPage.getSortSelectOptions();
        options.should.include(option.value);
      });

      it(`should sort products by ${option.label} using EXPECT`, async () => {
        await ProductsPage.sortBy(option.value);

        await browser.waitUntil(
          async () => (await ProductsPage.getSortSelectValue()) === option.value,
          { timeout: 3000 }
        );

        expect(await ProductsPage.getSortSelectValue()).to.equal(option.value);

        // Проверка что селект отображается
        const isDisplayed = await ProductsPage.sortSelect.isDisplayed();
        expect(isDisplayed).to.be.true;
      });
    });

    // Фильтрация по категориям - на saucedemo нет явных категорий,
    // но демонстрируем паттерн через поиск/сортировку
    it('should demonstrate filtering pattern using ASSERT', async () => {
      // На saucedemo нет фильтра категорий, но показываем как бы это выглядело
      // В реальном приложении: await ProductsPage.applyCategoryFilter('Hand Tools');

      // Проверяем что все продукты отображаются (без фильтра)
      const count = await ProductsPage.getProductCount();
      assert.isAtLeast(count, 1, 'Should have at least 1 product');
    });

    it('should demonstrate filtering pattern using SHOULD', async () => {
      const names = await ProductsPage.getProductNames();
      names.should.be.an('array').that.is.not.empty;
    });

    it('should demonstrate filtering pattern using EXPECT', async () => {
      const prices = await ProductsPage.getProductPrices();
      expect(prices).to.be.an('array').that.is.not.empty;
    });
  });

  describe('Product Details navigation', () => {

    it('should navigate to product details using ASSERT', async () => {
      const productName = 'Sauce Labs Backpack';

      // Клик на название продукта
      const products = await ProductsPage.productList;
      for (const product of products) {
        const nameEl = await product.$('.inventory_item_name');
        const name = await nameEl.getText();
        if (name === productName) {
          await nameEl.click();
          break;
        }
      }

      // Ждем загрузки страницы деталей
      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/inventory-item.html'),
        { timeout: 5000, timeoutMsg: 'Product details page not loaded' }
      );

      const url = await browser.getUrl();
      assert.include(url, '/inventory-item.html', 'Should navigate to product details');
      assert.include(url, 'id=', 'URL should contain product id');
    });

    it('should verify product details page elements using SHOULD', async () => {
      const productName = 'Sauce Labs Bolt T-Shirt';

      // Находим и кликаем
      const products = await ProductsPage.productList;
      for (const product of products) {
        const nameEl = await product.$('.inventory_item_name');
        const name = await nameEl.getText();
        if (name === productName) {
          await nameEl.click();
          break;
        }
      }

      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/inventory-item.html'),
        { timeout: 5000 }
      );

      // Проверяем элементы на странице деталей (SHOULD)
      // В WDIO v8 элементы нужно проверять через await isExisting()/isDisplayed() перед .should
      // На странице деталей кнопка имеет data-test="add-to-cart" (без суффикса продукта)
      const backButton = $('#back-to-products');
      (await backButton.isExisting()).should.be.true;
      (await backButton.isDisplayed()).should.be.true;

      const addToCartBtn = $('[data-test="add-to-cart"]');
      (await addToCartBtn.isExisting()).should.be.true;

      const priceEl = $('.inventory_details_price');
      (await priceEl.isExisting()).should.be.true;
      const priceText = await priceEl.getText();
      priceText.should.match(/^\$\d+\.\d{2}$/);
    });

    it('should verify product details using EXPECT', async () => {
      const productName = 'Sauce Labs Onesie';

      const products = await ProductsPage.productList;
      for (const product of products) {
        const nameEl = await product.$('.inventory_item_name');
        const name = await nameEl.getText();
        if (name === productName) {
          await nameEl.click();
          break;
        }
      }

      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/inventory-item.html'),
        { timeout: 5000 }
      );

      // EXPECT проверки
      const descEl = $('.inventory_details_desc');
      expect(await descEl.isExisting()).to.be.true;

      const descText = await descEl.getText();
      expect(descText).to.be.a('string').that.is.not.empty;

      // getAttribute / getProperty на странице деталей
      // На странице деталей кнопка имеет data-test="add-to-cart"
      const addBtn = $('[data-test="add-to-cart"]');
      const btnText = await addBtn.getText();
      expect(btnText).to.equal('Add to cart'); // на деталях текст с маленькой буквы

      const btnAttr = await addBtn.getAttribute('data-test');
      expect(btnAttr).to.equal('add-to-cart');
    });
  });

  describe('Cart operations from catalog', () => {

    beforeEach(async () => {
      // Очищаем корзину перед каждым тестом через localStorage
      await browser.execute(() => localStorage.clear());
      await browser.execute(() => sessionStorage.clear());
      // Перезагружаем страницу каталога для сброса UI
      await browser.refresh();
      await ProductsPage.waitForPageLoad();
    });

    it('should add product to cart and verify counter using ASSERT', async () => {
      const productName = 'Sauce Labs Backpack';
      await ProductsPage.addProductToCartByName(productName);

      const cartCount = await ProductsPage.getCartCount();
      assert.equal(cartCount, 1, 'Cart counter should be 1');
    });

    it('should add multiple products using SHOULD', async () => {
      // Используем продукты, которых еще нет в корзине (Backpack добавлен в предыдущем тесте)
      await ProductsPage.addProductToCartByName('Sauce Labs Bolt T-Shirt');
      await ProductsPage.addProductToCartByName('Sauce Labs Onesie');

      const cartCount = await ProductsPage.getCartCount();
      cartCount.should.equal(2);
    });

    it('should open cart page using EXPECT', async () => {
      await ProductsPage.addProductToCartByName('Sauce Labs Onesie');
      await ProductsPage.openCart();

      await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/cart.html'),
        { timeout: 5000 }
      );

      expect(await browser.getUrl()).to.include('/cart.html');
    });
  });
});