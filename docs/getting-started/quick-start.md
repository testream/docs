---
sidebar_position: 2
title: Quick Start
description: Publish your first automated test run into Jira in about five minutes with your existing framework, a Testream reporter path, or AI-assisted MCP setup.
keywords:
  - quick start jira test reporting
  - first automated test run jira
  - testream quick start
  - send test results to jira
---

# Quick Start

Publish your first automated test run into Jira in about five minutes. By the end, you should see a real run with status, framework metadata, branch or CI context, and available failure evidence inside your Jira project.

If you are still evaluating the product path rather than the exact setup flow, start with [Jira test reporting](https://testream.app/jira-test-reporting) or [CI/CD test results in Jira](https://testream.app/ci-test-results-jira).

These steps work for every supported framework. Use the reporter guide for your stack when you need framework-specific configuration, or let an AI client guide you with `get-setup-guide` as described below.

## Choose your starting point

| Your situation | Recommended path |
| --- | --- |
| You know your framework | Choose its [reporter guide](./installation#reporters). |
| You have CTRF JSON output already | Use the [CLI Reporter](../reporters/cli). |
| You have JUnit XML output | Use the [JUnit Reporter](../reporters/junit). |
| You want an AI client to guide setup | Use the [MCP-powered setup](#set-up-with-an-ai-client-mcp) below or the full [MCP-Assisted Setup](./mcp-assisted-setup) page. |
| You are unsure about the reporter or CI configuration | Use the [Testream Setup Agent](./ai-assisted-setup). |

## Before You Start

You need:

- [Testream for Jira installed](./installation) in your Jira workspace.
- A codebase with automated tests.
- Permission to create a Testream project or access an existing project API key.
- A Jira project administrator to add or remove API keys in the Testream project page **Settings → Projects & API keys**.

## 1. Create a Testream Project and Connect Its API Key

1. Sign up at [testream.app](https://testream.app) and open [testream.app/projects](https://testream.app/projects).
2. Create a project and copy the one-time API key. The full key is shown only once when a project is created.
3. To use an existing project, select **Regenerate key** on its card or table row on the [Projects page](https://testream.app/projects) and copy the new one-time key from the dialog. The previous key stops working immediately.
4. In Jira, open your project, select **Testream** in the project navigation, then open **Settings → Projects & API keys**.
5. Select **Add API key**, paste the key, select **Validate API Key**, then select **Add Key**.

![Testream Settings showing the Projects and API keys tab](/img/product/testream-projects-api-keys.png)

For more detail on the Settings tabs, see [Connect an AI Client](../mcp/connect-ai-client).

## 2. Choose Your Reporter

Open the [reporter table](./installation#reporters), choose the guide for your stack, and add the minimal configuration. If your tool already produces CTRF JSON, use the [CLI Reporter](../reporters/cli); if it produces JUnit XML, use the [JUnit Reporter](../reporters/junit). Other formats need a reporter or converter that emits CTRF.

## 3. Set `TESTREAM_API_KEY`

Set your Testream API key locally for the first proof, or store it in your CI secret manager.

**Locally** - export it in the shell that runs the tests. A `.env` file alone is not loaded by most reporters (Playwright, Jest, Cypress, Mocha, Jasmine, and WebdriverIO do not load it automatically). Use `export TESTREAM_API_KEY=...`, run with `node --env-file=.env ...`, or load dotenv in your reporter config. Do not commit the key:

```bash
export TESTREAM_API_KEY=your_api_key_here
```

**In CI (GitHub Actions)** - add `TESTREAM_API_KEY` as a repository secret (**Settings → Secrets and variables → Actions → New repository secret**), then reference it in your workflow:

```yaml
env:
  TESTREAM_API_KEY: ${{ secrets.TESTREAM_API_KEY }}
```

## 4. Run Your Tests

Run your tests through the path described in your reporter guide. Plugin reporters (Playwright, Cypress, Jest, Jasmine, Vitest, WebdriverIO, and Mocha) use your normal test command once configured. Wrapper reporters (.NET, pytest, Go, JUnit, and CLI) run the tests or report conversion through the Testream command instead of running plain `dotnet test`, `pytest`, `go test`, or manual conversion separately.

Examples for plugin reporters:

```bash
npx playwright test
```

```bash
npm test
```

Example for a wrapper reporter:

```bash
npx @testream/dotnet-reporter -k $TESTREAM_API_KEY
```

## 5. Confirm the Run in Jira

Open your Jira project where Testream is installed, select **Testream**, and open **Runs** in the top navigation.

![Testream Runs page showing imported automated runs with project, branch, status, test counts, and timestamps](/img/product/testream-test-runs.png)

A successful first proof should show:

- Run status and pass rate
- Failed tests, if any
- Framework and run metadata
- Branch, commit, or CI context when provided
- Artifacts such as screenshots, traces, videos, or logs when your reporter uploads them

If no run appears, check that `TESTREAM_API_KEY` is available to the test process, that the key is connected in **Settings → Projects & API keys**, and that the reporter is configured for your framework.

## Set up with an AI client (MCP)

If you use Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP MCP client, you can ask the client to shape the setup for you.

![Testream Settings, AI agents (MCP) tab showing the five capability groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

*Example shown with all MCP write groups enabled; write groups are off by default unless a Jira site administrator turns them on.*

1. Connect the client as described in [Connect an AI Client](../mcp/connect-ai-client).

2. Ask the client for setup guidance with this prompt:

```text
Use get-setup-guide for my framework and CI provider, then give me the install command, CI snippet, checklist, and API key steps.
```

3. Apply the recommendation, run the tests, and ask the client:

```text
Call verify-setup for my Testream project and tell me whether a run arrived.
```

4. `verify-setup` returns `status: "ready"` with `latestRunAt` when the run is there, or `status: "waiting_for_first_run"` when it is not.

The MCP setup tools return guidance and verification status only. They never create a Jira project or API key, and they never read or change CI secrets. Review the guidance against your repository before applying it.

See [MCP-Assisted Setup](./mcp-assisted-setup) for the full walkthrough, prompts, and troubleshooting.

## Optional Paths

### Let Rovo guide setup

If you want help choosing the right reporter or shaping your CI workflow, open your Jira project, select **Testream**, then open **Settings → Projects & API keys → Get started with Rovo**. The **Testream Setup Agent** can recommend a reporter, sample project, CI snippet, and first-run checklist.

→ [Use AI-assisted setup](./ai-assisted-setup)

### Add BDD Specs after runs are flowing

After your first test runs are flowing into Testream, you can add **Testream BDD Specs** to Jira issues. Rovo can draft or improve Gherkin scenarios and assess them against the test evidence Testream captures from CI.

→ [Learn about BDD Specs](../features/bdd-gherkin-specs)

### Build reusable BDD workflows after the first run

If your team wants reusable behavior coverage beyond one Jira issue, the next step is usually:

1. Create behaviors in [BDD Library](../features/bdd-library)
2. Reuse them across issues
3. Build [Test Cycles](../features/test-cycles) for manual execution
4. Review [Release Visibility](../features/release-visibility) for linked evidence and gaps before the release review

For the broader product overview first, see [BDD Jira integration](https://testream.app/bdd-jira-integration).

## What's Next?

- [Reporter installation](./installation#reporters) - choose the setup guide for your stack
- [Jira Integration](../jira-integration/overview) - surface test results directly in Jira
- [BDD Library](../features/bdd-library) - manage reusable behaviors for Jira work and releases
- [Test Cycles](../features/test-cycles) - execute manual coverage from reusable behaviors
- [Test Run Summaries in Jira Issues](../features/test-run-summaries-in-jira-issues) - see issue-level run context
- [CI/CD test results in Jira](https://testream.app/ci-test-results-jira) - understand the higher-level product path
- [Jira release test management](https://testream.app/jira-release-test-management) - see how release readiness stays tied to automated evidence
