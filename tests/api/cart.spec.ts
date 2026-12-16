import { test, expect, type APIRequestContext } from '@playwright/test';

/**
 * Requirement: Sprint 5 user story "Checkout – Cart Review", AC2 (update quantity).
 *
 * Why the cart: it's the gateway to checkout and it holds the money. The UI
 * add-to-cart test covers *adding* an item; these tests cover the next step,
 * *changing the quantity* in the cart, which no UI test touches.
 *
 * Each test creates its own anonymous cart and deletes it afterwards, so
 * nothing is left behind on the shared site. No sign-in or personal data needed.
 */

type Product = { id: string; name: string; price: number };

let cartId: string;
let product: Product;

async function getCart(request: APIRequestContext) {
  const response = await request.get(`/carts/${cartId}`);
  expect(response.status()).toBe(200);
  return response.json();
}

test.beforeEach(async ({ request }) => {
  // Pick an in-stock, non-rental product from the catalogue instead of
  // hard-coding an ID: the demo data is reseeded and IDs change.
  const products = await (await request.get('/products')).json();
  product = products.data.find((p: any) => p.in_stock && !p.is_rental);
  expect(product, 'need an in-stock product to test with').toBeTruthy();

  // Chain: create a cart, then put one of the product in it.
  const created = await request.post('/carts');
  expect(created.status()).toBe(201);
  cartId = (await created.json()).id;

  const added = await request.post(`/carts/${cartId}`, {
    data: { product_id: product.id, quantity: 1 },
  });
  expect(added.status()).toBe(200);
});

test.afterEach(async ({ request }) => {
  if (cartId) await request.delete(`/carts/${cartId}`);
});

test.describe('PUT /carts/{id}/product/quantity', () => {
  test('updates the quantity of an item in the cart (AC2)', async ({ request }) => {
    const response = await request.put(`/carts/${cartId}/product/quantity`, {
      data: { product_id: product.id, quantity: 3 },
    });
    expect(response.status()).toBe(200);

    // Read the cart back: still one line, now quantity 3, at the catalogue price.
    // (The API doesn't return totals; quantity and price are what the totals
    // are calculated from. The UI cart test checks the displayed line total.)
    const cart = await getCart(request);
    expect(cart.cart_items).toHaveLength(1);
    expect(cart.cart_items[0]).toEqual(
      expect.objectContaining({ product_id: product.id, quantity: 3 }),
    );
    expect(cart.cart_items[0].product.price).toBe(product.price);
  });

  test('rejects a quantity of 0 and leaves the cart unchanged', async ({ request }) => {
    const response = await request.put(`/carts/${cartId}/product/quantity`, {
      data: { product_id: product.id, quantity: 0 },
    });

    // 422 = understood but failed validation, and the error names the field.
    expect(response.status()).toBe(422);
    const body = await response.json();
    expect(Object.keys(body.errors)).toEqual(['quantity']);

    // A rejected request must not change anything: quantity is still 1.
    const cart = await getCart(request);
    expect(cart.cart_items).toHaveLength(1);
    expect(cart.cart_items[0].quantity).toBe(1);
  });
});
