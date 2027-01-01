---
sidebar_position: 1
title: 'Playwright Reporter'
description: Send Playwright test results, traces, screenshots, and videos from CI/CD into Jira with the Testream Playwright Reporter, upload support, and run metadata.
keywords:
  - playwright jira reporter
  - playwright test reporting jira
  - playwright ci results jira
---

# Playwright Reporter

Use the Testream Playwright Reporter to send Playwright test results, screenshots, videos, and traces into Testream and Jira.

Looking for the commercial overview first? Read the website page for [Playwright Jira integration](https://testream.app/playwright-jira-integration).

If you are deciding between framework-specific setup and the broader upload workflow, compare this guide with [CI/CD test results in Jira](https://testream.app/ci-test-results-jira).

For CI context and pull-request comparison setup, see [CI context and pull-request comparisons](../features/ci-context).

## Requirements

Requires Node.js 18+ and `@playwright/test` 1.40+.

## Installation

```bash
npm install --save-dev @testream/playwright-reporter
```

## Basic Configuration

Add the reporter to your `playwright.config.ts`:

```typescript title="playwright.config.ts"
import { defineConfig } from "@playwright/test";

export default defineConfig({
  reporter: [
    [
      "@testream/playwright-reporter",
      {
        apiKey: process.env.TESTREAM_API_KEY,
        uploadEnabled: true,
      },
    ],
    ["html"],
  ],
});
```

The reporter reads `process.env.TESTREAM_API_KEY`. Load variables from a `.env` file with `node --env-file=.env`, dotenv, or your framework's env support; a `.env` file is not loaded automatically by every runner.

## Configuration Options

| Option              | Type      | Default            | Description                       |
| ------------------- | --------- | ------------------ | --------------------------------- |
| `apiKey`            | `string`  | -                  | **Required** Testream API key     |
| `uploadEnabled`     | `boolean` | `true`             | Enable/disable automatic upload   |
| `failOnUploadError` | `boolean` | `false`            | Fail the test run if upload fails |
| `branch`            | `string`  | auto               | Git branch name                   |
| `commitSha`         | `string`  | auto               | Git commit SHA                    |
| `repositoryUrl`     | `string`  | auto               | Git repository URL                |
| `outputFile`        | `string`  | `ctrf-report.json` | CTRF report filename              |
| `outputDir`         | `string`  | `ctrf`             | CTRF output directory             |
| `screenshot`        | `boolean` | `true`             | Include screenshots in CTRF       |
| `annotations`       | `boolean` | `false`            | Include Playwright annotations    |
| `testType`          | `string`  | `e2e`              | Test type (e.g., `api`, `unit`)   |
| `appName`           | `string`  | -                  | Application name                  |
| `appVersion`        | `string`  | -                  | Application version               |
| `buildName`         | `string`  | -                  | Build name                        |
| `buildNumber`       | `string`  | auto               | Build number                      |
| `buildUrl`          | `string`  | auto               | Build URL                         |
| `testEnvironment`   | `string`  | -                  | Environment name                  |

## Full Configuration Example

```typescript title="playwright.config.ts"
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    [
      "@testream/playwright-reporter",
      {
        apiKey: process.env.TESTREAM_API_KEY,
        uploadEnabled: true,
        failOnUploadError:
          process.env.TESTREAM_FAIL_ON_UPLOAD_ERROR === "true",
        outputFile: "ctrf-report.json",
        outputDir: "ctrf",
        screenshot: true,
        annotations: true,
        testType: process.env.TESTREAM_TEST_TYPE || "e2e",
        appName: process.env.TESTREAM_APP_NAME,
        appVersion: process.env.TESTREAM_APP_VERSION,
        buildName: process.env.TESTREAM_BUILD_NAME,
        testEnvironment: process.env.TESTREAM_TEST_ENVIRONMENT || "local",
      },
    ],
    ["html", { open: "never" }],
    ["list"],
  ],
  use: {
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
```

## Notes on Artifacts

Playwright artifacts (screenshots, videos, traces) are uploaded automatically when they are attached to tests. Keep Playwright artifact capture enabled in `use` and the reporter will pick them up.

## GitHub Actions Example

```yaml title=".github/workflows/playwright-tests.yml"
name: Playwright Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - uses: actions/setup-node@v4
        with:
          node-version: 24

      - run: npm ci
      - run: npx playwright install --with-deps

      - name: Run Playwright tests
        env:
          TESTREAM_API_KEY: ${{ secrets.TESTREAM_API_KEY }}
          TESTREAM_BUILD_NAME: ${{ github.workflow }}
          TESTREAM_TEST_ENVIRONMENT: ci
          TESTREAM_APP_NAME: ${{ github.event.repository.name }}
          TESTREAM_APP_VERSION: ${{ github.sha }}
          TESTREAM_TEST_TYPE: e2e
          TESTREAM_FAIL_ON_UPLOAD_ERROR: "true"
        run: npx playwright test
```

## Sample Project

The **[testream/playwright-jira-reporter](https://github.com/testream/playwright-jira-reporter)** repository is a complete working example of a Playwright project integrated with Testream. It includes example tests, full reporter configuration, and a ready-to-use GitHub Actions workflow.

## NPM Package

- **Package:** [@testream/playwright-reporter](https://www.npmjs.com/package/@testream/playwright-reporter)
- **Org:** [testream packages](https://www.npmjs.com/org/testream)

## What's Next?

- Learn about the [.NET Reporter](./dotnet)
- Learn about the [Cypress Reporter](./cypress)
- Learn about the [Jest Reporter](./jest)
- Learn about the [Pytest Reporter](./pytest)
- Learn about the [WebdriverIO Reporter](./webdriverio)
- Set up [CLI Reporter](./cli)
- View results in [Jira](../jira-integration/usage)
