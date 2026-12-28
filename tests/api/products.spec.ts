import { readJson } from '../../src/api/read-json';
import type { ProductPage } from '../../src/api/products.client';
import { apiMessages } from '../../src/data/messages';
import { expect, test } from '../../src/fixtures/test';

test.describe('Products API', () => {
  test('returns one product by its ID', async ({ productsClient }) => {
    const product = await productsClient.getAnyProduct();

    const response = await productsClient.getProduct(product.id);

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
      id: product.id,
      name: product.name,
      price: product.price,
    });
  });

  test('returns 404 for a product that does not exist', async ({ productsClient }) => {
    const response = await productsClient.getProduct('does-not-exist');

    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({ message: apiMessages.notFound });
  });

  test('sorts products by price, low to high', async ({ productsClient }) => {
    const response = await productsClient.getProductsByPriceLowToHigh();

    const products = await readJson<ProductPage>(response);
    const prices = products.data.map((product) => product.price);
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual(sortedPrices);
  });

  test('returns only products in the price range', async ({ productsClient }) => {
    const response = await productsClient.getProductsInPriceRange(10, 30);

    const products = await readJson<ProductPage>(response);
    const prices = products.data.map((product) => product.price);
    expect(prices.length).toBeGreaterThan(0);
    expect(Math.min(...prices)).toBeGreaterThanOrEqual(10);
    expect(Math.max(...prices)).toBeLessThanOrEqual(30);
  });
});
