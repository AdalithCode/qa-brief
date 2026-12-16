import { expect, type Locator, type Page } from '@playwright/test';

/** Product overview page (the store's home page), including search. */
export class HomePage {
  readonly searchInput: Locator;
  readonly searchSubmit: Locator;
  readonly searchTerm: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByTestId('search-query');
    this.searchSubmit = page.getByTestId('search-submit');
    this.searchTerm = page.getByTestId('search-term');
    // Product cards carry data-test="product-<id>", but so do other elements
    // (product-name, product-price), so the card's <a> tag narrows it down.
    this.productCards = page.locator('a.card[data-test^="product-"]');
    this.productNames = page.getByTestId('product-name');
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.productCards.first()).toBeVisible();
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchSubmit.click();
    // The app flags the results container with data-test="search_completed"
    // once the search request has returned, so we wait on that, not on a timer.
    await expect(this.page.getByTestId('search_completed')).toBeVisible();
  }

  /** Opens the first product on the page and returns its name. */
  async openFirstProduct(): Promise<string> {
    const card = this.productCards.first();
    const name = (await card.getByTestId('product-name').innerText()).trim();
    await card.click();
    return name;
  }
}
