# Playwright Portfolio

A small, honest Playwright + TypeScript suite showing how I build and maintain test automation: page objects, resilient locators, API tests, type checking and CI.

## Stack

- Playwright Test (`@playwright/test`) with TypeScript
- Page Object Model for UI tests
- API tests against a public fake API (JSONPlaceholder)
- GitHub Actions: typecheck + test on every push/PR

## Structure

```
pages/            Page objects (LoginPage, InventoryPage)
tests/ui/         UI specs (saucedemo.com)
tests/api/        API specs (jsonplaceholder.typicode.com)
playwright.config.ts
.github/workflows/playwright.yml
```

## Run it

```bash
npm install
npx playwright install chromium
npm run typecheck
npm test            # everything
npm run test:ui     # UI only
npm run test:api    # API only
```

## What this demonstrates

- Role- and test-id-based locators instead of brittle CSS chains
- Reusable page objects with assertions kept in one place
- API tests that validate status, shape and data with no flake
- CI that fails on type errors before running a single test
- Traces and screenshots on failure for fast debugging

## Notes

- UI tests run against [saucedemo.com](https://www.saucedemo.com), a public demo store.
- API tests run against [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com), a public fake API.
- This repo is a working sample, not a client deliverable.
