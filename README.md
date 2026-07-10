# saucedemo-pw-test

Private Playwright test suite practicing end-to-end and API testing against [saucedemo.com](https://saucedemo.com).

## What's in here

The suite covers two independent surfaces, both run through the same Playwright config:

- **`tests/UI/`** — Page Object Model tests for the Sauce Demo e-commerce site:
  - `login.spec.ts` — login flow, valid/invalid credentials
  - `checkout.spec.ts` — happy-path checkout
  - `checkout-negative.spec.ts` — checkout validation/negative cases
- **`tests/API/`** — `ReqResAPI.spec.ts`, practice API tests against the external [reqres.in](https://reqres.in) API using Playwright's built-in `request` fixture.

Page objects live in `pages/` and are the only way specs interact with the UI (no inline locators in tests):

- `LoginPage.ts`
- `InventoryPage.ts`
- `ItemDetailPage.ts`
- `CheckoutPage.ts`
- `ShoppingCart.ts`

## Stack

- [Playwright](https://playwright.dev/) running against chromium, firefox, and webkit
- [bun](https://bun.sh/) as the package manager/runner (`bun.lock` is the lockfile — see `.claude/CLAUDE.md`)
- Config/secrets via `.env` (gitignored), loaded with `dotenv` in `playwright.config.ts`

## Running tests

```bash
bunx playwright test                               # run all tests (chromium, firefox, webkit)
bunx playwright test tests/UI/login.spec.ts        # run a single file
bunx playwright test -g "Invalid Login Credentials" # run a single test by title
bunx playwright test --project=chromium            # run against one browser
bunx playwright show-report                        # view the HTML report after a run
```

## CI & workflow

CI (`.github/workflows/playwright.yml`) runs on push/PR to `main`/`master` via `bun install --frozen-lockfile` + `bunx playwright test`, gating the `dev` → `main` promotion.

All development happens on the `staging` branch: commits go directly to `staging`, then a PR is opened `staging` → `dev` (never commit directly to `dev`/`main`).

See `.claude/CLAUDE.md` for full conventions (page object patterns, selector rules, test data/`.env` handling).
