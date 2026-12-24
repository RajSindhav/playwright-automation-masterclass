class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.first = page.getByTestId('first-name');
    this.last = page.getByTestId('last-name');
    this.zip = page.getByTestId('postal-code');
    this.placeOrder = page.getByTestId('place-order');
    this.error = page.getByTestId('checkout-error');
    this.complete = page.getByTestId('order-complete');
  }
  async fill({ first = '', last = '', zip = '' }) {
    await this.first.fill(first);
    await this.last.fill(last);
    await this.zip.fill(zip);
  }
}
module.exports = { CheckoutPage };
