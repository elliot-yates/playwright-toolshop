import type { APIResponse } from '@playwright/test';

// Returns the data from a response, or stops with a clear message if the request failed.
export async function readJson<T>(response: APIResponse): Promise<T> {
  if (!response.ok()) {
    throw new Error(`${response.url()} returned ${response.status()}: ${await response.text()}`);
  }
  return (await response.json()) as T;
}
