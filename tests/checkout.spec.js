const { test, expect, data } = require('../fixtures');

test.describe('Checkout', () => {
  test('end to end: add item, check out, see confirmation', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.add(3);
    await loggedIn.openCart();
    await cartPage.checkout.click();
    await checkoutPage.fill(data.customer);
    await checkoutPage.placeOrder.click();
    await expect(checkoutPage.complete).toHaveText('Thank you for your order!');
  });

  for (const [missing, message] of [
    ['first', 'First name is required'],
    ['last', 'Last name is required'],
    ['zip', 'Postal code is required'],
  ]) {
    test(`validation: ${missing} is required`, async ({ loggedIn, cartPage, checkoutPage }) => {
      await loggedIn.add(1);
      await loggedIn.openCart();
      await cartPage.checkout.click();
      await checkoutPage.fill({ ...data.customer, [missing]: '' });
      await checkoutPage.placeOrder.click();
      await expect(checkoutPage.error).toHaveText(message);
    });
  }

  test('cannot place an order with an empty cart', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.openCart();
    await cartPage.checkout.click();
    await checkoutPage.fill(data.customer);
    await checkoutPage.placeOrder.click();
    await expect(checkoutPage.error).toHaveText('Your cart is empty');
  });
});
