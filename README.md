# Playwright BDD Automation - Cucumber (SauceDemo)

> A behaviour-driven end-to-end test framework for the public demo shop [saucedemo.com](https://www.saucedemo.com/), built with **Cucumber.js (Gherkin)**, **Playwright**, and **TypeScript**. Business-readable `.feature` files drive Playwright browser automation through a Page Object layer, and results are reported with **Allure**.

<!-- Replace USER/REPO after pushing to GitHub to activate the status badge -->
[![BDD Tests](https://github.com/USER/REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/USER/REPO/actions/workflows/ci.yml)

**Status:** 25 scenarios passing (24 documented test cases across Login, Inventory, Cart, Checkout, and Session; the login data-driven case runs once per example row).

---

## The Problem

Automated tests written only in code are hard for non-developers (product owners, manual QA, business analysts) to read or review. It is easy to lose sight of *what behaviour* is being verified underneath the technical detail.

## The Solution

Behaviour-Driven Development (BDD). Each test is first written in **Gherkin** - plain-language `Given / When / Then` steps that describe behaviour from the user's point of view. Those steps are then wired to Playwright automation through step definitions and page objects. The result is one artefact that is both living documentation and an executable test.

```gherkin
Feature: Login

  Scenario: Successful login with the standard user
    Given the user is on the login page
    When the user logs in as "standard_user"
    Then the inventory page is displayed
```

---

## Architecture - layers

BDD is layered so that each concern stays in its own place.

| Layer | Location | Responsibility |
|---|---|---|
| Features | `features/*.feature` | Gherkin scenarios in business language. The living documentation. |
| Step definitions | `src/steps/*.steps.ts` | Glue code: map each Gherkin step to actions. They call page objects, never raw selectors. |
| Page objects | `src/pages/*.ts` | Readable actions built on the locators (the Page Object Model). |
| Locators | `src/locators.ts` | Central catalogue of every selector, grouped by page. |
| Support | `src/support/` | The Cucumber `World` (browser, page, page objects) and `hooks` (launch/close the browser, capture a screenshot on failure). |
| Test data | `src/data/test-data.ts` | Credentials and the default password in one place. |

Rule of thumb: a step definition never contains a raw selector, and a feature file never contains technical detail.

---

## Tech Stack

| Concern | Tool |
|---|---|
| Language | TypeScript (run via ts-node) |
| BDD runner | Cucumber.js (`@cucumber/cucumber`) |
| Browser automation | Playwright |
| Design pattern | Page Object Model behind the steps |
| Reporting | Allure (`allure-cucumberjs`) |
| CI | GitHub Actions |

Allure report generation requires a Java runtime (JRE 8 or newer).

---

## Project Structure

```
playwright-automation-test-bdd/
├── features/
│   ├── login.feature
│   ├── inventory.feature
│   ├── cart.feature
│   ├── checkout.feature
│   └── session.feature
├── src/
│   ├── pages/                # LoginPage, InventoryPage, ProductDetailPage, CartPage, CheckoutPage, MenuPage
│   ├── steps/                # common + one step file per feature
│   ├── support/
│   │   ├── world.ts          # custom World: browser, page, page objects
│   │   └── hooks.ts          # Before/After: browser lifecycle, screenshot on failure
│   ├── locators.ts           # all selectors, grouped by page
│   └── data/
│       └── test-data.ts      # credentials and default password
├── docs/
│   └── test-cases/
│       ├── md/               # one Markdown file per test case
│       └── pdf/              # one PDF file per test case
├── cucumber.js               # Cucumber configuration (paths, formatters)
├── tsconfig.json
├── package.json
├── .github/workflows/ci.yml
└── README.md
```

---

## Application Under Test

SauceDemo is a public demo storefront made for practising UI automation.

- URL: https://www.saucedemo.com/
- Password (all users): `secret_sauce`
- Usernames: `standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`

These are public demo credentials provided by the site for testing.

---

## Getting Started

### 1. Install dependencies
```
npm install
npx playwright install chromium
```

### 2. Run the scenarios
```
npm test                       # run all features
npm run test:login             # only the login feature
npx cucumber-js --tags @smoke  # run a subset by tag
```

Note: run scenarios with `npm test` (not `cucumber-js --format ...`). A `--format` flag on the command line overrides the Allure formatter configured in `cucumber.js`, so the Allure results would not be written.

### 3. View the Allure report
```
npm run allure:serve
```

Alternatively, generate a persistent HTML report:
```
npm run allure:generate        # writes allure-report/
npm run allure:open            # opens the generated report
```

---

## Test Coverage

24 documented test cases across five feature files. The login data-driven case uses a `Scenario Outline`, so the runtime scenario count is 25.

| Feature file | Test cases | Scenarios |
|---|---|---|
| `login.feature` | TC-LOGIN-01..06 | valid login; locked-out; invalid password; username required; password required; other valid users (Scenario Outline) |
| `inventory.feature` | TC-INV-01..06 | all products listed; product attributes; sort by name A-Z / Z-A; sort by price low-high; open product detail |
| `cart.feature` | TC-CART-01..05 | add one; add multiple; remove from inventory; remove from cart; continue shopping |
| `checkout.feature` | TC-CHECKOUT-01..05 | complete an order; first/last/postal-code required; correct totals |
| `session.feature` | TC-SESSION-01..02 | logout; reset app state |

Each test case has a matching document under `docs/test-cases/` (Markdown source and a PDF).

### Techniques demonstrated

- BDD with Gherkin as living, business-readable documentation.
- `Scenario Outline` + `Examples` for data-driven behaviour.
- `Background` for shared preconditions (logged in, checkout started).
- Tags (`@login`, `@checkout`, `@smoke`, and per-case `@TC-...`) to run subsets and trace scenarios to test cases.
- Reusable step library (cart's add/badge steps are reused by the session feature).
- Page Object Model behind the steps, with stable `data-test` selectors.
- Screenshot capture on failure, attached to the Allure report.
- Allure reporting with steps and per-scenario metadata.

---

## Continuous Integration

A GitHub Actions workflow (`.github/workflows/ci.yml`) runs the full suite on every push and pull request, installing the Chromium browser and executing all scenarios, so each change is verified automatically.

---

## Relationship to the other projects

This is the BDD counterpart to a plain Page Object Model E2E suite and an API testing suite for the same style of work. Together they show three complementary approaches: API contract testing, code-first UI automation (POM), and behaviour-first UI automation (BDD).

---

## License

MIT
