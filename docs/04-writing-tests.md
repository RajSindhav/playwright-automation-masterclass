# 4. Write your first test

## Anatomy of a test

```js
const { test, expect } = require('@playwright/test');

test('wrong password shows an error', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('qa_user');
  await page.getByTestId('password').fill('nope');
  await page.getByTestId('login').click();
  await expect(page.getByTestId('login-error')).toHaveText('Username and password do not match');
});
```

Line by line:

- `test(...)` defines one test. The text is its name in reports.
- `async ({ page })`: Playwright gives each test a **fresh browser page** through a fixture called `page`. Tests never share state.
- `await`: every browser action takes time and returns a promise. Forgetting `await` is the most common beginner bug.
- `page.goto('/')`: opens `baseURL + '/'`.
- `getByTestId(...)`, `.fill`, `.click`: find an element, then act on it.
- `expect(...).toHaveText(...)`: an **assertion**. It keeps retrying until it passes or times out (5 seconds by default). This built-in waiting is what makes Playwright tests stable.

## Choosing locators

Best to worst:

1. `getByRole('button', { name: 'Log in' })`: matches how users and screen readers see the page.
2. `getByLabel`, `getByText`, `getByPlaceholder`.
3. `getByTestId`: a dedicated attribute (we use it because the demo app provides `data-test`).
4. CSS or XPath: only if nothing else works. They break easily.

## Grouping and setup

```js
test.describe('Login', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });
  test('...', async ({ page }) => { /* starts already on the login page */ });
});
```

`describe` groups tests. `beforeEach` runs before each one.

## Data-driven tests

`tests/checkout.spec.js` loops over a list to create three validation tests from one template. Each gets its own name, so a failure tells you exactly which field broke.

## Exercise

Add a test to `tests/login.spec.js`: logging in with the right username and an **empty** password should show "Username and password are required". Run it with `npx playwright test -g "empty password"`. Then break the expected text on purpose, watch it fail, and read the report.

Next: [Page Objects and fixtures](05-page-objects-and-fixtures.md).
