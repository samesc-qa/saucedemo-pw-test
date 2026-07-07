# Graph Report - .  (2026-07-03)

## Corpus Check
- Corpus is ~2,132 words - fits in a single context window. You may not need a graph.

## Summary
- 118 nodes · 139 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 96% EXTRACTED · 3% INFERRED · 1% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.82)
- Token cost: 57,931 input · 0 output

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

## God Nodes (most connected - your core abstractions)
1. `CheckoutPage` - 13 edges
2. `InventoryPage` - 10 edges
3. `Run Playwright tests step` - 10 edges
4. `ShoppingCart` - 8 edges
5. `compilerOptions` - 8 edges
6. `.env file (gitignored secrets/config)` - 8 edges
7. `LoginPage` - 6 edges
8. `pages/ directory (page objects)` - 6 edges
9. `test job` - 6 edges
10. `CheckoutPage.fillCustomerInfo()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `CheckoutPage.fillCustomerInfo()` --shares_data_with--> `secrets.CHECKOUT_FIRST_NAME`  [INFERRED]
  .claude/CLAUDE.md → .github/workflows/playwright.yml
- `CheckoutPage.fillCustomerInfo()` --shares_data_with--> `secrets.CHECKOUT_LAST_NAME`  [INFERRED]
  .claude/CLAUDE.md → .github/workflows/playwright.yml
- `CheckoutPage.fillCustomerInfo()` --shares_data_with--> `secrets.CHECKOUT_ZIP`  [INFERRED]
  .claude/CLAUDE.md → .github/workflows/playwright.yml
- `Rationale: staging-only workflow, no feature branches, never commit direct to dev/main` --conceptually_related_to--> `Playwright Tests workflow`  [AMBIGUOUS]
  .claude/CLAUDE.md → .github/workflows/playwright.yml
- `saucedemo-pw-test (README project description)` --conceptually_related_to--> `saucedemo-pw-test project architecture (as described in CLAUDE.md)`  [INFERRED]
  README.md → .claude/CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Page objects implementing the Page Object Model** — claude_claude_claude_md_loginpage, claude_claude_claude_md_shoppingcart, claude_claude_claude_md_inventorypage, claude_claude_claude_md_checkoutpage, claude_claude_claude_md_itemdetailpage, claude_claude_claude_md_pom [EXTRACTED 1.00]
- **Three-place env var update lifecycle (.env.example, CI workflow, GitHub Actions Secrets)** — claude_claude_claude_md_env_file, claude_claude_claude_md_env_example, claude_claude_claude_md_github_actions_secrets, github_workflows_playwright_workflow [EXTRACTED 1.00]
- **CI pipeline steps forming the Playwright test job** — github_workflows_playwright_checkout_action, github_workflows_playwright_setup_bun_action, github_workflows_playwright_install_deps_step, github_workflows_playwright_install_browsers_step, github_workflows_playwright_run_tests_step, github_workflows_playwright_upload_artifact_action [EXTRACTED 1.00]

## Communities (16 total, 4 thin omitted)

### Community 0 - "Page Objects & UI Specs"
Cohesion: 0.15
Nodes (3): InventoryPage, LoginPage, ShoppingCart

### Community 1 - "Package Manifest"
Cohesion: 0.12
Nodes (16): author, dependencies, dotenv, description, devDependencies, @playwright/test, @types/node, keywords (+8 more)

### Community 2 - "CI Workflow Steps"
Cohesion: 0.24
Nodes (12): CheckoutPage.fillCustomerInfo(), actions/checkout@v4 step, secrets.CHECKOUT_FIRST_NAME, secrets.CHECKOUT_LAST_NAME, secrets.CHECKOUT_ZIP, Install Playwright Browsers step, Install dependencies step (bun install --frozen-lockfile), playwright-report artifact upload (+4 more)

### Community 3 - "Login/Base Env Config"
Cohesion: 0.24
Nodes (11): BASE_URL env var, dotenv (env loader), .env file (gitignored secrets/config), LoginPage, LoginPage.sauceDemoLogin(), playwright.config.ts, TEST_PASSWORD env var, TEST_USERNAME env var (+3 more)

### Community 5 - "TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, skipLibCheck, strict, target, types (+1 more)

### Community 6 - "POM Architecture Docs"
Cohesion: 0.29
Nodes (7): CheckoutPage, InventoryPage, ItemDetailPage, pages/ directory (page objects), Page Object Model pattern, ShoppingCart, tests/UI directory (saucedemo UI tests)

### Community 7 - "Git Workflow & CI Docs"
Cohesion: 0.29
Nodes (7): CI workflow reference (.github/workflows/playwright.yml), dev branch (PR target from staging), .env.example (blank placeholders), Rationale: staging-only workflow, no feature branches, never commit direct to dev/main, GitHub Actions Secrets (CI), staging branch (all work happens here), Playwright Tests workflow

### Community 8 - "API Test Config"
Cohesion: 0.67
Nodes (4): API_KEY env var, reqres.in practice API, tests/API directory (reqres.in API tests), secrets.API_KEY

### Community 9 - "Bun Tooling Rationale"
Cohesion: 0.50
Nodes (4): Bun (package manager/runtime), Rationale: use bun not npm to avoid dual lockfiles, npm (disallowed package manager), bunx playwright test CLI commands

### Community 11 - "Selector Conventions"
Cohesion: 0.67
Nodes (3): CheckoutPage.ts, Rationale: data-test survives copy/CSS changes, data-test selector convention

## Ambiguous Edges - Review These
- `Rationale: staging-only workflow, no feature branches, never commit direct to dev/main` → `Playwright Tests workflow`  [AMBIGUOUS]
  .claude/CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `name`, `version`, `description`, `main`, `test` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Rationale: staging-only workflow, no feature branches, never commit direct to dev/main` and `Playwright Tests workflow`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `.env file (gitignored secrets/config)` connect `Login/Base Env Config` to `API Test Config`, `CI Workflow Steps`, `Git Workflow & CI Docs`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Why does `CheckoutPage` connect `CheckoutPage Page Object` to `Page Objects & UI Specs`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Why does `Run Playwright tests step` connect `CI Workflow Steps` to `API Test Config`, `Login/Base Env Config`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _40 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Manifest` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._