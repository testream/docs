---
sidebar_position: 10
title: 'Pytest Reporter'
description: Send Pytest and JUnit-based Python test results from CI/CD into Jira with the Testream Pytest Reporter, run metadata, failure details, and source context.
keywords:
  - pytest jira reporter
  - python pytest jira
  - django pytest jira
  - fastapi pytest jira
---

# Pytest Reporter

Use the Testream Pytest Reporter to send Pytest and JUnit-based Python test results from CI/CD into Testream and Jira.

Looking for the commercial overview first? Read the website page for [Pytest Jira integration](https://testream.app/pytest-jira-integration).

If you are comparing Pytest-specific setup with the broader upload path, see [CI/CD test results in Jira](https://testream.app/ci-test-results-jira).

For CI context and pull-request comparison setup, see [CI context and pull-request comparisons](../features/ci-context).

## Requirements

Requires Node.js 20+, Python, and `pytest`.

## Installation

```bash
# Use with npx (recommended)
npx @testream/pytest-reporter --help

# Or install globally
npm install -g @testream/pytest-reporter
```

## Quick Start

```bash
npx @testream/pytest-reporter -k "$TESTREAM_API_KEY"
```

This single command will:

1. Run `pytest`
2. Write JUnit XML to `junit/pytest-junit.xml`
3. Convert the results automatically and upload to Testream

For a full end-to-end repository example (project layout, intentional failures, and CI setup), see the **Sample Project** section below.

## CLI Options

| Option                     | Type      | Default                             | Description                                                  |
| -------------------------- | --------- | ----------------------------------- | ------------------------------------------------------------ |
| `-k, --api-key <key>`      | `string`  | -                                   | **Required** Testream API key (unless `--no-upload` is used) |
| `--project <path>`         | `string`  | current dir                         | Path to Pytest project directory                             |
| `--python <path>`          | `string`  | auto (`python`, fallback `python3`; `py` on Windows) | Python executable used to run tests                          |
| `--junit-path <path/glob>` | `string`  | -                                   | Ingest existing JUnit XML and skip running Pytest            |
| `--branch <name>`          | `string`  | auto (CI)                           | Git branch name                                              |
| `--commit-sha <sha>`       | `string`  | auto (CI)                           | Git commit SHA                                               |
| `--repository-url <url>`   | `string`  | auto (CI)                           | Git repository URL                                           |
| `--build-name <name>`      | `string`  | -                                   | Build name/identifier                                        |
| `--build-number <num>`     | `string`  | auto (CI)                           | Build number                                                 |
| `--build-url <url>`        | `string`  | auto (CI)                           | Build URL                                                    |
| `--test-environment <env>` | `string`  | -                                   | Test environment (e.g., `ci`, `staging`)                     |
| `--app-name <name>`        | `string`  | -                                   | Application name                                             |
| `--app-version <ver>`      | `string`  | -                                   | Application version                                          |
| `--test-type <type>`       | `string`  | -                                   | Test type (e.g., `unit`, `integration`, `e2e`)               |
| `--no-upload`              | `boolean` | `false`                             | Skip uploading (convert + summarize only)                    |
| `--fail-on-error`          | `boolean` | `false`                             | Exit with non-zero code if upload fails                      |
| `-- <args>`                | -         | -                                   | Additional arguments passed directly to `pytest`             |

## Examples

### Run Pytest and upload

```bash
npx @testream/pytest-reporter -k $TESTREAM_API_KEY
```

### Pass additional Pytest arguments

```bash
npx @testream/pytest-reporter \
  -k $TESTREAM_API_KEY \
  -- -k "smoke and not slow" -m smoke -q
```

### Use a specific project path

```bash
npx @testream/pytest-reporter \
  -k $TESTREAM_API_KEY \
  --project ./services/api
```

### Ingest existing JUnit XML (skip running tests)

```bash
npx @testream/pytest-reporter \
  -k $TESTREAM_API_KEY \
  --junit-path "./reports/**/*.xml"
```

### Convert only (no upload)

```bash
npx @testream/pytest-reporter \
  --junit-path "./reports/**/*.xml" \
  --no-upload
```

## Full Configuration Example

```bash
npx @testream/pytest-reporter \
  -k $TESTREAM_API_KEY \
  --project ./services/api \
  --build-name "Pytest Suite" \
  --test-environment ci \
  --app-name my-python-service \
  --app-version 1.0.0 \
  --test-type unit \
  --fail-on-error
```

## GitHub Actions Example

```yaml title=".github/workflows/pytest.yml"
name: Example Pytest CI Workflow with Testream Reporter for Jira

on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: pip

      - run: pip install -r requirements.txt

      - uses: actions/setup-node@v4
        with:
          node-version: 24

      - name: Run Pytest tests and upload
        env:
          TESTREAM_API_KEY: ${{ secrets.TESTREAM_API_KEY }}
        run: |
          npx @testream/pytest-reporter \
            -k "$TESTREAM_API_KEY" \
            --build-name "${{ github.workflow }}" \
            --test-environment ci \
            --app-name "${{ github.event.repository.name }}" \
            --app-version "${{ github.sha }}" \
            --test-type unit \
            --fail-on-error
```

## Notes

- By default, the reporter writes JUnit output to `junit/pytest-junit.xml` before CTRF conversion.
- If Pytest exits with test failures, ingestion/upload still runs and the process exits with Pytest's failure code.
- Use `--junit-path` when you already have JUnit XML and only want conversion + upload.

## Sample Project

The **[testream/pytest-jira-reporter](https://github.com/testream/pytest-jira-reporter)** repository is a complete working example of a Pytest project integrated with Testream. It includes:

- A Python-first project layout (`src/`, `tests/`, `requirements.txt`, `pytest.ini`)
- Intentionally failing tests to demonstrate Jira/Testream failure triage
- A ready-to-use GitHub Actions workflow that authenticates with `secrets.TESTREAM_API_KEY`

## NPM Package

- **Package:** [@testream/pytest-reporter](https://www.npmjs.com/package/@testream/pytest-reporter)
- **Org:** [testream packages](https://www.npmjs.com/org/testream)

## What's Next?

- Learn about the [JUnit Reporter](./junit)
- Learn about the [Vitest Reporter](./vitest)
- Upload existing CTRF reports with the [CLI Reporter](./cli)
- Set up [Testream for Jira](../getting-started/installation)
