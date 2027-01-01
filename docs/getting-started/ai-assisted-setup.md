---
sidebar_position: 3
title: AI-Assisted Setup
description: Use the Testream Setup Agent in Jira or an external AI client with MCP setup tools to choose a reporter, get CI guidance, and verify your first run in Jira.
keywords:
  - rovo testream setup
  - ai assisted jira test reporting setup
  - reporter recommendation jira
  - first test run jira rovo
  - mcp test setup jira
---

# AI-Assisted Setup

There are two guided ways to set up Testream: use the **Testream Setup Agent** inside Jira with Atlassian Rovo, or connect an external AI client to **Testream MCP** and let it guide you with the setup tools. Both can choose a reporter, shape CI guidance, and help you confirm that Testream receives your first test run.

For the Rovo agents and boundaries, see [Rovo Setup Agent](../features/rovo-setup-agent).
For external AI clients, see [Testream MCP Overview](../mcp/overview).

If you already know your framework and just want to prove the first run, use the [Quick Start](./quick-start).

:::warning Verify AI outputs
Rovo and external AI clients can make mistakes or suggest configuration that does not match your repository, CI provider, permissions, or Testream project.
Review every install command, workflow snippet, reporter option, and API-key instruction before applying it.
Treat AI guidance as a setup accelerator, not as a replacement for your own validation.
:::

## When to Use This

Use a guided setup path when:

- You are not sure which reporter matches your test project.
- You want CI guidance for GitHub Actions, GitLab CI, Bitbucket Pipelines, Azure Pipelines, CircleCI, or Jenkins.
- You want a first-run checklist before changing your pipeline.
- You want help confirming whether Testream received a run.

## Before You Start

You need:

- Testream for Jira installed in your Jira workspace.
- Access to the Jira project where Testream is configured.
- A test project that uses one of the supported Testream reporters or can produce CTRF/JUnit output.
- Permission to add a CI secret named `TESTREAM_API_KEY`, if you plan to automate the run in CI.

You do not need to paste a real API key into source code or chat.
The setup guidance uses `TESTREAM_API_KEY` as a placeholder while you shape the workflow.

## Path A: Use the Testream Setup Agent in Jira (Rovo)

### 1. Open the Rovo setup entry point

1.
Open your Jira project and select **Testream** in the project navigation.
2.
Open **Settings → Projects & API keys**.
3.
In the **Set up Testream with Rovo** section, select **Get started with Rovo**.

![Testream Settings showing the Set up Testream with Rovo callout and Projects and API keys](/img/product/testream-projects-api-keys.png)

### 2. Choose your stack and CI provider

In the **Set up Testream with Rovo** dialog, choose:

- **Project/test framework** - for example Playwright, Cypress, Jest, Jasmine, Vitest, WebdriverIO, Mocha, Go, pytest, JUnit XML, or .NET.
- **CI provider** - for example GitHub Actions, GitLab CI, Bitbucket Pipelines, Azure Pipelines, CircleCI, Jenkins, or **I'm not sure**.

Testream maps those choices to the closest reporter, sample project, and setup template before opening Rovo.
The preview shows the reporter, CI provider, and secret placeholder.

![Set up Testream with Rovo dialog for selecting a test framework and CI provider](/img/product/testream-rovo-setup-selection.png)

### 3. Use the Rovo recommendation

Rovo opens with the selected project context and setup recommendation.
It can provide:

- The recommended Testream reporter package.
- The install command for your framework.
- The relevant documentation link.
- A sample project reference.
- CI workflow guidance for your selected provider.
- A first-run checklist.

Verify and follow the recommendation to update your reporter config or CI workflow.
Keep `TESTREAM_API_KEY` as the secret name in generated examples, and store the real key only in your CI secret manager and Testream settings.

### 4. Add the API key

If you have not created a Testream project yet:

1.
Open [testream.app/projects](https://testream.app/projects).
2.
Create a new project or select an existing one.
3.
Copy the one-time API key.
4.
Add it locally for a proof run, or store it in CI as `TESTREAM_API_KEY`.

Then return to the Jira Testream project page and open **Settings → Projects & API keys**.
Select **Add API key**, paste the key, select **Validate API Key**, and then select **Add Key**.

![Add API key dialog in Testream Settings with the key field, Validate API Key, and Add Key actions](/img/product/testream-add-api-key.png)

### 5. Run tests once

Run your tests locally or from CI.
The reporter should upload results when `TESTREAM_API_KEY` is available.

After the run finishes, tell Rovo that the tests have run.
The setup agent can check whether Testream received a run for the Jira project and return the next step:

- If a run was received, open the **Overview** page or **Runs** and review the results.
- If no run was received, check the reporter command, CI secret name, project key, and workflow logs.

![Testream Runs page confirming that Testream received and displayed the first automated run](/img/product/testream-test-runs.png)

### What Rovo Setup Agent Does Not Do

- It does not store generated CI snippets as a Testream object.
- It does not ask you to paste raw API keys into source files.
- It does not replace your CI secret manager.
- It does not require screenshots or artifacts for setup verification; the first successful Testream ingestion is enough.

## Path B: Use an External AI Client (MCP)

If you use Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP MCP client, you can use the Testream MCP setup tools instead of or alongside Rovo:

1.
Connect your AI client as described in [Connect an AI Client](../mcp/connect-ai-client).
2.
Ask the client to call `get-setup-guide` for your framework and CI provider, for example: "Use `get-setup-guide` for Playwright with GitHub Actions.
Show me the install command, CI secret name, workflow example, checklist, and API key creation steps."
3.
`get-setup-guide` returns the reporter package, install command, CI secret name (`apiKeySecretName`), CI workflow guidance, a GitHub Actions example, a setup checklist, API key creation steps, configuration options, and docs links.
It never returns an API key.
4.
Create the Testream project and API key at [testream.app/projects](https://testream.app/projects), then add the key in Jira under **Settings → Projects & API keys → Add API key**.
5.
Apply the reporter change, set `TESTREAM_API_KEY` locally or in your CI secret store, and run your tests.
6.
Ask the client to call `verify-setup` for your Testream project.
It returns `status: "ready"` with `latestRunAt` when Testream has received a run, or `status: "waiting_for_first_run"` when it has not.
7.
For manual Test Cycle work, ask the client to call `get-manual-execution-guide`, or set up a browser tool with [Browser Tool Setup](../mcp/browser-tool-setup).

The MCP setup tools return guidance and verification status only.
They do not create Jira projects, create or rotate API keys, or read or change CI secrets.
Testream MCP also requires Jira site admin exposure in Atlassian Admin Hub before clients see tools.
See [Connect an AI Client](../mcp/connect-ai-client) for the exact steps.

## Next Steps

- [Quick Start](./quick-start)
- [Reporter installation](./installation)
- [Connect an AI Client](../mcp/connect-ai-client)
- [Browser Tool Setup](../mcp/browser-tool-setup)
- [BDD Specs](../features/bdd-gherkin-specs)
- [BDD Coverage Agent](../features/bdd-coverage-agent)
- [Test Run Summaries in Jira Issues](../features/test-run-summaries-in-jira-issues)
- [Atlassian Marketplace listing](https://marketplace.atlassian.com/apps/3048460704)
