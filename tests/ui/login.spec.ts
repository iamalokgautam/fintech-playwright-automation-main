import { test, expect } from '../../src/fixtures/test-fixtures';
import { environment } from '../../config/environment';

test.describe('ParaBank login', () => {
  test('shows the customer login form', async ({ loginPage, page }) => {
    await loginPage.goto();

    await expect(
      page.getByRole('heading', { name: 'Customer Login' }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
  });

  test('rejects invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid-playwright-user', 'invalid-password');

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('accepts configured demo credentials', async ({ loginPage, page }) => {
    const { username, password } = environment.parabank;
    if (!username || !password) {
      test.skip(true, 'Set PARABANK_USERNAME and PARABANK_PASSWORD to run this test.');
      return;
    }

    await loginPage.goto();
    await loginPage.login(username, password);

    await expect(
      page.getByRole('heading', { name: 'Accounts Overview' }),
    ).toBeVisible();
  });
});
