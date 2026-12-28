import type { Page } from '@playwright/test';
import { getAdminCredentials } from '../../src/config/env';
import { savedLogins } from '../../src/config/saved-logins';
import { expect, test as setup } from '../../src/fixtures/test';

// Runs before the browsers. Logs in through the API and saves one login per role.

// The site keeps the login token in localStorage, under this name.
async function openSiteWithToken(page: Page, token: string) {
  await page.goto('/');
  await page.localStorage.setItem('auth-token', token);
  await page.reload();
}

setup('save the customer login', async ({ page, header, usersClient, customer }) => {
  const token = await usersClient.getToken(customer.email, customer.password);
  await openSiteWithToken(page, token);

  await expect(header.userMenu).toBeVisible();
  await page.context().storageState({ path: savedLogins.customer });
});

setup('save the admin login', async ({ page, header, usersClient }) => {
  const admin = getAdminCredentials();
  const token = await usersClient.getToken(admin.email, admin.password);
  await openSiteWithToken(page, token);

  await expect(header.userMenu).toBeVisible();
  await page.context().storageState({ path: savedLogins.admin });
});
