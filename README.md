# Playwright Toolshop

UI and API tests for [Toolshop](https://practicesoftwaretesting.com), a practice store by Testsmith. Built with Playwright and TypeScript.

The first tests cover login and user roles.

## Setup

You need Node 24.

```bash
npm ci
npx playwright install
cp .env.example .env
```

Then replace the placeholders in `.env` with an admin login.

## Commands

- `npm test` runs the tests.
- `npm run check` runs the type check, lint and format check.
