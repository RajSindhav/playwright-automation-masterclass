module.exports = {
  users: {
    valid: { username: 'qa_user', password: 'Test@1234' },
    locked: { username: 'locked_user', password: 'Test@1234' },
    wrongPassword: { username: 'qa_user', password: 'nope' },
  },
  products: [
    { id: 1, name: 'Test Backpack', price: 29.99 },
    { id: 2, name: 'Bug Report T-Shirt', price: 15.5 },
    { id: 3, name: 'Regression Hoodie', price: 49.0 },
    { id: 4, name: 'Smoke Test Mug', price: 9.99 },
  ],
  customer: { first: 'Raj', last: 'Sindhav', zip: '370205' },
};
