# QA brief – Practice Software Testing

Playwright + TypeScript tests for https://practicesoftwaretesting.com.

- **UI tests** (`tests/ui/`): search, add to cart, failed login
- **API tests** (`tests/api/`): change cart quantity, one valid and one invalid request
- **Bug reports** (`bugs/BUG_REPORTS.md`): two bugs from https://with-bugs.practicesoftwaretesting.com

## How to run the tests

**Prerequisites:** Node.js 20 or later.

```bash
npm install
npx playwright install chromium

npm test                 # all tests (UI + API)
npm run test:ui          # UI tests only
npm run test:api         # API tests only
npm run test:headed      # UI tests in a visible browser
npm run test:bugs        # UI tests against the store with bugs (failures expected)
npm run report           # open the HTML report from the last run
```

## How I used AI

I used Claude to help write the tests, explore the store with bugs, and draft the bug reports. I also had Codex review the repo to get a second opinion, and then I decided which suggestions to keep.

One thing I rejected: Codex suggested adding a full checkout test. I didn't, because it wasn't part of the brief and it would create real orders on a shared site.

One thing I changed: my API tests were first going to be about payment. I switched them to the cart, because payment on this site only checks the format of the details, so it wasn't really testing the money part.

## What I'd test next

Next I'd test the cart totals with discounts, like the 15% discount for buying a rental with a regular item, because that's where money bugs would hide. I'd start with the API and then check what the customer sees in the UI.

After that I'd check the order total at checkout, to make sure the invoice matches the cart, and then add one UI test that goes through the whole checkout.
