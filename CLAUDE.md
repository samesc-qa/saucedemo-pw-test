\# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This project uses **bun**, not npm — `bun.lock` is the lockfile (do not run `npm install`/`npx`, which would regenerate `package-lock.json` and create a second, conflicting lockfile). Use `bunx`/`bun run` rather than `npx`/`npm run`.

```bash
bunx playwright test                              # run all tests (chromium, firefox, webkit)
bunx playwright test tests/UI/login.spec.ts        # run a single file
bunx playwright test -g "Invalid Login Credentials" # run a single test by title
bunx playwright test --project=chromium            # run against one browser
bunx playwright show-report                        # view the HTML report after a run
```

CI (`.github/workflows/playwright.yml`) runs on push/PR to `main`/`master` using `bun install --frozen-lockfile` + `bunx playwright test`, matching local dev.

## Environment

Secrets/config live in `.env` (gitignored, never commit it) and are loaded via `dotenv` in `playwright.config.ts`:
- `BASE_URL` — saucedemo.com, used as Playwright's `baseURL` for UI tests
- `TEST_USERNAME` / `TEST_PASSWORD` — saucedemo login creds, defaulted as params in `LoginPage.sauceDemoLogin()`
- `API_KEY` — key for the reqres.in practice API tests; read via `process.env.API_KEY`, never hardcoded in test files

## Architecture

Two independent test surfaces under `tests/`, both run by the same Playwright config/`baseURL`:

- **`tests/UI/`** — saucedemo.com UI tests using the Page Object Model. Page objects live in `pages/` (`LoginPage`, `ShoppingCart`); specs instantiate them with the Playwright `page` fixture rather than driving locators directly.
- **`tests/API/`** — API practice tests against the external reqres.in API, using Playwright's built-in `request` fixture directly (no page objects). These target a different base URL (`https://reqres.in/api`) than the configured saucedemo `baseURL`, so requests use full URLs and an `x-api-key` header from `API_KEY`.

When adding new UI flows, follow the existing pattern: add/extend a page object in `pages/`, then consume it from a spec in `tests/UI/`.
