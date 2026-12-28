import { getAdminCredentials } from '../../src/config/env';
import { loginMessages } from '../../src/data/messages';
import { buildCustomer } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

test.describe('Login', () => {
  test('customer logs in and lands on their account', async ({
    page,
    loginPage,
    header,
    customer,
  }) => {
    await loginPage.goto();
    await loginPage.login(customer.email, customer.password);

    await expect(page).toHaveURL('/account');
    await expect(header.userMenu).toHaveText(`${customer.first_name} ${customer.last_name}`);
  });

  test('admin logs in and lands on the dashboard', async ({ page, loginPage, header }) => {
    const admin = getAdminCredentials();

    await loginPage.goto();
    await loginPage.login(admin.email, admin.password);

    await expect(page).toHaveURL('/admin/dashboard');
    await expect(header.userMenu).toBeVisible();
  });

  test('unknown email shows an error', async ({ page, loginPage, header }) => {
    // Never registered, so this cannot lock a real account.
    const stranger = buildCustomer();

    await loginPage.goto();
    await loginPage.login(stranger.email, stranger.password);

    await expect(loginPage.loginError).toHaveText(loginMessages.invalidLogin);
    await expect(page).toHaveURL('/auth/login');
    await expect(header.signInLink).toBeVisible();
  });

  test('empty form asks for an email and password', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();

    await expect(loginPage.emailError).toHaveText(loginMessages.emailRequired);
    await expect(loginPage.passwordError).toHaveText(loginMessages.passwordRequired);
  });
});
