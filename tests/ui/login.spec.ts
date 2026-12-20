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

  test('shows an error when the login request is rejected', async ({
    loginPage,
    page,
  }) => {
    await page.route('**/login.htm*', async (route) => {
      if (route.request().method() !== 'POST') {
        await route.continue();
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<!doctype html><html><body><div id="rightPanel"><p class="error">Invalid credentials</p></div></body></html>',
      });
    });

    await loginPage.goto();
    await loginPage.login('invalid-playwright-user', 'invalid-password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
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
