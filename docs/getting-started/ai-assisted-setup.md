---
sidebar_position: 3
title: AI-Assisted Setup with Rovo
description: Use the Testream Setup Agent in Jira to choose the right reporter, generate CI guidance, and verify that Testream receives your first automated test run.
keywords:
  - rovo testream setup
  - ai assisted jira test reporting setup
  - reporter recommendation jira
  - first test run jira rovo
---

# AI-Assisted Setup with Rovo

Use the **Testream Setup Agent** in Jira to choose a reporter, shape CI guidance, and verify that Testream receives your first test run. For the product overview and boundaries, see the dedicated [Testream Setup Agent](../features/testream-setup-agent) page.

This page is for teams that want guided setup inside Jira with Rovo. If you want an external AI client to guide setup through Testream MCP (`get-setup-guide`, `verify-setup`), use [MCP-Assisted Setup](./mcp-assisted-setup). If you already know your framework and just want to prove the first run, use the [Quick Start](./quick-start).

:::warning Verify Rovo outputs
Rovo can make mistakes or suggest configuration that does not match your repository, CI provider, permissions, or Testream project. Review every install command, workflow snippet, reporter option, and API-key instruction before applying it. Treat Rovo guidance as a setup accelerator, not as a replacement for your own validation.
:::

## When to Use This

Use the Testream Setup Agent when:

- You are not sure which reporter matches your test project.
- You want CI guidance for GitHub Actions, GitLab CI, Bitbucket Pipelines, Azure Pipelines, CircleCI, or Jenkins.
- You want a first-run checklist before changing your pipeline.
- You want Rovo to help confirm whether Testream received a run.

## Before You Start

You need:

- Testream for Jira installed in your Jira workspace.
- Access to the Jira project where Testream is configured.
- A test project that uses one of the supported Testream reporters or can produce CTRF/JUnit output.
- Permission to add a CI secret named `TESTREAM_API_KEY`, if you plan to automate the run in CI.

You do not need to paste a real API key into source code or chat. The setup agent uses `TESTREAM_API_KEY` as a placeholder while you shape the workflow.

## 1. Open the Testream Setup Agent

1. Open your Jira project and select **Testream** in the project navigation.
2. Open **Settings → Projects & API keys**.
3. In the **Set up Testream with Rovo** section, select **Get started with Rovo**.

![Testream Settings showing the Set up Testream with Rovo callout and Projects and API keys](/img/product/testream-projects-api-keys.png)

## 2. Choose Your Stack and CI Provider

In the **Set up Testream with Rovo** dialog, choose:

- **Project/test framework** - for example Playwright, Cypress, Jest, Jasmine, Vitest, WebdriverIO, Mocha, Go, pytest, JUnit XML, or .NET.
- **CI provider** - for example GitHub Actions, GitLab CI, Bitbucket Pipelines, Azure Pipelines, CircleCI, Jenkins, or **I'm not sure**.

Testream maps those choices to the closest reporter, sample project, and setup template before opening Rovo. The **Setup preview** shows the reporter, CI provider, and secret placeholder.

![Set up Testream with Rovo dialog with a framework and CI provider selected](/img/product/testream-rovo-setup-selection.png)

## 3. Use the Rovo Recommendation

Rovo opens with the selected project context and setup recommendation. It can provide:

- The recommended Testream reporter package.
- The install command for your framework.
- The relevant documentation link.
- A sample project reference.
- CI workflow guidance for your selected provider.
- A first-run checklist.

Verify and follow the recommendation to update your reporter config or CI workflow. Keep `TESTREAM_API_KEY` as the secret name in generated examples, and store the real key only in your CI secret manager and Testream settings.

## 4. Add the API Key

If you have not created a Testream project yet:

1. Open [testream.app/projects](https://testream.app/projects).
2. Create a new project and copy the one-time API key. The full key is shown only once when the project is created.
3. To use an existing project, select **Regenerate key** on its card or table row on the Projects page and copy the new one-time key from the dialog. The previous key stops working immediately.
4. Add it locally for a proof run, or store it in CI as `TESTREAM_API_KEY`.

Then have a Jira project administrator return to the Jira Testream project page and open **Settings → Projects & API keys**. Select **Add API key**, paste the key, select **Validate API Key**, and then select **Add Key**.

![Add API key dialog in Testream Settings with the key field, Validate API Key, and Add Key actions](/img/product/testream-add-api-key.png)

## 5. Run Tests Once

Run your tests through the path from the recommendation. Plugin reporters use your normal test command; wrapper reporters (.NET, pytest, Go, JUnit, and CLI) run through the Testream wrapper command. The reporter should upload results when `TESTREAM_API_KEY` is available.

After the run finishes, tell Rovo that the tests have run. The setup agent can check whether Testream received a run for the Jira project and return the next step:

- If a run was received, open **Overview** or **Runs** and review the results.
- If no run was received, check the reporter command, CI secret name, project key, and workflow logs.

![Testream Runs page with imported automated test runs](/img/product/testream-test-runs.png)

## What the Testream Setup Agent Does Not Do

- It does not store generated CI snippets as a Testream object.
- It does not ask you to paste raw API keys into source files.
- It does not replace your CI secret manager.
- It does not require screenshots or artifacts for setup verification; the first successful Testream ingestion is enough.
- It does not create Jira projects, create or rotate Testream API keys, or change CI secrets.

## Next Steps

- [MCP-Assisted Setup](./mcp-assisted-setup) - use an external AI client with `get-setup-guide` and `verify-setup`.
- [Quick Start](./quick-start)
- [Reporter installation](./installation)
- [BDD Specs](../features/bdd-gherkin-specs)
- [BDD Coverage Agent](../features/bdd-coverage-agent)
- [Test Run Summaries in Jira Issues](../features/test-run-summaries-in-jira-issues)
- [Atlassian Marketplace listing](https://marketplace.atlassian.com/apps/3048460704)
