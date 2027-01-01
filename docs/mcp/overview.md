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

Testream MCP lets an external AI client work with the test evidence your team already keeps in Testream for Jira. Connect Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP client to read runs, failures, test history, quality trends, BDD context, test cycles, manual evidence, and release readiness. When write groups are enabled, the client can also draft and manage BDD specs and library behaviors, create Jira issues from failed tests, link results and releases, manage test cycles, record results and notes, and upload evidence with short-lived tokens.

Every call uses the connected user's Jira permissions, so an AI client sees only what that person can already access in Jira.

![Testream Settings showing the five AI agent access groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

*Example shown with all MCP write groups enabled; write groups are off by default unless a Jira site administrator turns them on.*

## What You Can Ask Your AI Client

- Triage a failed CI run, inspect test results and diagnostics, and summarize baseline changes and test history.
- Request and check the status of a PDF run report, then open the report in Jira to download it.
- Review release readiness, linked cycles and runs, evidence gaps, and unreviewed agent evidence.
- Check an issue's BDD specs, coverage verdicts, freshness, linked runs, and full Gherkin when a list view is truncated.
- Read a Jira issue's context (summary, description, type, status, priority, labels, links, attachments, and latest comments) before drafting a BDD spec.
- Validate Gherkin and get ranked library step suggestions.
- Monitor quality trends, flaky tests, suite size, and suite changes.
- Draft or update a BDD spec and start or submit a coverage assessment when **Issue writes** is enabled.
- Attach existing library behaviors to an issue or link run evidence to a saved spec when **Issue writes** is enabled.
- Create a Jira issue from a failed test result, link results to issues, link runs to releases, and request run reports when **Run writes** is enabled.
- Create and update manual test cycles, add or remove cycle items, record results and notes, request evidence uploads, and request manual evidence reports when **Manual testing writes** is enabled.
- Create, rename, and delete BDD Library folders and create, update, or delete reusable behaviors when **Library writes** is enabled.

See [Use Cases](./use-cases) for role-based examples and [Workflows and Prompts](./workflows) for copy-ready prompts using real Testream runs.

## How Access Works

- Testream exposes a remote HTTP MCP server connected with OAuth.
- Jira permissions always apply underneath. The connected user sees only projects, issues, runs, evidence, and coverage data they can already access in Jira.
- Everyone in the project can connect an AI client.
- Only a Jira site administrator can change which tool groups are enabled or expose the app's tools in Atlassian Admin Hub.
- Setup steps are in [Connect an AI Client](./connect-ai-client).

## Current Capability Groups

Testream exposes **50 tools** across five capability groups. **Read tools** are on by default; every write group is off by default.

| Capability group | Tools | Default | What it allows |
| --- | --- | --- | --- |
| **Read tools** | 26 | On | Read test runs, filters, test results, diagnostics, test history, quality trends, run and manual evidence report status, behaviors, attachable behaviors, Gherkin validation and step suggestions, test cycles, cycle notes and results, issue specs, Jira issue context, release readiness, and the manual execution guide. |
| **Issue writes** | 7 | Off | Save, update, and delete unedited MCP draft issue specs; start or submit coverage assessments; attach existing behaviors to issues; link runs to specs as evidence. Attaches and links are flagged unreviewed, and people still review and approve coverage. |
| **Run writes** | 4 | Off | Create Jira issues from failed tests, link test results to issues, link runs to releases, and request PDF run reports. Created issues carry the client label. |
| **Manual testing writes** | 9 | Off | Record manual results, add or delete MCP notes, request evidence uploads, create or update manual cycles, add or remove cycle items, and request or retry manual evidence reports. |
| **Library writes** | 4 | Off | Create, rename, and delete BDD Library folders, and create, update, or delete reusable behaviors. Does not approve linked coverage. |

Write tools run as the connected user and require **Edit issues** or **Administer projects** permission in the Jira project. Creating a Jira issue from a failure with `create-bug-from-failure` also requires Jira's **Create issues** permission. Only a Jira site administrator can turn write groups on in **Settings → AI agents (MCP)**.

See [Tools and Capability Groups](./tools) for the full tool list, key inputs, and review boundaries.

## Agent-Executed Manual Tests and Review

An AI client can execute a manual test cycle item with a browser tool such as browse, Playwright MCP, or Chrome DevTools MCP. A browser tool is optional and only needed for agent-executed manual cycle items; other Testream MCP workflows do not need one. See [Browser Tool Setup](./browser-tool-setup).

- `get-test-cycle` returns the item's full Gherkin, latest result, review status, and evidence metadata. Use `list-test-cycle-notes` and `list-test-cycle-results` for history.
- `record-test-cycle-result` records an agent result as **unreviewed**. In Jira the cycle item shows **Executed by** `<client label as display name>` with **Awaiting approval** until a person confirms it, then shows **Approved by** `<display name>`.
- `request-evidence-upload` returns a short-lived, single-use upload token and upload URL for one file on the latest result. The AI client uploads the file from the tester's machine with a local `curl` command using the exact reserved size and content type.
- `request-evidence-report` generates a PDF evidence report for a cycle or result, or retries a failed one. Poll `get-evidence-report` for status; reports are viewed and downloaded in Jira, never from MCP.
- A person reviews and confirms evidence in Jira's cycle workspace. There is no MCP confirm tool. Unreviewed agent evidence counts in release readiness and is flagged; if a confirmed result's evidence changes later, it returns to **Unreviewed**.

## What It Does Not Do

- It does not bypass Jira permissions or Jira site administrator tool-group switches.
- It does not confirm manual results, approve or reject coverage assessments, or mark BDD specs ready.
- It does not return signed report URLs, evidence download URLs, or API keys. Report tools return report status, timestamps, and related run/report metadata, never a report URL; people view and download reports in Jira.
- It does not download, edit, or delete manual evidence, delete a whole test cycle, or edit or transition existing Jira issues. Write tools act only through the documented issue, link, release, cycle, spec, and library actions.
- It does not use MCP to confirm issue links or linked automation evidence. Those links remain flagged unreviewed; only agent-executed manual results have a **Confirm evidence** action in the Jira cycle workspace. Replace or remove a link through the normal Jira issue/behavior workflow when it needs to change.
- It does not run automated tests, replace human review, or make release decisions. Testream-computed verdicts are passed through as given.

## Next Steps

- [Connect an AI Client](./connect-ai-client) — set up a remote HTTP client and verify the connection.
- [Browser Tool Setup](./browser-tool-setup) — install a browser tool for agent-executed manual cycle items.
- [Tools and Capability Groups](./tools) — see every available tool and capability group.
- [Use Cases](./use-cases) — find workflows for developers, QA leads, reviewers, and product teams.
- [Workflows and Prompts](./workflows) — try copy-ready prompts using real FORGE-APP and BACKEND-API runs.
- [Test Cycles](../features/test-cycles) — review manual execution, evidence, and confirmation in Jira.
- [Release Visibility](../features/release-visibility) — review the release board behind release readiness answers.
