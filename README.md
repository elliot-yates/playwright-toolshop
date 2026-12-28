# Playwright Toolshop

[![Checks](https://github.com/elliot-yates/playwright-toolshop/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/elliot-yates/playwright-toolshop/actions/workflows/checks.yml)

UI and API tests for [Toolshop](https://practicesoftwaretesting.com), a practice store by Testsmith. Built with Playwright and TypeScript.

The UI tests cover login and user roles.

The API tests cover products, users and who can see the user list.

## Setup

You need Node 24.

```bash
npm ci
npx playwright install
cp .env.example .env
```

Then replace the placeholders in `.env` with an admin login.

## Commands

- `npm test` runs all the tests.
- `npm run test:api` runs only the API tests. They need no browser.
- `npm run check` runs the type check, lint and format check.

GitHub Actions runs the checks and the API tests on every pull request and after each merge to `main`.
