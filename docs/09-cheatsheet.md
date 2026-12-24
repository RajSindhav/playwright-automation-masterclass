# 9. Cheat sheet and common errors

## Locators

```js
page.getByRole('button', { name: 'Log in' })
page.getByLabel('Username')
page.getByText('Thank you')
page.getByTestId('login')
page.locator('#cart-link')
```

## Actions

```js
await el.click();
await el.fill('text');
await el.selectOption('price-asc');
await el.check();
await page.goto('/');
```

## Assertions (all auto-retry)

```js
await expect(el).toBeVisible();
await expect(el).toHaveText('exact text');
await expect(el).toContainText('part');
await expect(el).toHaveCount(4);
await expect(page).toHaveURL(/cart/);
```
Plain `expect(value).toBe(...)` does not retry. Use it for values you already have, such as an API status.

## Commands

```bash
npx playwright test                    # all
npx playwright test file.spec.js       # one file
npx playwright test -g "title"         # by name
npx playwright test --headed           # see the browser
npx playwright test --debug            # step through
npx playwright test --ui               # UI mode
npx playwright show-report             # HTML report
npx playwright codegen http://localhost:3100   # record actions as code
```

## Common errors

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `Executable doesn't exist ... playwright install` | Browser not downloaded | `npx playwright install chromium` |
| Test times out at `waiting for getByTestId(...)` | Wrong `testIdAttribute` or wrong id | Check `playwright.config.js` and the HTML attribute |
| `Cannot find module '@playwright/test'` | Dependencies not installed | `npm install` |
| `address already in use` on port 3100 | Old demo server still running | Stop it, or set another `PORT` |
| Test passes alone but fails with others | Tests share state | Make each test set up its own data |
| Passes locally, fails in CI | Timing or missing browser libraries | Download the trace; use `--with-deps` |
| `node` not recognized | Terminal opened before Node install | Open a new terminal or restart |

## Where to go next

- Reuse a signed-in session with `storageState`.
- Add Firefox and WebKit projects in the config.
- Add visual comparisons with `toHaveScreenshot()`.
- Run `npx playwright codegen` against a real site and refactor the output into page objects.
