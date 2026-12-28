import { existsSync } from 'node:fs';

// Load .env if it exists. CI uses GitHub secrets instead.
if (existsSync('.env')) {
  process.loadEnvFile();
}

// Get a value, or stop with a clear message if it is missing.
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value === 'replace-me') {
    throw new Error(`Missing ${name}. Set it in .env, or in GitHub secrets for CI.`);
  }
  return value;
}

// Site addresses. The normal version is the default.
export const env = {
  uiBaseUrl: process.env.UI_BASE_URL || 'https://practicesoftwaretesting.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com',
};

// Only tests that need the admin login call this.
export function getAdminCredentials() {
  return {
    email: requireEnv('ADMIN_EMAIL'),
    password: requireEnv('ADMIN_PASSWORD'),
  };
}
