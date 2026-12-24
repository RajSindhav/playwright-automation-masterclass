class CartPage {
  constructor(page) {
    this.page = page;
    this.items = page.getByTestId('cart-item');
    this.itemNames = page.getByTestId('cart-item-name');
    this.total = page.getByTestId('cart-total');
    this.empty = page.getByTestId('cart-empty');
    this.checkout = page.getByTestId('checkout');
    this.continueShopping = page.getByTestId('continue-shopping');
  }
}
module.exports = { CartPage };
