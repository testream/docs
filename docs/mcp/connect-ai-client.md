---
sidebar_position: 2
title: Connect an AI Client
description: Connect Claude Code, OpenCode, Cursor, VS Code, or any remote HTTP AI client to the Testream MCP server using OAuth, Admin Hub exposure, and readiness checks.
keywords:
  - connect ai client testream
  - testream mcp setup
  - claude code testream mcp
  - jira mcp remote http server
---

# Connect an AI Client

Connect a remote HTTP AI client to Testream for Jira so it can call Testream tools using the connected user's Jira permissions. After this page, you should be able to verify the connection with a `list-runs` call from your client.

![Connect an AI client section in Testream Settings showing the server URL, readiness badges, and the first setup steps](/img/product/testream-mcp-connect-section.png)

*Example shown with all MCP write groups enabled; write groups are off by default unless a Jira site administrator turns them on.*

## Before You Start

You need:

- Testream for Jira installed in your Jira workspace.
- A Testream project connected to the Jira project you want to query.
- Access to the **Testream** project page in your Jira project.
- A remote HTTP (streamable) AI client, such as Claude Code, OpenCode, Cursor, or VS Code.
- A Jira site administrator available for Atlassian Admin Hub exposure and tool-group changes if they are not already configured.

## 1. Open AI Agent Access (MCP)

In your Jira project, open the **Testream** project page from the project navigation, then select **Settings → AI agents (MCP)**.

Check **AI agent access (MCP)** and **Readiness**:

- **MCP server: On/Off** — whether the server is enabled for this deployment.
- **Read tools** (26 tools) — on by default, so AI clients can read test evidence, run and manual evidence report status, the manual execution guide, and related context.
- **Issue writes** (7 tools) — off by default; a Jira site administrator can turn it on to save, update, or delete MCP draft specs, start or submit coverage assessments, attach behaviors, and link run evidence to specs.
- **Run writes** (4 tools) — off by default; a Jira site administrator can turn it on to create Jira issues from failed tests, link results and runs, and request PDF run reports.
- **Manual testing writes** (9 tools) — off by default; a Jira site administrator can turn it on to record manual results, add or delete MCP notes, request evidence uploads, create or update test cycles, add or remove cycle items, and request manual evidence reports.
- **Library writes** (4 tools) — off by default; a Jira site administrator can turn it on to create, rename, and delete BDD Library folders and create, update, or delete reusable behaviors.

## 2. Copy the Server URL

In the **Connect an AI client** card, select **Setup guide**. In step 1, copy the MCP server URL.

This is a remote HTTP MCP server URL for AI clients, not a browser link. Opening it in a browser or an SSE-only client returns HTTP 405.

Use the URL shown in your own Settings wherever the examples below use `<MCP_URL_FROM_SETTINGS>`.

## 3. Add Your Client

Remote HTTP snippets use OAuth and contain no secrets. Clients that only support stdio or SSE need a bridge to this remote HTTP endpoint.

### Claude Code

```bash
claude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>
```

### OpenCode

OpenCode v2 registers remote servers under `mcp.servers`. Add `testream` to your config:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "testream": {
        "type": "remote",
        "url": "<MCP_URL_FROM_SETTINGS>"
      }
    }
  }
}
```

### Cursor

Add `testream` under `mcpServers`:

```json
{
  "mcpServers": {
    "testream": {
      "type": "http",
      "url": "<MCP_URL_FROM_SETTINGS>"
    }
  }
}
```

### VS Code

Add `testream` under `servers`:

```json
{
  "servers": {
    "testream": {
      "type": "http",
      "url": "<MCP_URL_FROM_SETTINGS>"
    }
  }
}
```

### Generic remote HTTP

Use these values in any client that supports remote HTTP MCP servers:

```text
Transport: HTTP (streamable)
URL: <MCP_URL_FROM_SETTINGS>
```

## 4. Complete OAuth Consent

If your client asks for OAuth consent, finish the Atlassian sign-in flow. Consent scopes cover the Testream app's scopes, not every exposed tool. Jira permissions and the readiness switches still apply to each call.

## 5. Expose Tools in Admin Hub

A Jira site administrator must expose the app's tools:

1. Open [Atlassian Admin](https://admin.atlassian.com/).
2. Go to **Apps → Sites → site → Connected apps → Testream → Tools**.
3. Select **Expose tools to MCP-compatible apps**.

Testream cannot read that Admin Hub setting itself. If tools stay hidden there, clients see no tools even when readiness in Settings is On.

## 6. Verify the Connection

Ask your client to run `list-runs` for a Jira project. Production exposes **50 tools** with unsuffixed names; use the tool names your client shows if they differ. Confirm that a known Testream run appears in the result. Try this prompt:

```text
Run list-runs for my Jira project and show the latest Testream runs.
```

Two quick checks in the same conversation:

```text
Call get-release-readiness for my Jira project and release <release name>.
```

```text
Call get-issue-quality for Jira issue <ISSUE_KEY>.
```

If those return data, the client is connected and OAuth is complete.

## Browser Tool for Manual Execution

A browser tool is optional and only needed when you want the AI client to execute a manual Test Cycle item in a real browser. Other Testream MCP workflows do not need one.

- **browse (recommended):** install with `curl -fsSL https://opencode.ai/browse/install | bash` or `npx @opencode/browse install`, then run `browse status` to confirm the relay, extension, and pairing are ready. Ask the tester before running an install command, and restart or reload the MCP client afterwards.
- **Playwright MCP:** add `npx @playwright/mcp@latest` to the client config (Claude Code: `claude mcp add playwright npx @playwright/mcp@latest`), then check that `browser_*` tools are available.
- **Chrome DevTools MCP:** add `npx chrome-devtools-mcp@latest` and restart the client.
- **Guided tester fallback:** the tester drives the app and reports what they see, and the agent records the result and note with the tools it has.

For full steps, see [Browser Tool Setup](./browser-tool-setup).

### Portable manual-execution skill

The manual execution playbook is also available as a portable skill:

- Claude Code: `~/.claude/skills/testream-execute-manual-cycle-item/SKILL.md`
- OpenCode: `~/.config/opencode/skills/testream-execute-manual-cycle-item/SKILL.md`
- Other clients: ask the agent to call `get-manual-execution-guide` or paste the playbook into your agent instructions.

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| HTTP 405 | The MCP URL was opened in a browser or called as SSE. Use a remote HTTP (streamable) client, not a browser or SSE-only client. |
| HTTP 401 | OAuth consent was not completed or the client is not authorized. Reconnect the client and finish Atlassian OAuth. |
| No server or no tools | Check Admin Hub: **Apps → Sites → site → Connected apps → Testream → Tools → Expose tools to MCP-compatible apps**, then reconnect the client. |
| `disabled` | The Testream MCP server is switched off for this deployment. |
| `capability_off` | A Jira admin switched off that tool group in Settings. Turn the group on to use those tools. |
| `not_configured` | No Testream project is connected to that Jira project. Connect one in Testream first. |
| `project_required` | More than one Testream project is connected; pass `testreamProject` or select the project in Testream. |
| `credential_invalid` | The stored API key for this project is invalid. In Jira open **Settings → Projects & API keys**, remove the invalid key, select **Regenerate key** for the project in the Testream web app at [testream.app/projects](https://testream.app/projects) and copy the new key, then add it with **Add API key**. Adding or removing keys requires Jira project admin permission. |
| `evidence_too_large` | The file is larger than the plan allows. Check `maxSizeBytes`, resize or crop the file, and retry. |
| `evidence_limit` | The result already has the maximum number of evidence files allowed by the plan. Remove or replace evidence, or use a plan that allows more files per result. |
| `plan_limit` | The request is beyond the project's Testream plan (for example a longer trend or history lookback). The response names the allowed limit. |
| `result_conflict` | Another person or agent recorded a result after you read the cycle item. Re-read with `get-test-cycle` and retry with the current `resultId` as `expectedResultId`. |
| `cycle_closed` | The Test Cycle cannot accept this change. Completed cycles reject results, notes, evidence uploads, and adding items; archived cycles reject all changes except restoring state to `active`. |

## What This Setup Does Not Do

- It does not bypass Jira site administrator tool-group switches or Admin Hub exposure.
- It does not bypass Jira permissions; the connected user still sees only what they can access in Jira.
- It does not store API keys in the client snippets.
- It does not approve or reject coverage assessments; people review those in Jira.
- It reads a Jira issue's summary and description through `get-jira-issue` only as the connected user; it does not edit existing Jira issues or read custom fields. **Run writes** can create a new Jira issue from a failed test when enabled.
- It does not confirm agent-executed manual results or change a release verdict. A person confirms evidence in the Jira cycle workspace.
- It does not work from a browser or SSE-only client without a bridge to the remote HTTP endpoint.

## Next Steps

- [Browser Tool Setup](./browser-tool-setup) — set up browse, Playwright MCP, or Chrome DevTools MCP for agent-executed manual Test Cycle items.
- [Tools and Capability Groups](./tools) — see every available tool and capability group.
- [Use Cases](./use-cases) — find workflows for your team role.
- [Workflows and Prompts](./workflows) — try copy-ready prompts with real Testream runs.
- [Testream MCP Overview](./overview) — understand what AI clients can do with Testream.
