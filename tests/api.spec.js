const { test, expect } = require('@playwright/test');
const data = require('../fixtures/test-data');

test.describe('API', () => {
  test('POST /api/login returns a token for valid credentials', async ({ request }) => {
    const res = await request.post('/api/login', { data: data.users.valid });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.token).toBeTruthy();
    expect(body.username).toBe('qa_user');
  });

  test('POST /api/login rejects bad credentials with 401', async ({ request }) => {
    const res = await request.post('/api/login', { data: data.users.wrongPassword });
    expect(res.status()).toBe(401);
  });

  test('POST /api/login returns 403 for a locked user', async ({ request }) => {
    const res = await request.post('/api/login', { data: data.users.locked });
    expect(res.status()).toBe(403);
  });

  test('POST /api/login returns 400 when fields are missing', async ({ request }) => {
    const res = await request.post('/api/login', { data: {} });
    expect(res.status()).toBe(400);
  });

  test('GET /api/products requires a token', async ({ request }) => {
    const res = await request.get('/api/products');
    expect(res.status()).toBe(401);
  });

  test('GET /api/products returns the catalogue when authorised', async ({ request }) => {
    const login = await (await request.post('/api/login', { data: data.users.valid })).json();
    const res = await request.get('/api/products', { headers: { Authorization: `Bearer ${login.token}` } });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(data.products);
  });

  test('unknown API routes return 404', async ({ request }) => {
    expect((await request.get('/api/nope')).status()).toBe(404);
  });
});
