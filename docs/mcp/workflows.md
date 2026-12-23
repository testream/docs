---
sidebar_position: 5
title: Workflows and Prompts
description: Copy-ready Testream MCP prompts and tool flows for real FORGE-APP and BACKEND-API runs covering triage, release readiness, issue quality, and BDD spec drafts.
keywords:
  - testream mcp prompts
  - jira mcp workflow
  - ai test triage prompt
  - testream ai client examples
---

# Workflows and Prompts

These recipes show how to ask an AI client to use Testream MCP for common team tasks. Examples use real Testream runs from a sample Jira project: `FORGE-APP` (passed, 835 tests) and `BACKEND-API` (failed run, 1196 tests, 2 failed). Replace `<PROJECT_KEY>`, `<KEY>`, and run names with your own.

AI clients choose which tools to call. Always verify the answer against the linked surface in Jira.

## Triage a failed run

Use this when a CI run is red and you want a quick summary of what failed.

**Prompt**

> Find the latest failed BACKEND-API run in project `<PROJECT_KEY>` and summarize the run totals, the failed tests shown, and the comparison summary (tests added and removed versus baseline). Then list the failing test results if I need more detail.

**What the client does**

1. Resolves the Jira project and its connected Testream project.
2. Calls `list-runs` with `status: failed` to find the latest failed `BACKEND-API` run.
3. Calls `get-run` for run counts, the failed-test preview, and the comparison summary.
4. Calls `list-test-results` if you ask for more failing test details.

`get-run` returns counts, a failed-test preview, and comparison summary counts with baseline metadata. It does not return added/removed test names or a new-failure classification. Open [Test Suite Changes](../features/test-suite-changes) in Jira for individual test names.

**Verify in Jira:** [Test Run Details](../features/test-run-details), [Failure Inspection](../features/failure-inspection), and [Test Suite Changes](../features/test-suite-changes).

![Results Summary and Test Suite Changes for the failed BACKEND-API run, showing 1194 passed, 2 failed, and comparison counts](/img/product/testream-mcp-failed-run.png)

## Review release readiness

Use this before a release review when you want the current verdict and remaining gaps.

**Prompt**

> Check release readiness for release `<release name>` in project `<PROJECT_KEY>`. Summarize the verdict, reason codes, evidence coverage, linked cycles, and which issues or gaps still need attention.

**What the client does**

1. Calls `list-releases` to find the release.
2. Calls `get-release-readiness` for the backend verdict, reason codes, evidence coverage, issue buckets and gaps, active cycle count, and linked cycles.
3. Calls `list-test-cycles` or `get-test-cycle` when you need more detail about a linked cycle.

**Verify in Jira:** [Release Visibility](../features/release-visibility) and [Test Cycles](../features/test-cycles).

![Release Visibility board showing the release verdict, linked cycles, and issue coverage buckets](/img/product/testream-release-visibility.png)

## Check issue quality and BDD evidence

Use this to review an issue's saved specs and their latest coverage state.

**Prompt**

> Review the Testream quality for issue `<KEY>`: list its specs, each spec's latest coverage verdict, freshness, reviewer decision, assessor label, evidence count, and linked runs.

**What the client does**

1. Calls `get-issue-quality` for the issue's specs, coverage verdicts, freshness, reviewer decisions, assessor labels, evidence counts, and linked runs.
2. Calls `list-behaviors` when you need to check related behaviors in the project library.

`get-issue-quality` does not return a detailed evidence or gap list. Open the Jira issue panel and BDD views for detailed evidence inspection.

**Verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

## Draft or update a BDD spec

Use this when an issue needs a Gherkin draft or an existing draft needs an update.

:::warning Issue writes must be enabled
A Jira site administrator must turn on **Issue writes** in **Apps → Testream → Settings → AI agent access (MCP)**. It is off by default. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project. A person still reviews the assessment in Jira.
:::

**Prompt**

> Review issue `<KEY>` and write a draft Gherkin spec covering its acceptance criteria. Save it as a draft, then start a coverage assessment if linked evidence exists.

**What the client does**

1. Calls `get-jira-issue` to read the issue summary and description, including acceptance criteria when they are written there.
2. Calls `get-issue-quality` to read the issue's existing specs and context.
3. Calls `save-issue-spec` for a new draft, or `update-issue-spec` to change an existing spec. Specs are always saved as `draft`.
4. Calls `start-coverage-assessment` to start an assessment from the saved Gherkin and frozen evidence candidates.
5. Calls `submit-coverage-assessment` if the client proceeds with the structured clause analysis.

- An assessment is stored as not reviewed. Approving or rejecting it is never a tool; a person reviews it in Jira.
- There is no evidence-linking tool. If `start-coverage-assessment` returns `no_evidence`, the issue has no linked runs to assess yet.
- `get-jira-issue` reads only Jira summary and description as the connected user; it does not read custom fields or edit Jira issues.
- MCP-written specs and assessments show the client label, such as `Claude Code via Testream MCP`, so reviewers can see how they were created.

**Verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

![Jira BDD Specs panel showing a saved spec and coverage assessment details](/img/product/testream-mcp-issue-write.png)

*Equivalent Jira issue surface. MCP-written content shows the AI client label instead of Rovo.*

:::warning Before you rely on an answer
AI clients can make mistakes. Verify every summary, verdict, and spec against the linked Jira surface before acting on it. Use the tool-group switches in Settings to limit what an AI client can access.
:::

## Next Steps

- [Testream MCP Overview](./overview) — understand what AI clients can do with Testream.
- [Connect an AI Client](./connect-ai-client) — set up a remote HTTP client and expose tools.
- [Tools and Capability Groups](./tools) — review the tools each workflow uses.
- [Use Cases](./use-cases) — find the use case that matches your role.
- [Test Run Details](../features/test-run-details) — inspect run counts, failures, and suite changes.
- [Release Visibility](../features/release-visibility) — review release evidence and coverage gaps.
- [BDD Specs](../features/bdd-gherkin-specs) — review specs and assessment details on a Jira issue.
