# 5. Page Objects and fixtures

## The problem

If ten tests all contain `page.getByTestId('username').fill(...)` and a developer renames that attribute, you fix ten places.

## Page Object Model

Put each screen in a class. Locators are defined once; actions are methods.

```js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.submit   = page.getByTestId('login');
    this.error    = page.getByTestId('login-error');
  }
  async goto() { await this.page.goto('/'); }
  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.submit.click();
  }
}
```

Rules this project follows:

- Page objects hold **locators and actions**, not assertions. Assertions stay in the tests so a test shows what is being verified.
- One class per screen: `LoginPage`, `ProductsPage`, `CartPage`, `CheckoutPage`.

## Fixtures

A fixture prepares something for a test and cleans up afterwards. Playwright's `page` is a built-in fixture. We add our own in `fixtures/index.js`:

```js
const test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  loggedIn: async ({ loginPage, productsPage }, use) => {
    await loginPage.goto();
    await loginPage.login('qa_user', 'Test@1234');
    await use(productsPage);   // the test runs here
  },
});
```

A test that needs a logged-in shopper just asks for it:

```js
test('sorts by price low to high', async ({ loggedIn }) => {
  await loggedIn.sortBy('price-asc');
  ...
});
```

Everything before `use(...)` is setup. Anything after it would be teardown.

## Why not log in through the UI in every test?

Here it costs little. In a real project, you would log in once through the API or save the browser's signed-in state (`storageState`) and reuse it. That is a good next step to learn.

Next: [API testing](06-api-testing.md).
