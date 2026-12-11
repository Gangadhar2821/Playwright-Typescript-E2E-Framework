# PLAYWRIGHT TEST AUTOMATION — CODING CONTEXT

## 1. Project Overview

This is an existing Playwright automation framework developed using:

- Playwright Test
- TypeScript
- Page Object Model (POM)
- Custom Playwright fixtures
- Environment-based configuration
- Reusable test data
- GitHub Copilot Agent Mode

The objective is to extend the existing framework by implementing new UI and API automation tests without disturbing existing test cases or framework architecture.

All newly generated code must follow the existing project conventions.

---

## 2. Existing Project Structure

```text
playwright-e2e-framework/
│
├── .github/
│   ├── agents/
│   │   ├── playwright-test-planner.agent.md
│   │   ├── playwright-test-generator.agent.md
│   │   └── playwright-test-healer.agent.md
│   └── workflows/
│
├── configs/
│   ├── environment.ts
│   └── testdata.ts
│
├── fixtures/
│   └── Base.ts
│
├── pages/
│   ├── ContactUsFormPage.ts
│   ├── LoginPage.ts
│   └── RegisterUserPage.ts
│
├── specs/
│
├── tests/
│   ├── API/
│   └── UI/
│
├── utils/
│   └── CommonUtils.ts
│
├── screenshots/
├── testdata_resources/
├── playwright-report/
├── test-results/
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── .env
```

Important: Always inspect the current project structure before creating files. The structure above is the baseline, not permission to assume that no additional files exist.

---

## 3. Mandatory Coding Rules

Follow these rules for every new test case.

1. Use TypeScript.
2. Use Playwright Test syntax.
3. Follow Page Object Model architecture.
4. Reuse existing fixtures, Page Objects, utilities and test data.
5. Avoid duplicate methods and duplicate locators.
6. Use meaningful class, method and variable names.
7. Keep test files clean and readable.
8. Use async/await consistently.
9. Use reliable locators.
10. Use meaningful assertions.
11. Avoid hardcoded URLs and credentials.
12. Avoid unnecessary framework changes.
13. Keep test cases independent and repeatable.
14. Do not introduce unnecessary dependencies or packages.

Do not create a new framework architecture.

---

## 4. Custom Fixture — Mandatory

The project already contains:

`fixtures/Base.ts`

It exports:

- `test`
- `expect`

The fixture automatically navigates to:

`environment.UI_BASE_URL`

The fixture implementation is:

```typescript
import { test as base, expect } from '@playwright/test';
import { environment } from '../configs/environment';

type MyFixtures = {
    base: void;
};

export const test = base.extend<MyFixtures>({
    base: [async ({ page }, use) => {

        console.log('Base fixture started');

        await page.goto(environment.UI_BASE_URL);

        console.log('Application URL opened');

        await use();

    }, { auto: true }]
});

export { expect };
```

### Fixture usage in UI tests

For test files under `tests/UI/`, use:

```typescript
import { test, expect } from '../../fixtures/Base';
```

Do not import test directly from `@playwright/test` for ordinary UI test cases.

Do not create another base fixture.

Do not repeat:

```typescript
await page.goto(environment.UI_BASE_URL);
```

The auto fixture already opens the application.

Only navigate manually when the scenario requires another URL.

---

## 5. Page Object Model Rules

All page-specific locators and interactions should be maintained inside Page Object classes under:

`pages/`

Each Page Object should:

- Accept the Playwright `Page` object through its constructor.
- Declare locators as private readonly properties where appropriate.
- Initialise locators inside the constructor.
- Expose reusable public asynchronous methods.
- Keep test-specific assertions in the test or use existing project conventions.
- Avoid duplicate locator definitions.
- Use meaningful method names.

### Existing LoginPage reference

The project already has:

`pages/LoginPage.ts`

It contains:

- `validLogin()`
- `inValidLogin()`
- `verifyLogin()`
- `verifyInvalidLogin()`
- `logout()`

Example usage:

```typescript
import { test, expect } from '../../fixtures/Base';
import { LoginPage } from '../../pages/LoginPage';

test('Verify valid login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.validLogin();

    await loginPage.verifyLogin();

    await loginPage.logout();

});
```

This is an example of the existing coding style.

For new features:

1. Check whether a relevant Page Object already exists.
2. Reuse existing methods whenever possible.
3. Add new methods to the existing Page Object if appropriate.
4. Create a new Page Object only when required for a genuinely new page or feature.

Never duplicate an existing Page Object.

---

## 6. Environment Configuration

The project uses:

`configs/environment.ts`

Rules:

- Read application URLs from environment configuration.
- Read valid credentials from environment configuration.
- Do not hardcode environment-specific URLs.
- Do not hardcode usernames or passwords.
- Do not expose credentials in logs, screenshots, or reports.
- Do not modify `.env` or environment configuration without approval.

Use the existing configuration structure rather than introducing another configuration mechanism.

---

## 7. Test Data Management

The project uses:

`configs/testdata.ts`

Rules:

- Keep reusable test data in the existing test data configuration.
- Reuse existing test data wherever possible.
- Keep positive and negative test data logically organised.
- Avoid hardcoding repeated test data in multiple tests.
- Use dynamic data when repeated execution could cause duplicate-record failures.
- Do not modify existing test data unnecessarily.

Before adding test data, inspect the current structure and naming conventions.

---

## 8. Locator Strategy

Use the following locator preference:

1. `getByRole()`
2. `getByLabel()`
3. `getByTestId()`
4. `getByPlaceholder()`
5. `getByText()`
6. CSS selectors when necessary
7. XPath only when other options are unsuitable

Examples:

```typescript
page.getByRole('button', { name: 'Login' });

page.getByRole('link', { name: 'Signup / Login' });

page.getByTestId('login-email');

page.getByPlaceholder('Enter your email');
```

Locator rules:

- Verify locators against the actual application DOM.
- Avoid brittle absolute XPath.
- Avoid unnecessary `.nth()` usage.
- Handle multiple matching elements carefully.
- Prefer specific and unique locators.
- Do not invent selectors without inspecting the application.

---

## 9. Wait Strategy

Use Playwright's built-in auto-waiting wherever possible.

Preferred:

```typescript
await expect(locator).toBeVisible();

await expect(locator).toHaveText('Success');

await locator.click();
```

Avoid unnecessary:

```typescript
await page.waitForTimeout(5000);
```

Use explicit waits only when there is a demonstrated synchronisation requirement.

Prefer condition-based waiting over fixed delays.

---

## 10. Assertion Standards

Use Playwright's `expect` assertions.

Examples:

```typescript
await expect(locator).toBeVisible();

await expect(locator).toBeEnabled();

await expect(locator).toHaveText('Expected Text');

await expect(page).toHaveURL(/dashboard/);
```

Assertions must validate actual business requirements.

Never remove or weaken an assertion just to make a test pass.

---

## 11. UI Test Structure

All new UI tests must be created under:

`tests/UI/`

Use descriptive filenames.

Example:

`TC06_ContactUsValidation.spec.ts`

Example test structure:

```typescript
import { test, expect } from '../../fixtures/Base';
import { ContactUsFormPage } from '../../pages/ContactUsFormPage';

test.describe('Contact Us Functionality', () => {

    test('Verify successful contact form submission', async ({ page }) => {

        const contactUsPage = new ContactUsFormPage(page);

        // Execute the test steps using Page Object methods.

        // Verify the expected result.

    });

});
```

Follow the existing project's actual naming and coding conventions when implementing new tests.

---

## 12. API Test Structure

All new API tests must be created under:

`tests/API/`

Rules:

- Inspect existing API tests before implementation.
- Reuse the existing API configuration and setup.
- Use environment configuration for base URLs.
- Validate HTTP status codes.
- Validate response bodies and relevant business fields.
- Validate negative scenarios where applicable.
- Avoid inventing API endpoints or payloads.
- Keep API tests independent of UI fixtures unless specifically required.

Use the existing project's API testing conventions.

---

## 13. Existing Test Protection — Very Important

The user has already implemented multiple working test cases.

Existing tests must not be altered.

Treat existing files under:

- `tests/UI/`
- `tests/API/`

as read-only reference files.

You may inspect them to understand the framework and avoid duplicate coverage.

You must not:

- Modify existing test cases.
- Rename existing test files.
- Delete existing tests.
- Rewrite existing assertions.
- Change existing test data.
- Replace existing coverage.
- Reformat existing tests unnecessarily.

For every new requirement, create new test files.

Before creating a file, check whether it already exists.

If an existing file or framework component genuinely needs modification, explain why and request approval first.

---

## 14. Test Case Independence

Every new test should be independently executable.

Rules:

- Avoid depending on another test's execution.
- Do not rely on a previous test's browser state.
- Create or prepare required test data within the scenario where appropriate.
- Clean up created data when required and safe.
- Handle duplicate test data.
- Avoid unnecessary shared mutable state.
- Ensure repeatable execution.

Use `test.describe()` to logically group related scenarios.

---

## 15. Test Execution Rules

After implementing new tests:

1. Run the exact newly created test file.
2. Inspect execution logs.
3. Identify failures.
4. Fix the root cause.
5. Rerun the affected tests.
6. Verify the final results.
7. Generate the HTML report.

Do not run the entire existing regression suite unless explicitly requested.

Do not claim that a test passed without successful execution.

---

## 16. Failure Handling

When a test fails, identify the root cause before changing code.

Possible causes:

- Incorrect locator.
- Incorrect test data.
- Synchronisation issue.
- Incorrect assertion.
- Application defect.
- API failure.
- Environment or network issue.

Fix only the newly generated test code or associated new Page Object implementation unless the user approves a broader change.

Never hide failures using:

- `test.skip()`
- `test.fixme()`
- Removed assertions
- Weakened validation
- Unnecessary exception handling

If the application behaviour differs from the user's expected result, report it instead of silently changing the requirement.

---

## 17. Reporting Requirements

The existing Playwright configuration uses HTML and list reporting.

Preserve the existing reporter configuration.

After test execution:

- Generate the Playwright HTML report.
- Open it using `npx playwright show-report` where supported.
- Report the report location.
- Summarise total, passed, failed and skipped tests.
- Identify the newly created test files.
- Mention any unresolved issues.

Do not claim online hosting unless a publishing workflow has actually published the report and the result has been verified.

Do not modify GitHub Actions workflows without approval.

---

## 18. Coding Quality

All new code must be:

- Readable.
- Maintainable.
- Reusable.
- Consistent with the existing framework.
- Properly typed.
- Free from unnecessary duplication.
- Suitable for repeated execution.
- Suitable for CI execution.

Prefer simple and maintainable solutions over unnecessary abstractions.

Do not over-engineer test cases.

---

## 19. Workflow for Every New Test Requirement

When the user provides new test steps:

STEP 1 — Understand the requirement.

STEP 2 — Inspect existing tests and identify duplicate coverage.

STEP 3 — Inspect reusable Page Objects, fixtures, test data and utilities.

STEP 4 — Prepare a test plan when requested.

STEP 5 — Create only new test files.

STEP 6 — Reuse existing framework components.

STEP 7 — Execute the newly created tests.

STEP 8 — Diagnose and fix failures.

STEP 9 — Rerun the affected tests.

STEP 10 — Generate and open the HTML report.

STEP 11 — Provide an execution summary.

---

## 20. Expected Final Response

For every new test implementation, report:

1. Feature name.
2. New test files created.
3. Test scenarios implemented.
4. Existing Page Objects and methods reused.
5. New Page Objects or methods created, if any.
6. Test execution results.
7. Failures and fixes.
8. HTML report location.
9. Any remaining issues.

MOST IMPORTANT:

Preserve all existing tests.

Use the existing framework.

Create only new test cases.

Do not change framework architecture without approval.