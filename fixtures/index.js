const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const data = require('./test-data');

// Page objects as fixtures, plus a `loggedIn` fixture that starts on the products page.
const test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  loggedIn: async ({ page, loginPage, productsPage }, use) => {
    await loginPage.goto();
    await loginPage.login(data.users.valid.username, data.users.valid.password);
    await base.expect(productsPage.items).toHaveCount(data.products.length);
    await use(productsPage);
  },
});

module.exports = { test, expect: base.expect, data };
