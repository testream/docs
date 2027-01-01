---
sidebar_position: 4
title: Tools and Capability Groups
description: Understand Testream MCP with 26 read tools, 7 issue-write tools, 4 run-write tools, 9 manual-write tools, and 4 library-write tools, plus review boundaries.
keywords:
  - testream mcp tools
  - jira mcp tool groups
  - mcp read tools
  - mcp issue writes
  - mcp run writes
  - mcp manual writes
  - mcp library writes
---

# Tools and Capability Groups

Testream MCP exposes **50 tools** for reading test evidence and, when enabled, working with BDD specs, creating Jira issues from failures, linking test results or runs to Jira, managing manual Test Cycles, and authoring BDD Library content. Access is limited by two layers: the connected Jira user's permissions and the tool groups a Jira site administrator enables for the site.

Everyone in the project can connect an AI client. Only a Jira site administrator can change tool groups or expose the app's tools in Atlassian Admin Hub.

## Capability Groups

Testream groups its tools into **five capability groups**. Read tools are on by default; every write group is off by default.

| Capability group | Tools | Default | What it allows |
| --- | --- | --- | --- |
| **Read tools** | 26 | On | Read test runs, filters, test results, diagnostics, test history, quality trends, run and manual evidence report status, behaviors, attachable behaviors, Gherkin validation and step suggestions, test cycles, cycle notes and results, issue specs, Jira issue context, release readiness, and the manual execution guide. The connected user sees only what they can already see in Jira. |
| **Issue writes** | 7 | Off | Save, update, and delete unedited MCP draft issue specs; start or submit coverage assessments; attach existing behaviors to issues; link runs to specs as evidence. Attaches and links are flagged unreviewed; a person still reviews and approves coverage in Jira. |
| **Run writes** | 4 | Off | Create Jira issues from failed tests, link test results to issues, link runs to releases, and request PDF run reports. |
| **Manual testing writes** | 9 | Off | Record manual results, add or delete MCP notes, request evidence uploads, create or update manual cycles, add or remove cycle items, and request or retry manual evidence reports. |
| **Library writes** | 4 | Off | Create, rename, and delete BDD Library folders, and create, update, or delete reusable behaviors. Does not approve linked coverage. |

![Testream Settings showing the five AI agent access groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

*Example shown with all MCP write groups enabled; write groups are off by default unless a Jira site administrator turns them on.*

## Read Tools (26)

Read tools answer questions about the test evidence already connected to your Jira project.

| Tool | What it answers |
| --- | --- |
| `list-jira-projects` | Find Jira projects the connected user can browse and see which have a Testream project connected. |
| `get-jira-issue` | Read a Jira issue's summary and description as readable text, plus type, status, priority, labels, links, attachments, and latest comments. Acceptance criteria are read only when written there; custom fields are not read. |
| `list-testream-projects` | List the Testream projects connected to a Jira project. |
| `list-releases` | List a Jira project's releases. |
| `get-setup-guide` | Get reporter, install, CI workflow, checklist, API key creation steps, and docs guidance for a test framework. Needs no Jira project and never returns an API key. |
| `get-manual-execution-guide` | Get the manual execution playbook, browser tool recipes, and guided tester fallback. |
| `verify-setup` | Check whether a run has arrived for a Testream project (`ready` or `waiting_for_first_run`, with `latestRunAt`). |
| `list-runs` | List recent Testream runs for a project, newest first, with branch, status, test type, search, and release filters. |
| `get-run-filters` | List branch and test type values available for run filters. |
| `get-run` | Get one run's counts, failed-test preview, comparison summary counts and baseline changes (added/removed test previews and status-change counts/previews), and Jira link. |
| `get-run-report` | Read the PDF report status for a run. Returns status, timestamps, and run/report metadata (including the Jira run link), never a report URL. |
| `get-evidence-report` | Read the manual evidence report status for a Test Cycle or one cycle result. Returns status, timestamps, and scope/report metadata, never a report URL. |
| `list-test-results` | List test results in a run, defaulting to failed results, with status and search filters. |
| `get-test-history` | Read one test's history and flakiness summary by `testResultId` or by `name` (with optional suite and file path). |
| `get-test-result` | Read one test result's bounded diagnostics: message, stack trace, steps, stdout/stderr summary, snippet, tags, artifacts, and run details. |
| `get-quality-trends` | Read pass-rate trends, duration trends, suite size history, and the flakiest tests for a date range. |
| `list-behaviors` | Search a Jira project's BDD behavior library, including folders and behavior metadata. |
| `list-attachable-behaviors` | List library behaviors that are not yet linked to one issue. |
| `validate-gherkin` | Validate Gherkin and get ranked step suggestions from the library. |
| `list-test-cycles` | List a Jira project's manual test cycles, with state, release, and paging filters. |
| `get-test-cycle` | Get one cycle's progress and behaviors, latest results and provenance, `cycleItemId` and `resultId` for writes, latest note, evidence metadata, and full Gherkin. |
| `list-test-cycle-notes` | List all notes for one cycle item, newest first, with author display name and client label. |
| `list-test-cycle-results` | List all result attempts for one cycle item, including superseded results, with attribution and review status. |
| `get-issue-quality` | Review an issue's specs, coverage verdicts, freshness, evidence counts, and linked runs. |
| `get-issue-spec` | Read one saved spec with its full Gherkin (up to 30,000 characters) and provenance. |
| `get-release-readiness` | Read a release's backend verdict, reason codes, evidence coverage, issue gaps, cycles, linked runs, and unreviewed agent evidence. |

## Issue Write Tools (7)

Issue write tools reuse the same backend behavior as the Rovo BDD actions. They are available only when a Jira site administrator turns on **Issue writes**.

| Tool | What it does |
| --- | --- |
| `save-issue-spec` | Save a draft Gherkin spec on a Jira issue. Always stored as `draft`. |
| `update-issue-spec` | Update a saved spec, or fork a shared spec for one issue (`mode: fork_for_issue` default, or `update_shared`). Saved as a draft; `update_shared` updates the shared spec on all linked issues and resets it to draft. |
| `delete-issue-spec` | Delete an unedited MCP draft spec that this caller created and last edited. |
| `start-coverage-assessment` | Start a coverage assessment from the stored Gherkin and frozen evidence candidates. |
| `submit-coverage-assessment` | Submit structured clause analysis; stored as `not_reviewed`. Requires `assessmentToken`, `coverageStatus` (`confirmed`, `likely`, `not_covered`, `insufficient_evidence`, or `conflicting_evidence`), `confidence` 0–100, `explanation`/`limitations` (up to 2,000 characters each), and `clauseAssessmentsJson`. |
| `attach-behaviors-to-issue` | Attach 1–50 existing library behaviors to an issue (`behaviorIds` as a JSON array string or comma list of unique UUIDs). Attached behaviors count in coverage and release readiness immediately, are flagged unreviewed, and are stamped with the client label. |
| `link-run-evidence-to-spec` | Link a run to a saved spec as evidence. New links are idempotent on replay and stored unreviewed; an existing link keeps its original provenance and review status. |

- Specs written through MCP are always saved as `draft`. A person still marks a spec ready.
- Approving or rejecting an assessment is never a tool. People review assessments in Jira.
- Duplicate behavior attaches return a conflict; unknown behavior IDs return `invalid_input`.
- `get-jira-issue` reads a Jira issue's summary and description as the connected user. It does not read custom fields; if acceptance criteria live in a custom field, pass them separately.

## Run Write Tools (4)

Run write tools act as the connected user and are available only when a Jira site administrator turns on **Run writes**. They require **Edit issues** or **Administer projects** permission in the Jira project. `create-bug-from-failure` also requires Jira's separate **Create issues** permission.

| Tool | What it does |
| --- | --- |
| `create-bug-from-failure` | Create one Jira issue from a failed test result and link the result to it. Defaults to the `Bug` issue type and accepts a non-subtask `issueType`, custom `summary`, and custom `description`. |
| `link-test-result-to-issue` | Link a test result to an existing Jira issue in the same project. Pass `replace: true` to replace a different existing link. |
| `link-run-to-release` | Link a Testream run to a Jira release (fix version) in the same project. Pass `replace: true` to replace a different existing link. |
| `request-run-report` | Request (or retry) the PDF run report for a run. Returns report status and the Jira run link, never a report URL. |

- Retrying `create-bug-from-failure` for the same result returns the existing linked issue instead of creating a duplicate.
- `create-bug-from-failure` starts an attempt lease. If Jira creates the issue but linking fails, it returns `link_pending` or `issue_link_conflict` with the created issue key.
- `link-test-result-to-issue` and `link-run-to-release` do not overwrite a different existing link unless you pass `replace: true`; otherwise they return `issue_link_conflict` or `release_link_conflict` naming the current link.
- `link-run-to-release` links the run for run listing/filtering and the release's `linkedRuns`; behavior-level release readiness (`automatedForRelease`) still uses linked spec/behavior evidence.
- Jira issues created from failures include failure details, a link to the run, and a `Created by <client> via Testream MCP` line.
- Run write tools can create a new Jira issue from a failure, but no MCP tool edits or transitions existing Jira issues, and no tool deletes links.

## Manual Testing Writes (9)

Manual testing write tools act as the connected user and are available only when a Jira site administrator turns on **Manual testing writes**. They require **Edit issues** or **Administer projects** permission in the Jira project. All of these tools require `jiraProjectKey` (the Jira project key from `list-jira-projects`) plus the IDs or values named below.

| Tool | What it does |
| --- | --- |
| `record-test-cycle-result` | Record a manual result (`passed`, `failed`, `blocked`, or `skipped`) for a cycle item. Pass the item's current `resultId` as `expectedResultId`, or `null` when it has no result yet. |
| `add-test-cycle-note` | Add a plain-text note to a cycle item's latest result. Needs a fresh UUID `requestId` per note. |
| `delete-test-cycle-note` | Delete a note added through MCP by the connected user (`not_agent_note` otherwise). |
| `request-evidence-upload` | Reserve one evidence upload for a cycle item's latest result and return an upload URL and short-lived token. |
| `create-test-cycle` | Create a draft Test Cycle, optionally with 0–50 behaviors. |
| `update-test-cycle` | Update a cycle's name, description, environment, release, or state (`draft`, `active`, `completed`, or `archived`). Restoring an archived cycle means updating only `state` to `active`. |
| `add-test-cycle-items` | Add 1–50 behaviors to a cycle. |
| `delete-test-cycle-item` | Remove a behavior from a cycle (the library behavior itself stays). Completed cycles still allow removal; archived cycles reject it. |
| `request-evidence-report` | Request or retry a PDF evidence report for a cycle or one result. Returns status, timestamps, and scope metadata, never a URL. |

Key behavior:

- Read `get-test-cycle` before writing. It returns each item's `cycleItemId`, current `resultId`, latest result, and provenance (`resultSource` and `resultClientLabel`).
- `expectedResultId` protects against stale writes: if a person or another agent records a result after your read, the call returns `result_conflict` with the current result summary instead of overwriting it. Re-read with `get-test-cycle` and retry with the new `resultId`.
- Retrying the same unchanged result returns `alreadyRecorded: true` without appending a duplicate. Omitting `expectedResultId` or passing `null` means the item has no current result; if it already has one, the call never overwrites it and returns `alreadyRecorded: true` for an unchanged replay or `result_conflict` otherwise.
- Notes attach to the item's latest result and require one (`result_required` otherwise). Reusing the same `requestId` with the same item and body returns the existing note with `alreadyRecorded: true`; using it for a different note returns `request_conflict`.
- Completed cycles reject new results, notes, evidence uploads, and adding behaviors (`cycle_closed`), but `update-test-cycle` metadata/state updates and `delete-test-cycle-item` still work on completed cycles. Archived cycles reject all changes except restoring only `state` to `active`. Recording a new result does not overwrite earlier results, and earlier notes and evidence stay visible on the cycle item.
- Evidence upload uses the exact flow below.

### Evidence upload flow

1. Call `request-evidence-upload` with `cycleId`, `cycleItemId`, `resultId` (latest result), `fileName`, `contentType`, `sizeBytes`, and optional `kind` (`screenshot`, `video`, `network`, `console`, `report`, `other`). It returns `uploadUrl`, `uploadToken`, `formField: "file"`, `requiredHeader: "X-Upload-Token"`, `expiresInSeconds`, and a message.
2. Upload the exact file bytes with one multipart POST:

```bash
curl -sS -X POST "<uploadUrl>" \
  -H "X-Upload-Token: <uploadToken>" \
  -F "file=@<path>;type=<contentType>"
```

3. If the upload is rejected or the token expires, call `request-evidence-upload` again with corrected metadata.

Allowed content types include PNG, JPEG, WebP, GIF, MP4, WebM, ZIP, GZ, HAR/JSON, LOG/TXT, and XML. Per-file and per-result limits depend on the Testream plan; `evidence_too_large` returns `maxSizeBytes` when available, and `evidence_limit` means the result has reached the plan's maximum evidence file count.

### Manual evidence reports

- `request-evidence-report` accepts `cycleId` for a cycle report, or `cycleId` + `cycleItemId` + `resultId` for one result report. Pass `retry: true` to retry a failed report; retrying a report that is not `failed` returns `report_not_failed`.
- `get-evidence-report` returns status: `not_requested`, `queued`, `processing`, `completed`, `stale`, `failed`, or `retry_scheduled`.
- Reports are generated as PDF and opened or downloaded in Jira. MCP returns status, timestamps, and scope/report metadata, never a report URL.
- Reports are not a confirmation of results. A person still reviews and confirms evidence in the Jira cycle workspace.

## Library Writes (4)

Library write tools act as the connected user and are available only when a Jira site administrator turns on **Library writes**. Creating, updating, or deleting library content does not approve coverage for any linked issue.

| Tool | What it does |
| --- | --- |
| `save-behavior-folder` | Create a library folder, or rename an existing folder (rename keeps its parent and sort order). |
| `delete-behavior-folder` | Delete an empty folder only (`conflict` when it still contains items). |
| `save-behavior` | Create a behavior (omit `behaviorId`) or replace one (pass `behaviorId`). One Scenario or Scenario Outline with Given/When/Then; `status` is `draft` (default) or `ready`. |
| `delete-behavior` | Delete an unreferenced behavior. Linked behaviors return `referenced`; there is no archive state. |

## Attribution and Review

MCP writes record the connected Jira user (from the Forge context) and a self-reported client label such as `Claude Code via Testream MCP` or `OpenCode via Testream MCP`. The client label is composed as `<client name> via Testream MCP`, with `AI agent via Testream MCP` as the fallback. Write tools that accept the optional `clientName` input (up to 200 characters, sanitized and capped at 100 characters in the composed label) let the client supply its name; `delete-test-cycle-note` accepts and ignores it. In the Testream UI, cycle approval strips show `Executed by <client label as Jira display name>` and **Awaiting approval** until confirmed (for example `Claude Code via Testream MCP as Jane Doe`). BDD Specs provenance shows `Jane Doe · Claude Code via Testream MCP`, and assessments show `Assessed by Claude Code via Testream MCP`.

Attribution fields returned by MCP reads:

| Tool | Fields |
| --- | --- |
| `get-test-cycle` | Item `resultSource`, `resultClientLabel`, `executedBy`, `reviewStatus`, `confirmedAt`, `confirmedByDisplayName`, `reviewRevision`; evidence `kind`, `source`, `clientLabel`, `uploadedBy`, `uploadedAt`, `resultId` |
| `list-test-cycle-results` | `resultSource`, `clientLabel`, `executedBy`, `reviewStatus`, `confirmedAt`, `confirmedBy`, `evidenceCount`, `noteCount` |
| `list-test-cycle-notes` | `authorDisplayName`, `source`, `clientLabel`, `createdAt` |
| `get-release-readiness` | `issueDetails[].behaviors[]`: `latestManualReviewStatus`, `latestManualClientLabel`, `latestManualExecutedByJiraDisplayName`, `issueLinkSource`, `issueLinkClientLabel`, `issueLinkReviewStatus`, `automation.latestAutomatedRun.linkSource`, `automation.latestAutomatedRun.reviewStatus`; `unreviewedAgentResults.items[]`: `issueKey`, `behaviorTitle`, `manualStatus`, `clientLabel`, `executedBy`, `cycleName`, optional `issueLinkSource`, `issueLinkClientLabel`, `issueLinkReviewStatus` |
| `get-issue-spec` | `provenance`: `createdVia`, `createdByClientLabel`, `createdBy`, `updatedVia`, `updatedByClientLabel`, `updatedBy` |
| `get-issue-quality` | Per `specs[]`: `issueLinkClientLabel`, `issueLinkSource`, `issueLinkReviewStatus`, `coverage.assessedBy` |

MCP writes timestamp and attribute specs, assessments, attaches, links, manual results, notes, evidence, run report requests, and library behaviors. Cycle authoring and folder writes record neither an MCP client label nor an acting-user attribution.

## Limits and Truncation

| Area | Limit |
| --- | --- |
| Response envelope | Every response includes `correlationId` and `outcome` (`ok` or an outcome such as `invalid_input`, `not_found`, `access_denied`, `capability_off`, `plan_limit`) |
| `list-runs` | 1–20, default 10; may return `planLimit.runHistoryCappedAt` |
| `list-test-results` | 1–50, default 20 |
| `get-test-history` | 1–100, default 25; `days` 1–365, default 14 |
| `get-quality-trends` | `days` 1–365, default 14; series capped at 365 newest points; flakiest tests 10 |
| `list-behaviors`, `list-attachable-behaviors`, `get-issue-quality` | 1–50, default 25 |
| `get-issue-quality` | Cursor offset up to 100,000; `linkedRuns` max 20 |
| `list-test-cycles`, `get-test-cycle` | 1–50, default 25 (out-of-range is `invalid_input`) |
| `list-test-cycle-notes`, `list-test-cycle-results` | 1–100, default 25 |
| `list-jira-projects`, `list-testream-projects`, `list-releases` | 1–50, default 50 |
| `get-test-cycle` | Full Gherkin up to 30,000 chars per item; page Gherkin budget 300,000; serialized response capped at 900,000 bytes with staged trimming; evidence up to 10 per item; latest note body 500 chars |
| `get-test-result` | Message 1,000; stack trace 4,000; steps 50; artifacts 20; snippet 1,000; tags 50 |
| `list-behaviors` / `list-attachable-behaviors` / `get-issue-quality` | Gherkin preview 1,500 chars; `get-issue-spec` returns the full Gherkin (up to 30,000) |
| `get-jira-issue` | Summary 500; description 10,000; labels 50; links 50; attachments 20; comments last 20; comment bodies 4,000 |
| `get-release-readiness` | Release up to 500 Jira issues (else `release_too_large`); `issueDetails` max 50 issues, 20 behaviors per issue, 100 behaviors total; cycles 10; linked runs 10; unreviewed agent results 20 |
| Write text | Gherkin 30,000; title/cycle name 200; cycle description 2,000; environment 120; release 255; folder name 120; note 10,000; task summary 255; task description 4,000; behavior IDs 0–50 for `create-test-cycle` and 1–50 for attach/add calls |

Truncated fields set a matching `*Truncated` flag or a `total`/`truncated` pair. A truncation flag means the model should not treat the returned values as complete.

## Admin Controls and Human Review

- Tool-group switches are site-wide and shown in **AI agent access (MCP)** in the Testream project page **Settings → AI agents (MCP)**.
- The **Connect an AI client** card shows **Readiness**, including whether the MCP server is on and which capability groups are enabled, and the **Setup guide** with setup steps, browser-tool guidance, and the portable skill.
- Jira permissions apply to every call. An AI client cannot use Testream tools to read or change something the connected user could not access in Jira.
- Write tools require **Edit issues** or **Administer projects** permission; `create-bug-from-failure` also requires **Create issues**.
- People still make the review decisions: approving or rejecting coverage assessments in Jira, marking specs ready, and confirming agent-executed manual results in the Jira cycle workspace.
- There is no MCP tool to confirm results, approve coverage, mark specs ready, download evidence, delete a whole cycle, or return signed URLs or API keys.

## Next Steps

- [Connect an AI Client](./connect-ai-client) — set up a remote HTTP client and expose tools.
- [Browser Tool Setup](./browser-tool-setup) — set up a browser tool for agent-executed manual Test Cycle items.
- [Use Cases](./use-cases) — find workflows for your team role.
- [Workflows and Prompts](./workflows) — try copy-ready prompts using real Testream runs.
- [Testream MCP Overview](./overview) — understand what AI clients can do with Testream.
- [Test Run Details](../features/test-run-details) — inspect the run evidence an AI client can read.
- [Release Visibility](../features/release-visibility) — review the release board behind `get-release-readiness`.
- [BDD Specs](../features/bdd-gherkin-specs) — review the issue panel where MCP-written specs and assessments appear.
