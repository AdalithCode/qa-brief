import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { toCents } from '../../pages/money';

test.describe('Cart', () => {
  test('adding a product puts it in the cart with the right quantity and price', async ({ page }) => {
    const home = new HomePage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    // Pick the product from the page rather than hard-coding an ID:
    // the demo data is reseeded, so IDs change but the flow does not.
    await home.goto();
    const productName = await home.openFirstProduct();
    await expect(product.name).toHaveText(productName);
    const unitPrice = toCents(await product.unitPrice.innerText());

    await product.addToCart();

    // Three independent signals that the add worked:
    await expect(product.toast).toBeVisible();               // user feedback
    await expect(product.cartQuantityBadge).toHaveText('1'); // header badge

    await product.openCart();                                // the cart itself
    await expect(cart.itemTitles).toHaveCount(1);
    await expect(cart.itemTitles.first()).toContainText(productName);
    await expect(cart.itemQuantities.first()).toHaveValue('1');

    // Money: the cart must show the same price as the product page, and the
    // line total must be quantity x price. (This is what catches BUG-02.)
    expect(toCents(await cart.itemPrices.first().innerText())).toBe(unitPrice);
    expect(toCents(await cart.lineTotals.first().innerText())).toBe(unitPrice * 1);
  });
});
