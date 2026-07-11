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

## Conventions

**Page objects & selectors**
- One page object per page in `pages/`. Specs must not inline `page.getByRole(...)`/raw locators for actions that belong to a page — extend the existing page object instead (e.g. `InventoryPage`, `CheckoutPage`, `ItemDetailPage`).
- Prefer `[data-test="..."]` selectors over CSS classes or placeholder/visible text — Sauce Demo's `data-test` attributes are the stable test hooks and survive copy/CSS changes (see `CheckoutPage.ts`).

**Test structure**
- One behavior per `test()`. Don't chain unrelated actions (e.g. add-to-cart → remove → logout) into a single test; split into separate tests sharing a `beforeEach`.
- Happy-path and negative-path coverage for the same feature live in separate spec files (e.g. `checkout.spec.ts` / `checkout-negative.spec.ts`), not combined.

**Test data**
- Never hardcode credentials or form input in specs. Add a var to `.env`, default it as a page-object method param (see `LoginPage.sauceDemoLogin()`, `CheckoutPage.fillCustomerInfo()`), and reference it via `process.env.X!`.
- `.env.example` holds only blank placeholders, never real values — actual values live in `.env` (local, gitignored) and GitHub Actions Secrets (CI).
- Adding a new `.env` var means updating all three together: `.env.example` (blank), the `env:` block in `.github/workflows/playwright.yml` (`secrets.X`), and the actual repo secret (`gh secret set X --body "..."`).

**Verification**
- Run new/changed specs against the real site before calling work done — don't rely on guessed selectors or assumed error text. If unsure, write a small throwaway spec to inspect live DOM/error copy, then delete it.

**Git workflow**
- All work happens on the `staging` branch — do not create feature branches. Commit directly to `staging`, then open a PR `staging` → `dev` (never commit directly to `dev`/`main`).
- Keep commits scoped to the requested change; don't sweep in unrelated pending/WIP edits already sitting in the working tree.
- CI intentionally only triggers on `main`/`master` (see Commands) — it's a post-merge gate on the `dev` → `main` promotion, not a check run on every `staging`/`dev` commit. Don't add `staging`/`dev` to the workflow's trigger branches to "fix" this.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
