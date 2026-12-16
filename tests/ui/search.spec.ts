import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Product search', () => {
  test('returns only products whose name matches the search term', async ({ page }) => {
    const home = new HomePage(page);
    const term = 'pliers';

    await home.goto();
    await home.search(term);

    // The page confirms what was searched for.
    await expect(home.searchTerm).toHaveText(term);

    // At least one result, and every result name contains the term.
    // Checking every name (not just "something appeared") is what catches
    // a search that silently returns unfiltered products.
    // expect.poll re-reads the list until it passes, so a list that is still
    // being re-rendered can't cause a one-off false failure.
    await expect
      .poll(async () => {
        const names = (await home.productNames.allInnerTexts()).map((n) => n.trim().toLowerCase());
        return names.length > 0 && names.every((n) => n.includes(term));
      }, { message: `every result name should contain "${term}"` })
      .toBe(true);
  });
});
