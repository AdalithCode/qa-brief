import type { Locator, Page } from '@playwright/test';

/** Cart step of checkout (/checkout). */
export class CartPage {
  readonly itemTitles: Locator;
  readonly itemQuantities: Locator;
  readonly itemPrices: Locator;
  readonly lineTotals: Locator;

  constructor(page: Page) {
    this.itemTitles = page.getByTestId('product-title');
    this.itemQuantities = page.getByTestId('product-quantity');
    this.itemPrices = page.getByTestId('product-price');
    this.lineTotals = page.getByTestId('line-price');
  }
}
