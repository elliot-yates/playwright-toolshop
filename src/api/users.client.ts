import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Customer } from '../data/users';

export class UsersClient {
  constructor(private readonly request: APIRequestContext) {}

  async register(customer: Customer): Promise<void> {
    const response = await this.request.post('/users/register', { data: customer });
    await this.checkResponse(response, 'Register');
  }

  // Returns the token that proves the user is logged in.
  async login(email: string, password: string): Promise<string> {
    const response = await this.request.post('/users/login', { data: { email, password } });
    await this.checkResponse(response, 'Login');
    const body = (await response.json()) as { access_token: string };
    return body.access_token;
  }

  private async checkResponse(response: APIResponse, action: string): Promise<void> {
    if (!response.ok()) {
      throw new Error(`${action} failed: ${response.status()} ${await response.text()}`);
    }
  }
}
