import { test as base } from '@playwright/test';
import { UsersClient } from '../api/users.client';
import { HeaderComponent } from '../components/header.component';
import { env } from '../config/env';
import { buildCustomer, type Customer } from '../data/users';
import { LoginPage } from '../pages/login.page';

interface Fixtures {
  header: HeaderComponent;
  loginPage: LoginPage;
  usersClient: UsersClient;
  customer: Customer;
}

// Each fixture is created only for the tests that ask for it by name.
export const test = base.extend<Fixtures>({
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  usersClient: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({ baseURL: env.apiBaseUrl });
    await use(new UsersClient(request));
    await request.dispose();
  },

  // A new customer, registered through the API.
  customer: async ({ usersClient }, use) => {
    const customer = buildCustomer();
    await usersClient.register(customer);
    await use(customer);
  },
});

export { expect } from '@playwright/test';
