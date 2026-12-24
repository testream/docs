---
sidebar_position: 2
title: Connect an AI Client
description: Connect Claude Code, OpenCode, Cursor, VS Code, or any remote HTTP AI client to Testream's MCP server using OAuth, Admin Hub exposure, and readiness checks.
keywords:
  - connect ai client testream
  - testream mcp setup
  - claude code testream mcp
  - jira mcp remote http server
---

# Connect an AI Client

Connect a remote HTTP AI client to Testream for Jira so it can call Testream tools using the connected user's Jira permissions. After this page, you should be able to verify the connection with a `list-runs` call from your client.

![Testream Settings showing AI agent access tool groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

## Before You Start

You need:

- Testream for Jira installed in your Jira workspace.
- A Testream project connected to the Jira project you want to query.
- Access to **Apps → Testream → Settings** in Jira.
- A remote HTTP (streamable) AI client, such as Claude Code, OpenCode, Cursor, or VS Code.
- A Jira site administrator available for Atlassian Admin Hub exposure and tool-group changes if they are not already configured.

## 1. Open AI Agent Access (MCP)

Open Jira and go to **Apps → Testream → Settings**. In the **AI agent access (MCP)** section, check **Readiness**:

- **MCP server: On** — the server is enabled for this deployment.
- **Read tools** — on by default, so AI clients can read test evidence.
- **Issue writes** — off by default; a Jira site administrator can turn it on.
- **Run writes** — off by default; a Jira site administrator can turn it on to create Jira issues from failed tests and link results to issues and runs to releases.
- **Manual testing writes** — off by default; a Jira site administrator can turn it on to record manual test cycle results and add notes to cycle items.

## 2. Copy the Server URL

Open **Connect an AI client** and select **Show setup details**. In step 1, copy the server URL.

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

![Expanded Connect an AI client card showing the server URL step and client snippet tabs](/img/product/testream-mcp-connect-expanded.png)

## 4. Complete OAuth Consent

If your client asks for OAuth consent, finish the Atlassian sign-in flow. Consent scopes cover the Testream app's scopes, not every exposed tool. Jira permissions and the readiness switches still apply to each call.

## 5. Expose Tools in Admin Hub

A Jira site administrator must expose the app's tools:

1. Open [Atlassian Admin](https://admin.atlassian.com/).
2. Go to **Apps → Sites → site → Connected apps → Testream → Tools**.
3. Select **Expose tools to MCP-compatible apps**.

Testream cannot read that Admin Hub setting itself. If tools stay hidden there, clients see no tools even when readiness in Settings is On.

## 6. Verify the Connection

Ask your client to run `list-runs` for a Jira project. Production exposes 24 tools with unsuffixed names; use the tool names your client shows if they differ. Confirm that a known Testream run appears in the result.

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| HTTP 405 | The MCP URL was opened in a browser or called as SSE. Use a remote HTTP (streamable) client, not a browser or SSE-only client. |
| HTTP 401 | OAuth consent was not completed or the client is not authorized. Reconnect the client and finish Atlassian OAuth. |
| No server or no tools | Check Admin Hub: **Apps → Sites → site → Connected apps → Testream → Tools → Expose tools to MCP-compatible apps**, then reconnect the client. |
| `disabled` | The Testream MCP server is switched off for this deployment. |
| `capability_off` | A Jira admin switched off that tool group in Settings. Turn the group on to use those tools. |
| `not_configured` | No Testream project is connected to that Jira project. Connect one in Testream first. |

## What This Setup Does Not Do

- It does not bypass Jira site administrator tool-group switches or Admin Hub exposure.
- It does not bypass Jira permissions; the connected user still sees only what they can access in Jira.
- It does not store API keys in the client snippets.
- It does not approve or reject coverage assessments; people review those in Jira.
- It reads a Jira issue's summary and description through `get-jira-issue` only as the connected user; it does not edit existing Jira issues or read custom fields. **Run writes** can create a new Jira issue from a failed test when enabled.
- **Manual testing writes** can record results and add notes on existing cycle items; no MCP tool uploads manual evidence, edits or deletes notes or cycles, returns result history, or changes completed or archived cycles.
- It does not work from a browser or SSE-only client without a bridge to the remote HTTP endpoint.

## Next Steps

- [Testream MCP Overview](./overview) — understand what AI clients can do with Testream.
- [Connect an AI Client](./connect-ai-client) — set up a remote HTTP client and expose tools.
- [Tools and Capability Groups](./tools) — see what each tool group enables and what people still review.
- [Use Cases](./use-cases) — find workflows for your team role.
- [Workflows and Prompts](./workflows) — try copy-ready prompts with real Testream runs.
- [Test Run Details](../features/test-run-details) — inspect the run evidence your AI client can read.
