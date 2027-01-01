---
sidebar_position: 4
title: MCP-Assisted Setup
description: Connect an AI client to Testream MCP and let it guide setup with get-setup-guide, verify your first run with verify-setup, and get the manual playbook.
keywords:
  - mcp test setup jira
  - testream mcp setup
  - ai client testream setup
  - get-setup-guide mcp
  - verify-setup mcp
---

# MCP-Assisted Setup

Use an external AI client connected to **Testream MCP** to choose a reporter, shape CI guidance, and verify your first automated test run in Testream for Jira. This path works with Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP MCP client.

If you prefer guided setup inside Jira with Atlassian Rovo, use [AI-Assisted Setup with Rovo](./ai-assisted-setup) instead. If you already know your framework and just want to prove the first run manually, use the [Quick Start](./quick-start).

![Testream Settings, AI agents (MCP) tab showing the five capability groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

*Example shown with all MCP write groups enabled; write groups are off by default unless a Jira site administrator turns them on.*

:::warning Verify AI outputs
AI clients can make mistakes or suggest configuration that does not match your repository, CI provider, permissions, or Testream project. Review every install command, workflow snippet, reporter option, and API-key instruction before applying it. Treat AI guidance as a setup accelerator, not as a replacement for your own validation.
:::

## When to Use This

Use MCP-assisted setup when:

- You already use (or want to use) an external AI client with your Jira work.
- You are not sure which reporter or CI snippet matches your test project.
- You want the AI client to check whether Testream received your first run.
- You want to start BDD or manual Test Cycle work from the same client afterwards.

## Before You Start

You need:

- Testream for Jira installed in your Jira workspace.
- Access to the Jira project where Testream is configured.
- A test project that uses a supported Testream reporter or can produce CTRF/JUnit output.
- Preparedness to add a CI secret named `TESTREAM_API_KEY` if you automate the run in CI.

You do not need to paste a real API key into source code or chat. Setup guidance uses `TESTREAM_API_KEY` as a placeholder.

## 1. Connect Your AI Client

Follow [Connect an AI Client](../mcp/connect-ai-client) to:

1. Open **Testream → Settings → AI agents (MCP)** and copy the server URL from **Connect an AI client → Setup guide**.
2. Add the client to Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP client.
3. Complete Atlassian OAuth consent.
4. Have a Jira site administrator expose the tools in **Atlassian Admin → Apps → Sites → site → Connected apps → Testream → Tools → Expose tools to MCP-compatible apps**.

Read tools are on by default. Write groups are off until a Jira site administrator turns them on.

## 2. Ask the Client for Setup Guidance

Paste this prompt into your connected AI client:

```text
Use get-setup-guide for Playwright with GitHub Actions. Give me the reporter package, install command, CI secret name, workflow example, checklist, and API key steps.
```

Replace `Playwright` with a framework name or alias such as `Cypress`, `Jest`, `Vitest`, `pytest`, `java-junit`, `dotnet`, `go`, `jasmine`, `mocha`, or `webdriverio`.

`get-setup-guide` returns:

- `matched` and the matched `framework`
- `reporterPackage` and `installCommand`
- `apiKeySecretName` (the secret **name** only, never the key)
- `ciProvider`, `ciWorkflowGuidance`, and `githubActionsExample`
- `checklist`, `apiKeyCreationSteps`, and `configurationOptions`
- docs links (`reporter`, `cliOptions`, `sampleProject`)

If the framework is not recognised, it returns `matched: false` with `supportedFrameworks` and `ciProviders` so you can pick a valid name. `get-setup-guide` needs no Jira project and never returns an API key.

## 3. Create the Testream Project and Add the API Key

If you have not created a Testream project yet:

1. Open [testream.app/projects](https://testream.app/projects).
2. Create a new project and copy the one-time API key. The full key is shown only once when the project is created.
3. To use an existing project, select **Regenerate key** on its card or table row on the Projects page and copy the new one-time key from the dialog. The previous key stops working immediately.
4. Have a Jira project administrator return to the **Testream** project page, then open **Settings → Projects & API keys** and select **Add API key**, paste the key, select **Validate API Key**, then select **Add Key**.

![Add API key dialog in Testream Settings with the key field, Validate API Key, and Add Key actions](/img/product/testream-add-api-key.png)

Each key connects one test project's CI uploads to this Jira project. Keep the key secret: store it locally or in your CI secret manager, and never commit it.

## 4. Run the Tests and Verify the First Run

Apply the reporter change, set `TESTREAM_API_KEY` locally or in CI, and run your tests. Then ask the client:

```text
Call verify-setup for my Testream project and tell me the status and latestRunAt.
```

`verify-setup` returns:

- `status: "ready"` with `latestRunAt` when Testream has received a run for the project.
- `status: "waiting_for_first_run"` when no run has arrived yet.
- `source` (the Jira project and Testream project it checked) and freshness information.

If more than one Testream project is connected to the Jira project, name the one to check (for example "for the FORGE-APP project") or select it in Testream first.

If you see `waiting_for_first_run`, check the reporter command, CI secret name, Testream project connection, and workflow logs.

## 5. Continue With MCP Workflows

Once the first run is visible, the same AI client can:

- Ask for the manual execution playbook: `get-manual-execution-guide`. See [Browser Tool Setup](../mcp/browser-tool-setup) if you want an agent to run a manual Test Cycle item in a browser.
- Triage the latest failed run with `list-runs`, `get-run`, `list-test-results`, `get-test-result`, and `get-test-history`.
- Review release readiness with `get-release-readiness`.
- Check an issue's BDD specs and evidence with `get-issue-quality` and `get-issue-spec`.
- Draft BDD, assess coverage, manage Test Cycles, and author the BDD Library when the matching write groups are enabled.

More copy-ready prompts are in [Workflows and Prompts](../mcp/workflows) and role examples in [Use Cases](../mcp/use-cases).

## What MCP-Assisted Setup Does Not Do

- It does not create Jira projects or Testream projects.
- It does not create, rotate, or delete Testream API keys, and it does not read or change CI secrets.
- It does not expose tools unless a Jira site administrator enables **Expose tools to MCP-compatible apps** in Atlassian Admin Hub.
- It does not bypass Jira permissions or site-admin tool-group switches.
- It does not confirm manual results, approve coverage assessments, or mark BDD specs ready.

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| `matched: false` from `get-setup-guide` | The framework name was not recognised. Pick an `id` or `label` from `supportedFrameworks` in the response; aliases are accepted but only ids and labels are listed. |
| No server or no tools | Check Admin Hub exposure, then reconnect the AI client. |
| `not_configured` or `project_required` from `verify-setup` | Connect a Testream project to the Jira project, or name the `testreamProject` when several are connected. |
| `credential_invalid` | The stored API key is invalid. A Jira project administrator can remove it in **Settings → Projects & API keys**, select **Regenerate key** for the project in the Testream web app at [testream.app/projects](https://testream.app/projects) to copy a new key, then add it with **Add API key**. |
| `waiting_for_first_run` | Run the reporter with `TESTREAM_API_KEY` set, then call `verify-setup` again. |

## Next Steps

- [AI-Assisted Setup with Rovo](./ai-assisted-setup)
- [Quick Start](./quick-start)
- [Installation](./installation)
- [Connect an AI Client](../mcp/connect-ai-client)
- [Browser Tool Setup](../mcp/browser-tool-setup)
- [Tools and Capability Groups](../mcp/tools)
- [Workflows and Prompts](../mcp/workflows)
