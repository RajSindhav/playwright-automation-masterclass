class ProductsPage {
  constructor(page) {
    this.page = page;
    this.items = page.getByTestId('product');
    this.names = page.getByTestId('product-name');
    this.prices = page.getByTestId('product-price');
    this.sort = page.getByTestId('sort');
    this.cartCount = page.getByTestId('cart-count');
    this.cartLink = page.locator('#cart-link');
  }
  async add(id) { await this.page.getByTestId(`add-${id}`).click(); }
  async remove(id) { await this.page.getByTestId(`remove-${id}`).click(); }
  async sortBy(value) { await this.sort.selectOption(value); }
  async openCart() { await this.cartLink.click(); }
  async priceValues() {
    const texts = await this.prices.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}
module.exports = { ProductsPage };
