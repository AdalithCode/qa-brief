# Bug reports

**Environment:** https://with-bugs.practicesoftwaretesting.com (Toolshop v5.0 with bugs), desktop Chromium, Windows 10, not signed in.

---

## BUG-01: [Product overview] Price range filter has no effect

**Severity:** Medium · **Priority:** P2
**Requirement:** Product Overview, AC11: the product grid shows only products within the selected price range.

### Steps to reproduce
1. Go to https://with-bugs.practicesoftwaretesting.com.
2. In the **Price Range** slider in the left sidebar, drag the right (maximum) handle until the label reads **1 - 19**.
3. Wait for the product grid to reload.
4. Check the prices of the products shown.

### Expected result
Only products priced between $1 and $19 are shown. Bolt Cutters ($48.41) is not shown.

### Actual result
Bolt Cutters ($48.41) is still shown. The product grid doesn't change: the price filter has no effect.

![Price range 1 - 19, Bolt Cutters at $48.41 still listed](screenshots/bug-01-price-filter-ignored.jpg)

---

## BUG-02: [Cart] Item total shows $00.00 while the cart total is correct

**Severity:** High · **Priority:** P1
**Requirement:** Checkout – Cart Review, AC2: the item total and cart total are recalculated when the quantity changes.

### Steps to reproduce
1. Go to https://with-bugs.practicesoftwaretesting.com with an empty cart.
2. Click the **Wood Saw** product ($12.18).
3. Click **Add to cart**. The button is partly covered by *Add to favourites*, so click its left edge. An error message appears, but the item is added.
4. Click the **cart icon** in the header.
5. Change the item's **Quantity** to `3` and press **Tab**.

### Expected result
The item's Total shows **$36.54** (3 × $12.18), matching the cart Total.

### Actual result
The item's Total shows **$00.00**. The cart Total correctly shows $36.54.

![Item total $00.00 while the cart total is $36.54](screenshots/bug-02-cart-line-total.jpg)
