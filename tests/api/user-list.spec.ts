import { getAdminCredentials } from '../../src/config/env';
import { apiMessages } from '../../src/data/messages';
import { expect, test } from '../../src/fixtures/test';

test.describe('User list API', () => {
  test('returns 401 without a login', async ({ usersClient }) => {
    const response = await usersClient.getUsers();

    expect(response.status()).toBe(401);
    expect(await response.json()).toEqual({ message: apiMessages.notLoggedIn });
  });

  test('returns 403 for a customer', async ({ usersClient, customer }) => {
    const token = await usersClient.getToken(customer.email, customer.password);

    const response = await usersClient.getUsers(token);

    expect(response.status()).toBe(403);
    expect(await response.json()).toEqual({ message: apiMessages.notAllowed });
  });

  test('returns 200 for the admin', async ({ usersClient }) => {
    const admin = getAdminCredentials();
    const token = await usersClient.getToken(admin.email, admin.password);

    const response = await usersClient.getUsers(token);

    expect(response.status()).toBe(200);
  });
});
