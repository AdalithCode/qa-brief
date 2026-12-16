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
