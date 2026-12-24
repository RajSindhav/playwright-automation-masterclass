const { test, expect, data } = require('../fixtures');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.goto());

  test('valid user reaches the products page', async ({ loginPage, productsPage }) => {
    await loginPage.login(data.users.valid.username, data.users.valid.password);
    await expect(productsPage.items).toHaveCount(4);
  });

  test('wrong password shows an error', async ({ loginPage }) => {
    await loginPage.login(data.users.wrongPassword.username, data.users.wrongPassword.password);
    await expect(loginPage.error).toHaveText('Username and password do not match');
  });

  test('locked user is rejected', async ({ loginPage }) => {
    await loginPage.login(data.users.locked.username, data.users.locked.password);
    await expect(loginPage.error).toHaveText('This user has been locked out');
  });

  test('empty form asks for credentials', async ({ loginPage }) => {
    await loginPage.submit.click();
    await expect(loginPage.error).toHaveText('Username and password are required');
  });

  test('log out returns to the login form and clears the cart', async ({ page, loginPage, productsPage }) => {
    await loginPage.login(data.users.valid.username, data.users.valid.password);
    await productsPage.add(1);
    await page.locator('#logout').click();
    await expect(loginPage.submit).toBeVisible();
    await loginPage.login(data.users.valid.username, data.users.valid.password);
    await expect(productsPage.cartCount).toHaveText('0');
  });
});
