# Playwright Toolshop

UI and API tests for [Toolshop](https://practicesoftwaretesting.com), a practice store by Testsmith. Built with Playwright and TypeScript.

This is the project setup. Tests come next.

## Setup

You need Node 24.

```bash
npm ci
npx playwright install
cp .env.example .env
```

Then replace the placeholders in `.env`.

## Commands

- `npm test` runs the tests.
- `npm run check` runs the type check, lint and format check.
