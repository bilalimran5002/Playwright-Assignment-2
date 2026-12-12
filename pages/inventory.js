class InventoryPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    // cart icon is an <a> without href, so it has no link role
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  productCard(name) {
    return this.page.locator('.inventory_item').filter({ hasText: name });
  }

  async addToCart(name) {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async openProduct(name) {
    // the image and the title are both "View details for ..." buttons, either one works
    await this.page.getByRole('button', { name: `View details for ${name}`, exact: true }).first().click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
