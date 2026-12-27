import { randomUUID } from 'node:crypto';

// Field names match the Toolshop API.
export interface Customer {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

// The ID makes every customer unique. "Aa1!" meets the site's password rules.
export function buildCustomer(): Customer {
  const id = randomUUID();
  return {
    first_name: 'Test',
    last_name: 'Customer',
    email: `customer-${id}@example.com`,
    password: `Aa1!${id}`,
  };
}
