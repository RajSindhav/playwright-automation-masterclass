const views = ['login', 'products', 'cart', 'checkout', 'done'];
const state = { token: null, products: [], cart: [] };
const $ = (id) => document.getElementById(id);

function show(name) {
  views.forEach((v) => ($('view-' + v).hidden = v !== name));
  $('cart-link').hidden = !state.token;
  $('logout').hidden = !state.token;
}

function money(n) { return '$' + n.toFixed(2); }

function renderCount() {
  document.querySelector('[data-test="cart-count"]').textContent = state.cart.length;
}

function renderProducts() {
  const [key, dir] = $('sort').value.split('-');
  const list = [...state.products].sort((a, b) => {
    const r = key === 'name' ? a.name.localeCompare(b.name) : a.price - b.price;
    return dir === 'asc' ? r : -r;
  });
  $('product-list').innerHTML = '';
  list.forEach((p) => {
    const inCart = state.cart.some((c) => c.id === p.id);
    const el = document.createElement('div');
    el.className = 'card row';
    el.dataset.test = 'product';
    el.innerHTML = `<span data-test="product-name">${p.name}</span>
      <span data-test="product-price">${money(p.price)}</span>
      <button data-test="${inCart ? 'remove' : 'add'}-${p.id}">${inCart ? 'Remove' : 'Add to cart'}</button>`;
    el.querySelector('button').onclick = () => {
      state.cart = inCart ? state.cart.filter((c) => c.id !== p.id) : [...state.cart, p];
      renderCount(); renderProducts();
    };
    $('product-list').appendChild(el);
  });
}

function renderCart() {
  $('cart-items').innerHTML = state.cart.length ? '' : '<p data-test="cart-empty">Your cart is empty</p>';
  state.cart.forEach((p) => {
    const el = document.createElement('div');
    el.className = 'row';
    el.dataset.test = 'cart-item';
    el.innerHTML = `<span data-test="cart-item-name">${p.name}</span><span>${money(p.price)}</span>`;
    $('cart-items').appendChild(el);
  });
  const total = state.cart.reduce((s, p) => s + p.price, 0);
  document.querySelector('[data-test="cart-total"]').textContent = money(total);
}

$('login-btn').onclick = async () => {
  const err = $('login-error');
  err.hidden = true;
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: $('username').value, password: $('password').value }),
  });
  const body = await res.json();
  if (!res.ok) { err.textContent = body.error; err.hidden = false; return; }
  state.token = body.token;
  const p = await fetch('/api/products', { headers: { Authorization: 'Bearer ' + state.token } });
  state.products = await p.json();
  renderProducts(); show('products');
};

$('sort').onchange = renderProducts;
$('cart-link').onclick = () => { renderCart(); show('cart'); };
$('continue').onclick = () => show('products');
$('checkout-btn').onclick = () => show('checkout');
$('logout').onclick = () => {
  state.token = null; state.cart = []; renderCount();
  $('username').value = ''; $('password').value = '';
  show('login');
};
$('place-order').onclick = () => {
  const err = $('checkout-error');
  const missing = ['first', 'last', 'zip'].find((id) => !$(id).value.trim());
  if (state.cart.length === 0) { err.textContent = 'Your cart is empty'; err.hidden = false; return; }
  if (missing) {
    err.textContent = { first: 'First name is required', last: 'Last name is required', zip: 'Postal code is required' }[missing];
    err.hidden = false; return;
  }
  err.hidden = true;
  state.cart = []; renderCount(); show('done');
};
$('back').onclick = () => { renderProducts(); show('products'); };
show('login');
