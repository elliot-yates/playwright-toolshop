import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Customer } from '../data/users';
import { readJson } from './read-json';

export class UsersClient {
  constructor(private readonly request: APIRequestContext) {}

  register(customer: Customer): Promise<APIResponse> {
    return this.request.post('/users/register', { data: customer });
  }

  login(email: string, password: string): Promise<APIResponse> {
    return this.request.post('/users/login', { data: { email, password } });
  }

  logout(token: string): Promise<APIResponse> {
    return this.request.get('/users/logout', { headers: this.loginHeader(token) });
  }

  getProfile(token: string): Promise<APIResponse> {
    return this.request.get('/users/me', { headers: this.loginHeader(token) });
  }

  // Leave out the token to send the request without a login.
  getUsers(token?: string): Promise<APIResponse> {
    return this.request.get('/users', { headers: token ? this.loginHeader(token) : {} });
  }

  // Logs in and returns the token that proves who the user is.
  async getToken(email: string, password: string): Promise<string> {
    const body = await readJson<{ access_token: string }>(await this.login(email, password));
    return body.access_token;
  }

  private loginHeader(token: string) {
    return { Authorization: `Bearer ${token}` };
  }
}
