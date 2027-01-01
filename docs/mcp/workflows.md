---
sidebar_position: 6
title: Workflows and Prompts
description: Copy-ready Testream MCP prompts for setup, run triage, bug creation, manual Test Cycles, evidence reports, release readiness, and BDD drafts for teams.
keywords:
  - testream mcp prompts
  - jira mcp workflow
  - ai test triage prompt
  - testream ai client examples
---

# Workflows and Prompts

These recipes show how to ask an AI client to use Testream MCP for common team tasks. Examples use the real Testream sample projects `FORGE-APP` and `BACKEND-API`. Replace `<PROJECT_KEY>`, `<KEY>`, `<cycle name>`, and `<release name>` with your own values. All MCP write tools also require `jiraProjectKey`; the steps below name the main tool-specific inputs.

AI clients choose which tools to call. Always verify the answer against the linked surface in Jira.

## Set up a reporter with an AI client

**Prompt**

```text
Use `get-setup-guide` for Playwright with GitHub Actions. Show me the install command, the CI secret name, the workflow example, the checklist, and the API key creation steps. I will run the tests after that, then you can call `verify-setup` for project `<PROJECT_KEY>` and the `FORGE-APP` Testream project.
```

**What the client does**

1. Calls `get-setup-guide` with `framework` and optional `ciProvider`. This needs no Jira project and never returns an API key.
2. Shows the reporter package, install command, `apiKeySecretName`, CI guidance, GitHub Actions example, checklist, API key creation steps, configuration options, and docs links.
3. After you run tests, calls `verify-setup` for the Jira project and Testream project. It returns `status: "ready"` with `latestRunAt` when a run arrived, or `status: "waiting_for_first_run"`.

**Verify in Jira:** [Installation](../getting-started/installation) and [Quick Start](../getting-started/quick-start).

## Triage a failed run

Use this when a CI run is red and you want a quick summary of what failed.

**Prompt**

```text
Find the latest failed BACKEND-API run in project `<PROJECT_KEY>` and summarize the run totals, the failed tests shown, and the comparison summary (tests added and removed versus baseline). Then inspect the first failed test result with full diagnostics.
```

**What the client does**

1. Resolves the Jira project and its connected Testream project.
2. Calls `list-runs` with `status: failed` to find the latest failed `BACKEND-API` run.
3. Calls `get-run` for run counts, the failed-test preview, and the comparison summary.
4. Calls `list-test-results` for more failing test details and `get-test-result` for diagnostics (message, stack trace, steps, artifacts metadata).
5. Optionally calls `get-test-history` for the selected result to check earlier runs and flakiness.

`get-run` returns counts, a failed-test preview, and comparison summary counts with baseline metadata, up to 10 added/removed test previews with truncation flags, and status-change counts/previews. The full changed-test lists are in [Test Suite Changes](../features/test-suite-changes).

**Verify in Jira:** [Test Run Details](../features/test-run-details), [Failure Inspection](../features/failure-inspection), and [Test Suite Changes](../features/test-suite-changes).

![Run detail for the failed PYTEST-LOCAL example run showing results, failed tests, and suite changes](/img/product/testream-run-details-overview.png)

## Create a bug, link the run to a release, and request a report

Use this to turn a failed test into a Jira issue and tie the run to the release under review.

:::warning Run writes must be enabled
A Jira site administrator must turn on **Run writes** in **Settings → AI agents (MCP)**. It is off by default. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project. Creating the issue with `create-bug-from-failure` additionally requires Jira's **Create issues** permission.
:::

**Prompt**

```text
Find the latest failed BACKEND-API run in project `<PROJECT_KEY>`. Create a Jira bug from the first failed test result, link that run to release `<release name>`, and request the PDF report for the run.
```

**What the client does**

1. Calls `list-runs`, then `get-run` or `list-test-results`, to find the failed result and its `testResultId`.
2. Calls `create-bug-from-failure` to create a Jira issue (Bug by default) from the failure and link the result to it.
3. Calls `list-releases` to resolve the release, then `link-run-to-release` to link the run.
4. Calls `request-run-report` and then `get-run-report` to poll report status.

- `create-bug-from-failure` is idempotent per test result: calling it again returns the existing linked issue instead of creating a duplicate.
- `link-test-result-to-issue` links a result to an existing Jira issue instead of creating one.
- `link-test-result-to-issue` and `link-run-to-release` default to `replace: false`; if the result or run is already linked elsewhere, they return a conflict instead of overwriting it unless you pass `replace: true`.
- Created issues include the failure details, a link to the run, and a `Created by <client> via Testream MCP` line.
- `request-run-report` and `get-run-report` return status and timestamps only. The report itself is opened and downloaded in Jira.

**Verify in Jira:** [Failure Inspection](../features/failure-inspection), [Test Run Details](../features/test-run-details), and [Release Management](../features/release-management).

## Record a manual cycle result and add a note

Use this when you executed a manual check in a test cycle and want the outcome and an observation recorded in Jira.

:::warning Manual testing writes must be enabled
A Jira site administrator must turn on **Manual testing writes** in **Settings → AI agents (MCP)**. It is off by default. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project.
:::

**Prompt**

```text
In project `<PROJECT_KEY>`, open cycle `<cycle name>`. Find the item for `<behavior>`, record it as `passed` in `<environment>`, then add a note about what you verified.
```

**What the client does**

1. Calls `list-test-cycles` and `get-test-cycle` to find the cycle item and read its current `resultId`.
2. Calls `record-test-cycle-result` with `cycleId`, `cycleItemId`, `status`, and the `resultId` as `expectedResultId` (or `null` when the item has no result yet).
3. Calls `add-test-cycle-note` with `cycleId`, `cycleItemId`, `body`, and a new `requestId` UUID to add the note to the latest result.
4. Optionally calls `list-test-cycle-results` and `list-test-cycle-notes` to show the history.

- Each result write appends a new attempt; it does not overwrite earlier results. If the item's result changed since `get-test-cycle`, the call returns `result_conflict` with the current result summary. Call `get-test-cycle` again and retry with the new `expectedResultId`.
- Retrying the same unchanged result returns `alreadyRecorded: true` without adding a duplicate. Reusing the same `requestId` with the same item and body returns the existing note with `alreadyRecorded: true`; using it for a different note returns `request_conflict`, so create a new UUID for each new note.
- Notes attach to the latest result and require one (`result_required` otherwise). Earlier notes and evidence stay visible in the cycle item after a new result is recorded. Completed and archived cycles cannot be changed (`cycle_closed`).
- MCP writes record the connected user and a client label such as `Claude Code via Testream MCP`. The note body is not echoed back.

**Verify in Jira:** [Test Cycles](../features/test-cycles) and [Release Visibility](../features/release-visibility).

## Create or update a Test Cycle

Use this to set up a draft cycle and its behaviors from an AI client.

:::warning Manual testing writes must be enabled
A Jira site administrator must turn on **Manual testing writes** in **Settings → AI agents (MCP)**.
:::

**Prompt**

```text
Create a draft Test Cycle named `Checkout regression` linked to release `<release name>`, then add the library behaviors for checkout and payment. Print the cycle ID and every cycleItemId afterwards.
```

**What the client does**

1. Calls `list-behaviors` to find the behavior IDs (use `validate-gherkin` if you need step suggestions).
2. Calls `create-test-cycle` with `name`, optional `description`, `environment`, `release`, and `behaviorIds` (0–50).
3. Calls `add-test-cycle-items` to add more behaviors later (1–50), `update-test-cycle` for metadata or state changes, `delete-test-cycle-item` to remove one item, and `get-test-cycle` to read item IDs.

- There is no MCP tool to delete a whole Test Cycle.
- Completed cycles reject results, notes, evidence uploads, and adding behaviors (`cycle_closed`), but metadata/state updates and item removal still work; archived cycles reject all changes except restoring only `state` to `active`.

## Execute a manual cycle item with an AI agent and proof

Use this to let an AI client verify a behavior in a browser, attach evidence, and hand proof to you for confirmation.

:::warning Manual testing writes must be enabled
A Jira site administrator must turn on **Manual testing writes** in **Settings → AI agents (MCP)**. A browser tool is optional and only needed for this workflow; see [Browser Tool Setup](./browser-tool-setup).
:::

**Prompt**

```text
Use the Testream manual execution guide. In project `<PROJECT_KEY>` and cycle `<cycle name>`, execute the item for `<behavior>` against `<environment>` at `<URL>`. Record the result, attach a screenshot and the console log, add a note with what you verified, and tell me what needs my confirmation in Jira.
```

**What the client does**

1. Calls `get-manual-execution-guide` for the playbook and browser-tool recipes.
2. Calls `get-test-cycle` to read the item's full Gherkin (`gherkinTruncated`), latest `resultId`, review status, evidence metadata, and latest note. Follows `nextCursor` when the item is on another page.
3. Drives the app through the browser tool, captures proof, and records the result with `record-test-cycle-result` (passing the latest `resultId` as `expectedResultId`). The result is stored **unreviewed**.
4. For each proof file, calls `request-evidence-upload` and uploads the file locally:

```bash
curl -sS -X POST "<uploadUrl>" \
  -H "X-Upload-Token: <uploadToken>" \
  -F "file=@<path>;type=<contentType>"
```

5. Calls `add-test-cycle-note` with a fresh `requestId` UUID.
6. Stops and tells the tester that confirmation is needed in the Jira cycle workspace.

**Review in Jira:** open the cycle in Jira, open the **Review** tab, check the proof, and select **Confirm evidence**. In Jira the item shows **Executed by** `<client label as Jira display name>` and **Awaiting approval** until confirmed (for example `Claude Code via Testream MCP as Jane Doe`). Unreviewed agent evidence counts toward readiness and is flagged. If evidence changes later, the result returns to **Unreviewed**.

## Request a manual evidence report

Use this to generate a PDF roll-up of a cycle or one result.

:::warning Manual testing writes must be enabled for the request
A Jira site administrator must turn on **Manual testing writes** in **Settings → AI agents (MCP)**. Reading the report status uses the Read tools group.
:::

**Prompt**

```text
Request the cycle evidence report for cycle `<cycle name>` in project `<PROJECT_KEY>` and poll its status until it is ready. Then tell me where in Jira to open it.
```

**What the client does**

1. Calls `list-test-cycles` and `get-test-cycle` to resolve the cycle ID (and optionally `cycleItemId` + `resultId` for a result report).
2. Calls `request-evidence-report` with `cycleId` (or with `cycleItemId` + `resultId`).
3. Polls `get-evidence-report` until status is `completed`, `stale` or `failed`. If a report failed, it can call `request-evidence-report` with `retry: true`.

- Statuses: `not_requested`, `queued`, `processing`, `completed`, `stale`, `failed`, `retry_scheduled`.
- MCP never returns a report URL. A person opens and downloads the report in Jira.
- Generating a report does not confirm any result.

## Review release readiness

Use this before a release review when you want the current verdict and remaining gaps.

**Prompt**

```text
Check release readiness for release `<release name>` in project `<PROJECT_KEY>`. Summarize the verdict, reason codes, evidence coverage, linked cycles, linked runs, unreviewed agent evidence, and which issues or gaps still need attention.
```

**What the client does**

1. Calls `list-releases` to find the release.
2. Calls `get-release-readiness` for the backend verdict, reason codes, evidence coverage, issue buckets and gaps, active cycle count, linked cycles, linked runs, and unreviewed agent evidence.
3. Calls `list-test-cycles` or `get-test-cycle` when you need more detail about a linked cycle.

**Verify in Jira:** [Release Visibility](../features/release-visibility) and [Test Cycles](../features/test-cycles).

![Release detail board showing the release verdict, linked cycles, and issue coverage buckets](/img/product/testream-release-visibility.png)

## Check issue quality and BDD evidence

Use this to review an issue's saved specs and their latest coverage state.

**Prompt**

```text
Review the Testream quality for issue `<KEY>`: list its specs, each spec's latest coverage verdict, freshness, reviewer decision, assessor label, evidence count, and linked runs. If a spec's Gherkin preview is truncated, read the full spec.
```

**What the client does**

1. Calls `get-issue-quality` for the issue's specs, coverage verdicts, freshness, reviewer decisions, assessor labels, evidence counts, and linked runs.
2. Calls `get-issue-spec` for a specific `specId` when it needs the full Gherkin (up to 30,000 characters) and provenance.
3. Calls `list-behaviors` or `list-attachable-behaviors` when it needs to relate library behaviors.

`get-issue-quality` does not return a detailed evidence or gap list. Open the Jira issue panel and BDD views for detailed evidence inspection.

**Verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

## Draft or update a BDD spec and assess coverage

Use this when an issue needs a Gherkin draft or an existing draft needs an update.

:::warning Issue writes must be enabled
A Jira site administrator must turn on **Issue writes** in **Settings → AI agents (MCP)**. It is off by default. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project. A person still reviews the assessment in Jira.
:::

**Prompt**

```text
Review issue `<KEY>` and write a draft Gherkin spec covering its acceptance criteria. Validate it, save it as a draft, attach any existing library behavior that already covers part of it, and start a coverage assessment if linked evidence exists.
```

**What the client does**

1. Calls `get-jira-issue` to read the issue summary and description, including acceptance criteria when they are written there.
2. Calls `get-issue-quality` to read the issue's existing specs and context.
3. Calls `validate-gherkin` to validate the draft and get ranked step suggestions.
4. Calls `save-issue-spec` for a new draft, or `update-issue-spec` to change an existing spec (default `fork_for_issue`, or `mode: update_shared`, which updates the shared spec on all linked issues and resets it to draft). Specs are always saved as `draft`.
5. Optionally calls `attach-behaviors-to-issue` (1–50 behaviors, flagged unreviewed) and `link-run-evidence-to-spec` (run linked as unreviewed evidence).
6. Calls `start-coverage-assessment` to start an assessment from the saved Gherkin and frozen evidence candidates, then `submit-coverage-assessment` with the structured clause analysis.

- An assessment is stored as `not_reviewed`. Approving or rejecting it is never a tool; a person reviews it in Jira.
- `delete-issue-spec` can delete an unedited MCP draft spec that the same caller created and last edited.
- If `start-coverage-assessment` returns `no_evidence`, the issue has no linked runs to assess yet.
- `get-jira-issue` reads only Jira summary and description as the connected user; it does not read custom fields or edit Jira issues.
- MCP-written specs save provenance such as `Jane Doe · Claude Code via Testream MCP`, and assessments show `Assessed by Claude Code via Testream MCP`.

**Verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

## Manage BDD Library folders and behaviors

Use this to organize reusable behaviors from an AI client.

:::warning Library writes must be enabled
A Jira site administrator must turn on **Library writes** in **Settings → AI agents (MCP)**. It is off by default.
:::

**Prompt**

```text
In project `<PROJECT_KEY>`, create a BDD Library folder named `Checkout` and add a Ready behavior titled `Card payment succeeds` with a Gherkin scenario that has Given, When, and Then steps. Validate the Gherkin first.
```

**What the client does**

1. Calls `validate-gherkin` for the draft.
2. Calls `save-behavior-folder` with `name: "Checkout"`.
3. Calls `save-behavior` with `title`, `gherkin`, `folderId`, and `status: "ready"` (default is `draft`).
4. Optionally calls `list-behaviors` to verify the saved behavior.

- `save-behavior` creates a new behavior when `behaviorId` is omitted and fully replaces one when `behaviorId` is passed. One Scenario or Scenario Outline with Given/When/Then is required; `status` is `draft` (default) or `ready`; `gherkin` is capped at 30,000 characters.
- `delete-behavior-folder` deletes only an empty folder. `delete-behavior` deletes only an unreferenced behavior (`referenced` otherwise). There is no archive state.
- Saving a behavior does not approve coverage for linked issues.

:::warning Before you rely on an answer
AI clients can make mistakes. Verify every summary, verdict, and spec against the linked Jira surface before acting on it. Use the tool-group switches in Settings to limit what an AI client can access.
:::

## Next Steps

- [Testream MCP Overview](./overview) — understand what AI clients can do with Testream.
- [Connect an AI Client](./connect-ai-client) — set up a remote HTTP client and expose tools.
- [Browser Tool Setup](./browser-tool-setup) — set up a browser tool for agent-executed manual cycle items.
- [Tools and Capability Groups](./tools) — review the tools each workflow uses.
- [Use Cases](./use-cases) — find the use case that matches your role.
- [Test Run Details](../features/test-run-details) — inspect run counts, failures, and suite changes.
- [Release Visibility](../features/release-visibility) — review release evidence and coverage gaps.
- [BDD Specs](../features/bdd-gherkin-specs) — review specs and assessment details on a Jira issue.
