const { test, expect } = require('../fixtures');

test.describe('Cart', () => {
  test('shows the selected items and the correct total', async ({ loggedIn, cartPage }) => {
    await loggedIn.add(1); // 29.99
    await loggedIn.add(2); // 15.50
    await loggedIn.openCart();
    await expect(cartPage.itemNames).toHaveText(['Test Backpack', 'Bug Report T-Shirt']);
    await expect(cartPage.total).toHaveText('$45.49');
  });

  test('empty cart shows a message and a zero total', async ({ loggedIn, cartPage }) => {
    await loggedIn.openCart();
    await expect(cartPage.empty).toBeVisible();
    await expect(cartPage.total).toHaveText('$0.00');
  });

  test('cart contents survive going back to shopping', async ({ loggedIn, cartPage }) => {
    await loggedIn.add(4);
    await loggedIn.openCart();
    await cartPage.continueShopping.click();
    await expect(loggedIn.cartCount).toHaveText('1');
  });
});
