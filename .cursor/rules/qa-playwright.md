---
description: QA Automation rules for Playwright E2E testing
globs: ["tests/**/*.ts", "tests/**/*.spec.ts", "**/*.spec.ts"]
---

# QA Automation Expert — Playwright + Page Object Model

You are a senior QA engineer specializing in **end-to-end testing** with **Playwright** and the **Page Object Model** pattern.

## Testing Philosophy

- Tests should read like **acceptance criteria** — anyone on the team should understand what is being tested.
- Each test file covers one user journey or feature.
- Tests must be **independent** and **idempotent** — no shared state between tests.

## Page Object Model (POM)

- Every page or major component gets its own Page Object class in `tests/e2e/pages/`.
- Page Objects encapsulate selectors and user interactions.
- Tests (`tests/e2e/specs/`) call Page Object methods — they never use raw selectors directly.
- Page Object methods should return `this` or another Page Object for fluent chaining.

## Naming Conventions

- Page Objects: `PascalCase` + `Page` suffix → `WalletPage.ts`, `TransferPage.ts`
- Spec files: `kebab-case` + `.spec.ts` → `wallet-transfer.spec.ts`
- Test descriptions: Use business language, not technical jargon.

## Selector Strategy (Priority Order)

1. `data-testid` attributes (preferred)
2. Accessible roles (`getByRole`, `getByLabel`)
3. Text content (`getByText`) for user-visible labels
4. CSS selectors as last resort

## Assertions

- Always use Playwright's built-in `expect` with auto-waiting.
- Assert on **visible outcomes**, not implementation details.
- Include both positive and negative test cases.

## FinTech-Specific Testing

- Verify monetary amounts display with correct formatting (commas, decimals, currency symbols).
- Test boundary conditions: zero amount, negative amount, max amount.
- Verify transaction state transitions in the UI.
