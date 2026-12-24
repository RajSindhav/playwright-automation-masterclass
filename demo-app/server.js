// Tiny demo shop used as the system under test. No dependencies.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3100;
const PUBLIC = path.join(__dirname, 'public');

const USERS = {
  qa_user: { password: 'Test@1234', locked: false },
  locked_user: { password: 'Test@1234', locked: true },
};

const PRODUCTS = [
  { id: 1, name: 'Test Backpack', price: 29.99 },
  { id: 2, name: 'Bug Report T-Shirt', price: 15.5 },
  { id: 3, name: 'Regression Hoodie', price: 49.0 },
  { id: 4, name: 'Smoke Test Mug', price: 9.99 },
];

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

function json(res, code, body) {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch { resolve(null); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/api/login' && req.method === 'POST') {
    const body = await readBody(req);
    if (!body) return json(res, 400, { error: 'Invalid JSON' });
    const user = USERS[body.username];
    if (!body.username || !body.password) return json(res, 400, { error: 'Username and password are required' });
    if (!user || user.password !== body.password) return json(res, 401, { error: 'Username and password do not match' });
    if (user.locked) return json(res, 403, { error: 'This user has been locked out' });
    return json(res, 200, { token: 'demo-token-' + body.username, username: body.username });
  }

  if (url.pathname === '/api/products' && req.method === 'GET') {
    if (!(req.headers.authorization || '').startsWith('Bearer demo-token-')) {
      return json(res, 401, { error: 'Unauthorized' });
    }
    return json(res, 200, PRODUCTS);
  }

  if (url.pathname.startsWith('/api/')) return json(res, 404, { error: 'Not found' });

  const file = url.pathname === '/' ? '/index.html' : url.pathname;
  const full = path.normalize(path.join(PUBLIC, file));
  if (!full.startsWith(PUBLIC) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404); return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(full)] || 'text/plain' });
  fs.createReadStream(full).pipe(res);
});

server.listen(PORT, () => console.log(`Demo shop running on http://localhost:${PORT}`));
