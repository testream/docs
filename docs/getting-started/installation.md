---
sidebar_position: 1
title: Installation
description: Install Testream for Jira, choose the right reporter for your test stack, and start sending automated CI/CD test results into Jira.
keywords:
  - install testream jira
  - jira test reporting setup
  - automated test reporting jira
  - choose test reporter jira
---

# Installation

Use this page to install Testream for Jira and choose the reporter for your test stack. If you want the fastest proof, start with the [Quick Start](./quick-start) after the Jira app is installed.

If you are still comparing the broader workflow first, see [Jira test reporting](https://testream.app/jira-test-reporting) and [CI/CD test results in Jira](https://testream.app/ci-test-results-jira).

## Pick the Right Starting Point

| I need to...                   | Go here                      |
| ------------------------------ | ---------------------------- |
| Install Testream in Jira       | Continue on this page        |
| Publish a first real test run  | [Quick Start](./quick-start) |
| Configure a specific framework | [Reporter docs](#reporters)  |

## 1. Install Testream for Jira

1. Log in to Jira as an admin.
2. Open **Apps → Explore new apps**.
3. Search for **Testream – Automated Test Management for Jira**.
4. Open the app listing and select **Get app**.
5. Follow the Jira installation prompts until the app is installed.

:::info Admin Permissions Required
Only Jira admins can install Marketplace apps directly. If you are not an admin, select **Get it now**, then submit the install request for your admin to approve.
:::

## 2. Open Testream in Jira

After installation, open **Apps → Testream** from the Jira navigation bar. If your Jira workspace has many apps installed, Testream may appear under **More**.

![Jira Apps menu in the top navigation bar showing the Testream app entry](/img/jira/Example-Jira-Navigation-Bar.png)

From here, you can open the Testream dashboard, settings, and project-level test run views.

:::tip Using an external AI client?
If you want Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP AI client to read Testream evidence, follow [Connect an AI client](../mcp/connect-ai-client).
:::

## Reporters

Pick the reporter that matches the test output your team already produces. Each reporter page includes the install command, minimal configuration, CI notes, and a sample project link.

:::tip Rovo-enabled Jira workspace?
If your Jira workspace has Rovo enabled, use the **Testream Setup Agent** to finish setup with guided reporter recommendations, CI snippets, and first-run checks. Open **Testream → Settings → Get Started with Rovo** in Jira, or follow the [AI-assisted setup guide](./ai-assisted-setup).
:::

| Test stack      | Reporter docs                                    | Best first proof                    |
| --------------- | ------------------------------------------------ | ----------------------------------- |
| Playwright      | [Playwright Reporter](../reporters/playwright)   | Browser test results and artifacts  |
| Cypress         | [Cypress Reporter](../reporters/cypress)         | End-to-end results and artifacts    |
| Jest            | [Jest Reporter](../reporters/jest)               | Unit and integration test evidence  |
| Jasmine         | [Jasmine Reporter](../reporters/jasmine)         | JavaScript results, source locations, and run metadata |
| Vitest          | [Vitest Reporter](../reporters/vitest)           | Fast frontend and service test runs |
| Mocha           | [Mocha Reporter](../reporters/mocha)             | JavaScript test runs                |
| WebdriverIO     | [WebdriverIO Reporter](../reporters/webdriverio) | WebdriverIO suite evidence          |
| Pytest          | [Pytest Reporter](../reporters/pytest)           | Python test results and metadata    |
| JUnit XML       | [JUnit Reporter](../reporters/junit)             | Existing JUnit XML reports          |
| .NET            | [.NET Reporter](../reporters/dotnet)             | .NET and TRX-based runs             |
| Go              | [Go Reporter](../reporters/go)                   | Go results, source locations, and CI context |
| Any CTRF output | [CLI Reporter](../reporters/cli)                 | Converted or custom test reports    |

## 3. Publish Your First Run

Once Testream for Jira is installed and you know which reporter to use, continue with the [Quick Start](./quick-start). It walks through creating a Testream project, setting `TESTREAM_API_KEY`, running tests, and confirming the run in Jira.

## Next Steps

- [Quick Start](./quick-start) to publish the first real run.
- [Jira Integration overview](../jira-integration/overview) to see what Testream adds after setup.
- [Jira test reporting](https://testream.app/jira-test-reporting) for the higher-level product path.
- [Jira release test management](https://testream.app/jira-release-test-management) to see the release-readiness path after setup.
