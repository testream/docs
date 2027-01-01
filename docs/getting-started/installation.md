---
sidebar_position: 1
title: Installation
description: Install Testream for Jira, choose the right reporter for your test stack, and start sending automated CI/CD test results into Jira or set up with an AI client.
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
| Set up with an AI client over MCP | [Set up with an AI client (MCP)](#set-up-with-an-ai-client-mcp) |
| Configure a specific framework | [Reporter docs](#reporters)  |

## 1. Install Testream for Jira

1. Log in to Jira as an admin.
2. Open **Apps → Explore new apps**.
3. Search for **Testream – Test Management for Jira with MCP & Rovo** (if the listing still shows the previous name, search for **Testream**).
4. Open the app listing and select **Get it now**.
5. Follow the Jira installation prompts until the app is installed.

:::info Admin Permissions Required
Only Jira admins can install Marketplace apps directly. If you are not an admin, select **Get it now**, then submit the install request for your admin to approve.
:::

## 2. Open Testream in Jira

After installation, open your Jira project and select **Testream** in the project navigation. The project page has five main sections in the top navigation: **Overview**, **Releases**, **Runs**, **BDD Library**, and **Insights**, with **Settings** on the right.

From here, you can open the **Overview** page, **Runs**, **Releases**, **BDD Library**, **Insights**, and **Settings** (tabs **Projects & API keys** and **AI agents (MCP)**).

:::tip Using an external AI client?
If you want Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP AI client to work with Testream evidence, follow [Connect an AI client](../mcp/connect-ai-client). The full MCP setup walkthrough is in [MCP-Assisted Setup](./mcp-assisted-setup).
:::

## Set up with an AI client (MCP)

You can use an external AI client connected to Testream MCP to guide setup instead of reading every reporter page yourself.

![Testream Settings, AI agents (MCP) tab showing the five capability groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

*Example shown with all MCP write groups enabled; write groups are off by default unless a Jira site administrator turns them on.*

1. Install Testream for Jira and connect an AI client as described in [Connect an AI Client](../mcp/connect-ai-client).
2. Ask the client to call `get-setup-guide` for your framework and CI provider. Paste this prompt:

```text
Use get-setup-guide for Playwright with GitHub Actions. Give me the reporter install command, CI secret name, workflow example, checklist, and API key steps.
```

3. `get-setup-guide` returns the reporter package, install command, CI secret name (`apiKeySecretName`), CI workflow guidance, a GitHub Actions example, a setup checklist, API key creation steps, configuration options, and docs links. It never returns an API key.
4. Run your tests after applying the reporter configuration.
5. Ask the client to call `verify-setup` for your Testream project. Paste this prompt:

```text
Call verify-setup for my Testream project and tell me the status and latestRunAt.
```

   `verify-setup` returns `status: "ready"` with `latestRunAt` when Testream has received a run, or `status: "waiting_for_first_run"` when it has not.
6. For manual Test Cycle work, ask the client to call `get-manual-execution-guide` for the playbook, or read [Browser Tool Setup](../mcp/browser-tool-setup).

The AI client does not hold your CI secret. Check its guidance against your repository and CI provider before applying it.

The full walkthrough, prompts, and troubleshooting are in [MCP-Assisted Setup](./mcp-assisted-setup). See [Use Cases](../mcp/use-cases) for more MCP workflows.

## Reporters

Pick the reporter that matches the test output your team already produces. Each reporter page includes the install command, minimal configuration, CI notes, and a sample project link.

### Reporter prerequisites

| Reporter / tool | Node.js | Test framework or tool |
| --- | --- | --- |
| Playwright | 18+ | `@playwright/test` 1.40+ |
| Jest | 18+ | Jest 27+ (`@jest/reporters`, `@jest/test-result`, `jest-environment-node`) |
| Vitest | 18+ | Vitest 3+ |
| Mocha | 18+ | Mocha 8+ |
| Jasmine | 20.19+ | Jasmine 5+ and `@types/jasmine` 5+ |
| Cypress | 20+ | Cypress project |
| WebdriverIO | 20+ | `@wdio/reporter` 8+ |
| JUnit XML | 20+ | A tool that produces JUnit XML (Maven, Gradle, or another JUnit XML producer) |
| Pytest | 20+ | Python and `pytest` (the wrapper runs `python`/`python3`, or `py` on Windows) |
| .NET | 20+ | .NET SDK |
| Go | 20+ | Go toolchain |
| CLI | 20+ | A tool that produces CTRF JSON |

:::tip Rovo-enabled Jira workspace?
If your Jira workspace has Rovo enabled, use the **Testream Setup Agent** to finish setup with guided reporter recommendations, CI snippets, and first-run checks. In the Testream project page open **Settings → Projects & API keys → Get started with Rovo**, or follow the [AI-assisted setup guide](./ai-assisted-setup).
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
