---
sidebar_position: 10
title: Testream Setup Agent
description: Use the Testream Setup Agent in Jira to choose a reporter, shape CI guidance, and verify that the first automated Testream run arrives successfully in Jira.
keywords:
  - testream setup agent jira
  - rovo setup agent jira
  - ai test reporting setup
  - testream reporter setup
  - jira ci test setup
---

# Testream Setup Agent

The **Testream Setup Agent** guides the first connection between an existing test project, its CI provider, and Testream for Jira. It can recommend a reporter, provide a starting CI workflow, link to the relevant guide, and help verify that the first run arrived.

![Testream Settings showing the Set up Testream with Rovo callout](/img/product/testream-projects-api-keys.png)

:::warning Review every recommendation
Rovo is a setup accelerator. Check every command, package, workflow snippet, permission, and API-key instruction against your repository and CI provider before applying it.
:::

## When should I use it?

Use the Setup Agent when you are unsure which reporter matches your framework, want a CI starting point, or want a checklist for verifying the first ingestion. If you already know your stack, the [Quick Start](../getting-started/quick-start) and [reporter guides](../getting-started/installation#reporters) are usually faster.

## Start guided setup

### 1. Choose your stack

In your Jira project, open the **Testream** project page, then open **Settings → Projects & API keys**. In the **Set up Testream with Rovo** section, select **Get started with Rovo**. Select the project or test framework you use and your CI provider. If you are unsure, choose **I'm not sure** and use the recommendation as a starting point.

![Testream setup dialog for choosing a framework and CI provider](/img/product/testream-rovo-setup-dialog.png)

The setup flow supports the Testream reporter paths for Playwright, Cypress (including Cypress Component Testing), Jest, Jasmine, Vitest, WebdriverIO, Mocha, Go, pytest, JUnit XML, Java/JUnit, and .NET (including xUnit, NUnit, and MSTest variants). The CLI Reporter is documented separately in the [CLI Reporter guide](../reporters/cli).

![Set up Testream with Rovo dialog with Playwright and GitHub Actions selected](/img/product/testream-rovo-setup-selection.png)

### 2. Apply the recommendation carefully

The agent can suggest:

- The closest Testream reporter package.
- An install command and reporter configuration.
- A documentation link or sample project.
- CI guidance for providers such as GitHub Actions, GitLab CI, Bitbucket Pipelines, Azure Pipelines, CircleCI, or Jenkins.
- A first-run verification checklist.

Use `TESTREAM_API_KEY` as the secret name in examples. Store the real key in your local environment or CI secret manager; never commit it or paste it into a source file.

### 3. Verify the first ingestion

Run the test or reporter command from the recommendation. Plugin reporters such as Playwright, Jest, Vitest, Jasmine, Mocha, WebdriverIO, and Cypress use your existing test command; wrapper reporters such as .NET, pytest, Go, JUnit, and the CLI run through the Testream wrapper command. Then open **Overview** or **Runs** in the Testream project page in Jira and check for a run with status, framework metadata, and any available branch, commit, or artifact context.

![Testream Runs page with imported automated test runs](/img/product/testream-test-runs.png)

If no run appears, check the API-key environment, reporter configuration, selected Testream project, and CI logs. The [Quick Start](../getting-started/quick-start) has a framework-neutral verification checklist.

## What the Setup Agent does not do

- It does not replace your CI secret manager or store your API key for you.
- It does not guarantee that a generated command matches your repository.
- It does not replace the framework-specific reporter documentation.
- It does not make release decisions or assess BDD coverage; use the [BDD Coverage Agent](./bdd-coverage-agent) for evidence review with Rovo.

## Next Steps

- [AI-Assisted Setup procedure](../getting-started/ai-assisted-setup) - follow the full Jira setup flow.
- [Installation](../getting-started/installation) - compare all reporter paths.
- [BDD Coverage Agent](./bdd-coverage-agent) - assess BDD scenarios against captured evidence.
- [Jira Integration](../jira-integration/overview) - understand where evidence appears in Jira.
