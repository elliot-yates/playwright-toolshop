import { apiMessages } from '../../src/data/messages';
import { buildCustomer } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

test.describe('Users API', () => {
  test('new customer can register, log in and read their profile', async ({ usersClient }) => {
    const customer = buildCustomer();

    const registerResponse = await usersClient.register(customer);
    expect(registerResponse.status()).toBe(201);

    const token = await usersClient.getToken(customer.email, customer.password);
    const profileResponse = await usersClient.getProfile(token);
    expect(profileResponse.status()).toBe(200);

    const profile: unknown = await profileResponse.json();
    expect(profile).toMatchObject({
      first_name: customer.first_name,
      last_name: customer.last_name,
      email: customer.email,
    });
    expect(profile).not.toHaveProperty('password');
  });

  test('rejects an email that is already registered', async ({ usersClient, customer }) => {
    const response = await usersClient.register(customer);

    expect(response.status()).toBe(409);
    expect(await response.json()).toEqual({ email: [apiMessages.emailTaken] });
  });

  test('rejects a weak password', async ({ usersClient }) => {
    const customer = { ...buildCustomer(), password: 'short' };

    const response = await usersClient.register(customer);

    expect(response.status()).toBe(422);
    expect(await response.json()).toEqual({ password: apiMessages.passwordRules });
  });

  test('login stops working after logout', async ({ usersClient, customer }) => {
    const token = await usersClient.getToken(customer.email, customer.password);
    const before = await usersClient.getProfile(token);
    expect(before.status()).toBe(200);

    const logoutResponse = await usersClient.logout(token);
    expect(logoutResponse.status()).toBe(200);

    const after = await usersClient.getProfile(token);
    expect(after.status()).toBe(401);
  });
});
