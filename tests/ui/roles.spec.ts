import { savedLogins } from '../../src/config/saved-logins';
import { expect, test } from '../../src/fixtures/test';

test.describe('Signed out', () => {
  test('account page sends the visitor to login', async ({ page, loginPage }) => {
    await page.goto('/account');

    await expect(page).toHaveURL('/auth/login');
    await expect(loginPage.loginButton).toBeVisible();
  });
});

test.describe('Customer', () => {
  test.use({ storageState: savedLogins.customer });

  test('menu has the account link but not the admin dashboard', async ({ page, header }) => {
    await page.goto('/');
    await header.openUserMenu();

    await expect(header.myAccountLink).toBeVisible();
    await expect(header.adminDashboardLink).toBeHidden();
  });

  test('cannot open the admin dashboard', async ({ page, header }) => {
    await page.goto('/admin/dashboard');

    await expect(page).toHaveURL('/auth/login');
    // Still signed in, so they were turned away because of their role.
    await expect(header.userMenu).toBeVisible();
  });
});

test.describe('Admin', () => {
  test.use({ storageState: savedLogins.admin });

  test('menu has the admin dashboard but not the account link', async ({ page, header }) => {
    await page.goto('/');
    await header.openUserMenu();

    await expect(header.adminDashboardLink).toBeVisible();
    await expect(header.myAccountLink).toBeHidden();
  });
});
