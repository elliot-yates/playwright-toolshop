import { test as base, type APIRequestContext } from '@playwright/test';
import { ProductsClient } from '../api/products.client';
import { readJson } from '../api/read-json';
import { UsersClient } from '../api/users.client';
import { HeaderComponent } from '../components/header.component';
import { env } from '../config/env';
import { buildCustomer, type Customer } from '../data/users';
import { LoginPage } from '../pages/login.page';

interface Fixtures {
  header: HeaderComponent;
  loginPage: LoginPage;
  apiRequest: APIRequestContext;
  productsClient: ProductsClient;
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

  // Sends requests to the API address instead of the website address.
  apiRequest: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({ baseURL: env.apiBaseUrl });
    await use(request);
    await request.dispose();
  },

  productsClient: async ({ apiRequest }, use) => {
    await use(new ProductsClient(apiRequest));
  },

  usersClient: async ({ apiRequest }, use) => {
    await use(new UsersClient(apiRequest));
  },

  // A new customer, registered through the API.
  customer: async ({ usersClient }, use) => {
    const customer = buildCustomer();
    await readJson(await usersClient.register(customer));
    await use(customer);
  },
});

export { expect } from '@playwright/test';
