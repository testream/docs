---
sidebar_position: 3
title: Tools and Capability Groups
description: Understand Testream MCP tool groups with 15 read tools, 4 issue-write tools, 3 run-write tools, 2 manual-write tools, and how Jira permissions limit clients.
keywords:
  - testream mcp tools
  - jira mcp tool groups
  - mcp read tools
  - mcp issue writes
  - mcp run writes
  - mcp manual writes
---

# Tools and Capability Groups

Testream MCP exposes a focused set of tools for reading test evidence and, when enabled, working with BDD specs, creating Jira issues from failures, linking test results or runs to Jira, and recording manual test cycle results and notes. Access is limited by two layers: the connected Jira user's permissions and the tool groups a Jira site administrator enables for the site.

Everyone in the project can connect an AI client. Only a Jira site administrator can change tool groups or expose the app's tools in Atlassian Admin Hub.

## Capability Groups

Testream groups its tools into four capability groups. Read tools are on by default; every write group is off by default.

| Capability group | Default | What it allows |
| --- | --- | --- |
| **Read tools** | On | Read test runs, results, quality trends, behaviors, test cycles, issue quality, Jira issue context, and release readiness. The connected user sees only what they can already see in Jira. |
| **Issue writes** | Off | Save and update draft BDD specs and start or submit coverage assessments on Jira issues. A Jira site administrator enables this group, and a person still reviews every assessment in Jira. |
| **Run writes** | Off | Create Jira issues from failed tests, link test results to issues, and link test runs to Jira releases. A Jira site administrator enables this group. |
| **Manual testing writes** | Off | Record manual test cycle results and add notes to cycle items. A Jira site administrator enables this group. |

![Testream Settings showing AI agent access tool groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

## Read Tools

Read tools answer questions about the test evidence already connected to your Jira project.

| Tool | What it answers |
| --- | --- |
| `list-jira-projects` | Find Jira projects the connected user can browse and see which have a Testream project connected. |
| `get-jira-issue` | Read a Jira issue's summary and description as readable text. Acceptance criteria are returned only when they are written in the summary or description; otherwise provide them separately. |
| `list-testream-projects` | List the Testream projects connected to a Jira project. |
| `list-releases` | List a Jira project's releases. |
| `get-setup-guide` | Get reporter, install, CI, and checklist guidance for a test framework. |
| `verify-setup` | Check whether a run has arrived for a Testream project. |
| `list-runs` | List recent Testream runs for a project, newest first. |
| `get-run` | Get one run's counts, failed-test preview, comparison summary counts, and Jira link. |
| `list-test-results` | List test results in a run, defaulting to failed results. |
| `get-quality-trends` | Read pass-rate trends, suite size, and the flakiest tests for a date range. |
| `list-behaviors` | Search a Jira project's BDD behavior library. |
| `list-test-cycles` | List a Jira project's manual test cycles. |
| `get-test-cycle` | Get one cycle's progress and behaviors, the latest result and its provenance, `cycleItemId` and `resultId` for writes, and the newest note. |
| `get-issue-quality` | Review an issue's specs, coverage verdicts, freshness, evidence counts, and linked runs. |
| `get-release-readiness` | Read a release's backend verdict, reason codes, evidence coverage, issue gaps, and linked cycles. |

## Issue Write Tools

Issue write tools reuse the same backend behavior as the Rovo BDD actions. They are available only when a Jira site administrator turns on **Issue writes**.

| Tool | What it does |
| --- | --- |
| `save-issue-spec` | Save a draft Gherkin spec on a Jira issue. |
| `update-issue-spec` | Update a saved spec, or fork a shared spec for one issue. Saved as a draft. |
| `start-coverage-assessment` | Start a coverage assessment from the saved Gherkin and frozen evidence candidates. |
| `submit-coverage-assessment` | Submit structured clause analysis; stored as not reviewed. |

- Specs written through MCP are always saved as `draft`. A person still marks a spec ready.
- Approving or rejecting an assessment is never a tool. People review assessments in Jira.
- Evidence linking is not a tool.
- **Issue writes** is off by default and must be enabled by a Jira site administrator. Saving specs and starting or submitting assessments also require **Edit issues** or **Administer projects** permission in the Jira project.
- `get-jira-issue` reads a Jira issue's summary and description as the connected user. It does not read custom fields; if acceptance criteria live in a custom field, provide them separately.

## Run Write Tools

Run write tools act as the connected user and are available only when a Jira site administrator turns on **Run writes**. They require **Edit issues** or **Administer projects** permission in the Jira project. `create-bug-from-failure` also requires Jira's separate **Create issues** permission, because it creates a new issue as the connected user; a user with **Edit issues** but not **Create issues** can use the link tools but gets `access_denied` when creating an issue.

| Tool | What it does |
| --- | --- |
| `create-bug-from-failure` | Create one Jira issue from a failed test result and link the result to it. Defaults to the `Bug` issue type and accepts a non-subtask `issueType`, custom `summary`, and custom `description`. |
| `link-test-result-to-issue` | Link a test result to an existing Jira issue in the same project. |
| `link-run-to-release` | Link a Testream run to a Jira release (fix version) in the same project. |

- Retrying `create-bug-from-failure` for the same result returns the existing linked issue instead of creating a duplicate.
- `link-test-result-to-issue` and `link-run-to-release` do not overwrite a different existing link unless you pass `replace: true`; otherwise they return a conflict naming the current link.
- Jira issues created from failures include failure details, a link to the run, and a `Created by <client> via Testream MCP` line. Run-write actions record a client label such as `Claude Code via Testream MCP`.
- Run write tools can create a new Jira issue from a failure, but no MCP tool edits or transitions existing Jira issues, and no tool deletes links.

## Manual Testing Writes

Manual testing write tools act as the connected user and are available only when a Jira site administrator turns on **Manual testing writes**. They require **Edit issues** or **Administer projects** permission in the Jira project.

| Tool | What it does |
| --- | --- |
| `record-test-cycle-result` | Record a manual result (`passed`, `failed`, `blocked`, or `skipped`) for a cycle item. Pass the item's current `resultId` as `expectedResultId`, or `null` when it has no result yet. Each recorded result is appended as a new attempt; the latest result drives cycle progress and release readiness. |
| `add-test-cycle-note` | Add a plain-text note to a cycle item's latest result. The item must have a recorded result, and `requestId` must be a new UUID for each note. |

- Read `get-test-cycle` before writing. It returns each item's `cycleItemId`, current `resultId`, latest result, and result provenance (`resultSource` and `resultClientLabel`).
- `expectedResultId` protects against stale writes: if a person or another agent records a result after your read, the call returns `result_conflict` with the current result summary instead of overwriting it. Re-read with `get-test-cycle` and retry with the new `resultId`.
- Retrying the same unchanged result returns `alreadyRecorded: true` without appending a duplicate. Omitting `expectedResultId` or passing `null` means the item has no current result; if it already has one, the call never overwrites it and returns `alreadyRecorded: true` for an unchanged replay or `result_conflict` otherwise.
- Notes attach to the item's latest result and require one (`result_required` otherwise). Reusing the same `requestId` with the same item and body returns the existing note with `alreadyRecorded: true`; using it for a different note returns `request_conflict`.
- Completed and archived cycles cannot be changed (`cycle_closed`). Recording a new result does not overwrite earlier results, and earlier notes and evidence stay visible on the cycle item.
- MCP writes record the connected user and a client label such as `Claude Code via Testream MCP`. The note body is not echoed back in the tool response.
- No MCP tool uploads or deletes manual evidence, edits or deletes notes or cycles, or returns result history; `get-test-cycle` returns the latest result per item.

## Admin Controls and Human Review

- Tool-group switches are site-wide and shown in **AI agent access (MCP)** in **Apps → Testream → Settings**.
- The card also shows **Readiness**, including whether the MCP server is on and which capability groups are enabled.
- MCP writes record a client label such as `Claude Code via Testream MCP` for provenance, including specs, assessments, run-write actions, manual results, and notes.
- Jira permissions apply to every call. An AI client cannot use Testream tools to read or change something the connected user could not access in Jira.
- People still make the review decisions: approving or rejecting coverage assessments in Jira and marking specs ready.

## Next Steps

- [Testream MCP Overview](./overview) — understand what AI clients can do with Testream.
- [Connect an AI Client](./connect-ai-client) — set up a remote HTTP client and expose tools.
- [Use Cases](./use-cases) — find workflows for your team role.
- [Workflows and Prompts](./workflows) — try copy-ready prompts using real Testream runs.
- [Test Run Details](../features/test-run-details) — inspect the run evidence an AI client can read.
- [Release Visibility](../features/release-visibility) — review the release board behind `get-release-readiness`.
- [BDD Specs](../features/bdd-gherkin-specs) — review the issue panel where MCP-written specs and assessments appear.
