---
sidebar_position: 1
title: Testream MCP Overview
description: Connect AI clients to Testream for Jira to inspect test runs, failures, trends, BDD context, test cycles, and release readiness with Jira permissions.
keywords:
  - testream mcp
  - jira mcp server
  - ai agent test results jira
  - mcp test management
---

# Testream MCP Overview

Testream MCP lets an external AI client work with the test evidence your team already keeps in Testream for Jira. Connect Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP client to ask about runs, failures, quality trends, BDD context, manual test cycles, and release readiness. When write groups are enabled, the client can also manage BDD specs, create Jira issues from failed tests, link results to issues and runs to releases, and record manual test cycle results and notes.

Access uses the connected user's Jira permissions, so an AI client sees only what that person can already access in Jira.

![Testream Settings showing AI agent access tool groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

## What You Can Ask Your AI Client

- Triage a failed CI run and summarize failing tests and comparison context.
- Review release readiness, linked cycles, and evidence gaps.
- Check an issue's BDD specs, coverage verdicts, freshness, and linked runs.
- Read a Jira issue's summary and description (acceptance criteria when written there) before drafting a BDD spec.
- Monitor quality trends, flaky tests, suite size, and suite changes.
- Draft or update a BDD spec and start a coverage assessment when **Issue writes** is enabled.
- Create a Jira issue from a failed test result and link the result to it when **Run writes** is enabled.
- Link a test result to an existing Jira issue, or link a run to a Jira release, when **Run writes** is enabled.
- Record a manual test cycle result or add a note to a cycle item when **Manual testing writes** is enabled.

See [Use Cases](./use-cases) for role-based examples and [Workflows and Prompts](./workflows) for copy-ready prompts using real Testream runs.

## How Access Works

- Testream exposes a remote HTTP MCP server connected with OAuth.
- Jira permissions always apply underneath. The connected user sees only projects, issues, runs, and coverage data they can already access in Jira.
- Everyone in the project can connect an AI client.
- Only a Jira site administrator can change which tool groups are enabled or expose the app's tools in Atlassian Admin Hub.
- Setup steps are in [Connect an AI Client](./connect-ai-client).

## Current Capability Groups

| Capability group | Default | What it allows |
| --- | --- | --- |
| **Read tools** | On | Read test runs, results, quality trends, behaviors, test cycles, issue quality, Jira issue context, and release readiness. |
| **Issue writes** | Off | Save and update draft BDD specs and start or submit coverage assessments on Jira issues. A person still reviews every assessment. |
| **Run writes** | Off | Create Jira issues from failed tests, link test results to issues, and link test runs to Jira releases. Created issues carry the client label. |
| **Manual testing writes** | Off | Record manual test cycle results and add notes to cycle items. The connected user is recorded, and MCP writes include the client label. |

Write tools run as the connected user and require **Edit issues** or **Administer projects** permission in the Jira project. Creating a Jira issue from a failure with `create-bug-from-failure` also requires Jira's **Create issues** permission.

See [Tools and Capability Groups](./tools) for the full tool list and review boundaries.

## What It Does Not Do

- It does not bypass Jira permissions or Jira site administrator tool-group switches.
- It does not run tests, upload artifacts, or attach evidence files to Jira issues.
- It does not expose API keys or credentials.
- It does not replace human assessment review or a person's decision to mark a BDD spec ready.
- It does not edit or transition existing Jira issues; **Run writes** can create a new Jira issue from a failed test result when enabled.
- It does not upload manual test-cycle evidence, edit or delete notes or cycles, or return earlier result attempts through MCP. Recording a new result appends a new attempt, and `get-test-cycle` returns the latest result per item.
- It does not change completed or archived test cycles.

## Next Steps

- [Connect an AI Client](./connect-ai-client) — set up a remote HTTP client and verify the connection.
- [Tools and Capability Groups](./tools) — see every available tool and capability group.
- [Use Cases](./use-cases) — find workflows for developers, QA leads, reviewers, and product teams.
- [Workflows and Prompts](./workflows) — try copy-ready prompts using real FORGE-APP and BACKEND-API runs.
- [Test Run Details](../features/test-run-details) — inspect the run evidence AI clients can read.
- [Release Visibility](../features/release-visibility) — review the release board behind release readiness answers.
