import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login', () => {
  test('shows an error and stays signed out for unknown credentials', async ({ page }) => {
    const login = new LoginPage(page);

    // Made-up data only: a unique address on the reserved example.com domain,
    // so we never hit (or lock out) a real or shared account.
    const email = `qa-brief-${Date.now()}@example.com`;
    const password = 'NotARealPassword123!';

    await login.goto();
    await login.login(email, password);

    await expect(login.error).toBeVisible();
    await expect(login.error).toContainText('Invalid email or password');

    // Still on the login page, and the header still offers "Sign in".
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByTestId('nav-sign-in')).toBeVisible();
  });
});
