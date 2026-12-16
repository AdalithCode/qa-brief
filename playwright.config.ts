import { defineConfig, devices } from '@playwright/test';

/**
 * The store is a shared public demo site, so the suite is deliberately gentle:
 * one worker, no parallel runs, and at most one retry on CI.
 *
 * BASE_URL can point the UI tests at another copy of the store, e.g.
 *   BASE_URL=https://with-bugs.practicesoftwaretesting.com npx playwright test --project=ui
 * and API_URL does the same for the API tests.
 */
const BASE_URL = process.env.BASE_URL ?? 'https://practicesoftwaretesting.com';
const API_URL = process.env.API_URL ?? 'https://api.practicesoftwaretesting.com';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // The store marks elements with data-test="..." (not data-testid), so getByTestId() uses that.
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: BASE_URL },
    },
    {
      // The same UI tests pointed at the store with bugs. Not part of `npm test`
      // or CI: here failures are expected, and they show the tests catch real bugs.
      // Run with: npm run test:bugs
      name: 'ui-with-bugs',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://with-bugs.practicesoftwaretesting.com' },
    },
    {
      // API tests use Playwright's request fixture: no browser is launched.
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: API_URL,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
