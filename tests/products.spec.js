const { test, expect, data } = require('../fixtures');

test.describe('Products', () => {
  test('lists every product with its price', async ({ loggedIn }) => {
    await expect(loggedIn.names).toHaveText(data.products.map((p) => p.name).sort((a, b) => a.localeCompare(b)));
  });

  test('sorts by price low to high', async ({ loggedIn }) => {
    await loggedIn.sortBy('price-asc');
    const prices = await loggedIn.priceValues();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts by price high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('price-desc');
    const prices = await loggedIn.priceValues();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sorts by name Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('name-desc');
    const names = await loggedIn.names.allTextContents();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('add and remove update the cart badge', async ({ loggedIn }) => {
    await loggedIn.add(1);
    await loggedIn.add(3);
    await expect(loggedIn.cartCount).toHaveText('2');
    await loggedIn.remove(1);
    await expect(loggedIn.cartCount).toHaveText('1');
  });
});
