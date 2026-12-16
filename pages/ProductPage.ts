import { expect, type Locator, type Page } from '@playwright/test';

/** Product detail page. */
export class ProductPage {
  readonly name: Locator;
  readonly unitPrice: Locator;
  readonly addToCartButton: Locator;
  readonly cartQuantityBadge: Locator;
  readonly toast: Locator;

  constructor(private readonly page: Page) {
    this.name = page.getByTestId('product-name');
    this.unitPrice = page.getByTestId('unit-price');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.cartQuantityBadge = page.getByTestId('cart-quantity');
    // The toast has no data-test attribute, so this is one of two text-based locators.
    this.toast = page.getByText('Product added to shopping cart.');
  }

  async addToCart() {
    await expect(this.addToCartButton).toBeEnabled();
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.page.getByTestId('nav-cart').click();
    await expect(this.page).toHaveURL(/\/checkout/);
  }
}
