import type { APIRequestContext, APIResponse } from '@playwright/test';
import { readJson } from './read-json';

export interface Product {
  id: string;
  name: string;
  price: number;
}

// The API returns products one page at a time.
export interface ProductPage {
  data: Product[];
}

export class ProductsClient {
  constructor(private readonly request: APIRequestContext) {}

  getProducts(): Promise<APIResponse> {
    return this.request.get('/products');
  }

  getProduct(id: string): Promise<APIResponse> {
    return this.request.get(`/products/${id}`);
  }

  getProductsByPriceLowToHigh(): Promise<APIResponse> {
    return this.request.get('/products', { params: { sort: 'price,asc' } });
  }

  getProductsInPriceRange(min: number, max: number): Promise<APIResponse> {
    return this.request.get('/products', { params: { between: `price,${min},${max}` } });
  }

  // For tests where any product will do.
  async getAnyProduct(): Promise<Product> {
    const products = await readJson<ProductPage>(await this.getProducts());
    const product = products.data[0];
    if (!product) {
      throw new Error('The product list is empty.');
    }
    return product;
  }
}
