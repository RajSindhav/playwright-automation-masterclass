# 6. API testing

Playwright can call HTTP APIs directly, without a browser. This is much faster than UI tests and good for checking rules, status codes and error handling.

```js
const { test, expect } = require('@playwright/test');

test('POST /api/login rejects bad credentials with 401', async ({ request }) => {
  const res = await request.post('/api/login', { data: { username: 'qa_user', password: 'nope' } });
  expect(res.status()).toBe(401);
});
```

- `request` is a built-in fixture. It uses the `baseURL` from the config.
- `data` is sent as JSON.
- Check **status code first**, then the body.

## What `tests/api.spec.js` covers

| Case | Expected status |
| --- | --- |
| Valid login | 200 and a token |
| Wrong password | 401 |
| Locked user | 403 |
| Missing fields | 400 |
| Products without a token | 401 |
| Products with a token | 200 and the exact catalogue |
| Unknown route | 404 |

## Using a token

```js
const login = await (await request.post('/api/login', { data: users.valid })).json();
const res = await request.get('/api/products', { headers: { Authorization: `Bearer ${login.token}` } });
```

## Good habits

- Test the negative paths (401, 403, 400, 404), not only the happy path.
- Compare whole response bodies when the contract matters (`toEqual`).
- Keep API tests independent: each one logs in for itself.

Next: [Continuous integration](07-ci.md).
