# Graph Report - saucedemo-pw-test  (2026-07-11)

## Corpus Check
- 20 files · ~4,543 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 159 nodes · 151 edges · 49 communities (10 shown, 39 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e039fe13`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Page Objects & UI Specs|Page Objects & UI Specs]]
- [[_COMMUNITY_Package Manifest|Package Manifest]]
- [[_COMMUNITY_CI Workflow Steps|CI Workflow Steps]]
- [[_COMMUNITY_LoginBase Env Config|Login/Base Env Config]]
- [[_COMMUNITY_CheckoutPage Page Object|CheckoutPage Page Object]]
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_POM Architecture Docs|POM Architecture Docs]]
- [[_COMMUNITY_Git Workflow & CI Docs|Git Workflow & CI Docs]]
- [[_COMMUNITY_API Test Config|API Test Config]]
- [[_COMMUNITY_Bun Tooling Rationale|Bun Tooling Rationale]]
- [[_COMMUNITY_ItemDetailPage Page Object|ItemDetailPage Page Object]]
- [[_COMMUNITY_Selector Conventions|Selector Conventions]]
- [[_COMMUNITY_Checkout Spec Docs|Checkout Spec Docs]]
- [[_COMMUNITY_Project Overview|Project Overview]]
- [[_COMMUNITY_InventoryPage|InventoryPage]]
- [[_COMMUNITY_Menu|Menu]]
- [[_COMMUNITY_CLAUDE|CLAUDE.md]]
- [[_COMMUNITY_Rationale use bun not npm to avoid dual lockfiles|Rationale: use bun not npm to avoid dual lockfiles]]
- [[_COMMUNITY_checkout.spec.ts (happy path)|checkout.spec.ts (happy path)]]
- [[_COMMUNITY_Rationale data-test survives copyCSS changes|Rationale: data-test survives copy/CSS changes]]
- [[_COMMUNITY_data-test selector convention|data-test selector convention]]
- [[_COMMUNITY_dev branch (PR target from staging)|dev branch (PR target from staging)]]
- [[_COMMUNITY_dotenv (env loader)|dotenv (env loader)]]
- [[_COMMUNITY_.env.example (blank placeholders)|.env.example (blank placeholders)]]
- [[_COMMUNITY_.env file (gitignored secretsconfig)|.env file (gitignored secrets/config)]]
- [[_COMMUNITY_Rationale staging-only workflow, no feature branches, never commit direct to devmain|Rationale: staging-only workflow, no feature branches, never commit direct to dev/main]]
- [[_COMMUNITY_GitHub Actions Secrets (CI)|GitHub Actions Secrets (CI)]]
- [[_COMMUNITY_ItemDetailPage|ItemDetailPage]]
- [[_COMMUNITY_LoginPage|LoginPage]]
- [[_COMMUNITY_npm (disallowed package manager)|npm (disallowed package manager)]]
- [[_COMMUNITY_pages directory (page objects)|pages/ directory (page objects)]]
- [[_COMMUNITY_playwright.config.ts|playwright.config.ts]]
- [[_COMMUNITY_bunx playwright test CLI commands|bunx playwright test CLI commands]]
- [[_COMMUNITY_Page Object Model pattern|Page Object Model pattern]]
- [[_COMMUNITY_saucedemo-pw-test project architecture (as described in CLAUDE.md)|saucedemo-pw-test project architecture (as described in CLAUDE.md)]]
- [[_COMMUNITY_reqres.in practice API|reqres.in practice API]]
- [[_COMMUNITY_ShoppingCart|ShoppingCart]]
- [[_COMMUNITY_staging branch (all work happens here)|staging branch (all work happens here)]]
- [[_COMMUNITY_TEST_PASSWORD env var|TEST_PASSWORD env var]]
- [[_COMMUNITY_TEST_USERNAME env var|TEST_USERNAME env var]]
- [[_COMMUNITY_testsAPI directory (reqres.in API tests)|tests/API directory (reqres.in API tests)]]
- [[_COMMUNITY_testsUI directory (saucedemo UI tests)|tests/UI directory (saucedemo UI tests)]]
- [[_COMMUNITY_Playwright Tests workflow|Playwright Tests workflow]]

## God Nodes (most connected - your core abstractions)
1. `InventoryPage` - 18 edges
2. `CheckoutPage` - 17 edges
3. `ShoppingCart` - 12 edges
4. `LoginPage` - 11 edges
5. `Run Playwright tests step` - 10 edges
6. `Menu` - 9 edges
7. `ItemDetailPage` - 8 edges
8. `compilerOptions` - 8 edges
9. `test job` - 6 edges
10. `saucedemo-pw-test` - 5 edges

## Surprising Connections (you probably didn't know these)
- `tests/UI/cart.spec.ts` imports from `pages/InventoryPage.ts` (cross-file UI test dependency)
- `tests/UI/menu.spec.ts` imports from `pages/Menu.ts` (cross-file UI test dependency)

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Page objects implementing the Page Object Model** — claude_claude_claude_claude_claude_md_loginpage, claude_claude_claude_claude_claude_md_shoppingcart, claude_claude_claude_claude_claude_md_inventorypage, claude_claude_claude_claude_claude_md_checkoutpage, claude_claude_claude_claude_claude_md_itemdetailpage, claude_claude_claude_claude_claude_md_pom [EXTRACTED 1.00]
- **Three-place env var update lifecycle (.env.example, CI workflow, GitHub Actions Secrets)** — claude_claude_claude_claude_claude_md_env_file, claude_claude_claude_claude_claude_md_env_example, claude_claude_claude_claude_claude_md_github_actions_secrets, github_workflows_playwright_workflow [EXTRACTED 1.00]
- **CI pipeline steps forming the Playwright test job** — github_workflows_playwright_checkout_action, github_workflows_playwright_setup_bun_action, github_workflows_playwright_install_deps_step, github_workflows_playwright_install_browsers_step, github_workflows_playwright_run_tests_step, github_workflows_playwright_upload_artifact_action [EXTRACTED 1.00]

## Communities (49 total, 39 thin omitted)

### Community 1 - "Package Manifest"
Cohesion: 0.12
Nodes (16): author, dependencies, dotenv, description, devDependencies, @playwright/test, @types/node, keywords (+8 more)

### Community 2 - "CI Workflow Steps"
Cohesion: 0.16
Nodes (15): secrets.API_KEY, secrets.BASE_URL, actions/checkout@v4 step, secrets.CHECKOUT_FIRST_NAME, secrets.CHECKOUT_LAST_NAME, secrets.CHECKOUT_ZIP, Install Playwright Browsers step, Install dependencies step (bun install --frozen-lockfile) (+7 more)

### Community 5 - "TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, skipLibCheck, strict, target, types (+1 more)

### Community 13 - "Project Overview"
Cohesion: 0.33
Nodes (5): CI & workflow, Running tests, saucedemo-pw-test, Stack, What's in here

### Community 18 - "CLAUDE.md"
Cohesion: 0.33
Nodes (5): Architecture, Commands, Conventions, Environment, graphify

## Knowledge Gaps
- **71 isolated node(s):** `name`, `version`, `description`, `main`, `test` (+66 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CheckoutPage` connect `CheckoutPage Page Object` to `Page Objects & UI Specs`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Why does `InventoryPage` connect `InventoryPage` to `Page Objects & UI Specs`, `Menu`, `ItemDetailPage Page Object`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _74 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Manifest` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._