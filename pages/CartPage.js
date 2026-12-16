export class CartPage {
  constructor(page) {
    this.page = page;
  }

   async addProduct(name) {
    // BEGIN
    await this.page.getByRole('link', { name }).click();
    await expect(this.page.getByRole('heading', { name })).toBeVisible();
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const row = this.page.getByRole('link', { name });
    await row.getByRole('button', { name: 'Delete' }).click();
    // END
  }

  async clear() {
    // BEGIN
    await this.page.getByRole('button', { name: 'Clear cart' }).click();
    // END
  }
}
