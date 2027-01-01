---
sidebar_position: 5
title: Use Cases
description: See how developers, QA leads, reviewers, and product teams use Testream MCP to triage runs, create bugs, manage BDD and test cycles, and review evidence.
keywords:
  - testream mcp use cases
  - ai test triage jira
  - release readiness ai jira
  - qa ai assistant jira
---

# Use Cases

Testream MCP is built for the whole team. Developers, QA and test leads, reviewers, and product people can all ask an AI client about the same Testream evidence, with their existing Jira permissions applied.

Pick the situation closest to your work.

| If you are... | You want to... | Start with |
| --- | --- | --- |
| Developer | Set up a reporter with an AI client | [Set up Testream with an AI client](#set-up-testream-with-an-ai-client) |
| Developer | Triage a failed CI run | [Triage a failed run](#triage-a-failed-run) |
| Developer | Inspect one failed test and its history | [Inspect one test result and its history](#inspect-one-test-result-and-its-history) |
| Developer | Create a bug from a failed test and link run evidence | [Create a bug from a failed test](#create-a-bug-from-a-failed-test) |
| QA or test lead | Record a manual cycle result or add a note | [Record a manual cycle result or add a note](#record-a-manual-cycle-result-or-add-a-note) |
| QA or test lead | Create or update a Test Cycle and its items | [Create or update a Test Cycle](#create-or-update-a-test-cycle) |
| QA or test lead | Execute a manual cycle item with an AI agent and proof | [Execute a manual cycle item with an AI agent](#execute-a-manual-cycle-item-with-an-ai-agent) |
| QA or test lead | Generate and review a manual evidence report | [Request a manual evidence report](#request-a-manual-evidence-report) |
| QA or test lead | Review release readiness | [Review release readiness](#review-release-readiness) |
| Reviewer or product | Check issue quality and BDD evidence | [Check issue quality and BDD evidence](#check-issue-quality-and-bdd-evidence) |
| Team | Monitor quality trends and recent run comparisons | [Monitor quality trends and recent run comparisons](#monitor-quality-trends-and-recent-run-comparisons) |
| Reviewer or product | Draft or update a BDD spec and assess coverage | [Draft or update a BDD spec](#draft-or-update-a-bdd-spec) |
| QA or test lead | Author BDD Library folders and behaviors | [Manage BDD Library content](#manage-bdd-library-content) |

## Set up Testream with an AI client

**For:** Anyone starting a new Testream project.

**Situation:** You have connected an AI client to Testream MCP and want the reporter setup for your framework and CI provider without leaving the chat.

**What to ask:**

```text
Use `get-setup-guide` for Playwright with GitHub Actions, then give me the install command, CI secret name, workflow example, checklist, and API key steps. I will run the tests after that.
```

**Tools used:** `get-setup-guide`, `verify-setup`.

`get-setup-guide` needs no Jira project. It returns the reporter package, install command, CI secret name (`apiKeySecretName`), CI workflow guidance, a GitHub Actions example, a checklist, API key creation steps, configuration options, and docs links. It never returns an API key. After you run the tests, ask the client to call `verify-setup` for your Testream project. It returns `status: "ready"` with `latestRunAt` when a run arrived, or `status: "waiting_for_first_run"` when it has not.

MCP cannot create Jira projects, create or rotate API keys, or change CI secrets. You create the Testream project and API key, then add the key in Jira or your CI secret store.

**Next:** [Installation](../getting-started/installation) and [Quick Start](../getting-started/quick-start).

## Triage a failed run

**For:** Developers investigating a red CI run.

**Situation:** A pipeline failed and you want a quick summary before opening the run in Jira.

**What to ask:**

```text
Find the latest failed `BACKEND-API` run in my project and summarize the failed tests, baseline changes, and suite changes.
```

**Tools used:** `list-runs`, `get-run`, `list-test-results`, `get-test-result`, `get-quality-trends`.

`get-run` returns run counts, a failed-test preview, comparison summary counts and baseline metadata, up to 10 added/removed test previews with truncation flags, and status-change counts/previews. `list-test-results` lists results in the run (defaults to failed). `get-test-result` returns the message, stack trace, steps, artifacts metadata, and run details for one result without returning storage links.

**Where to verify in Jira:** [Test Run Details](../features/test-run-details), [Failure Inspection](../features/failure-inspection), and [Test Suite Changes](../features/test-suite-changes).

See the step-by-step recipe in [Workflows and Prompts](./workflows#triage-a-failed-run).

![Run detail for the failed PYTEST-LOCAL example run showing results, failed tests, and suite changes](/img/product/testream-run-details-overview.png)

## Inspect one test result and its history

**For:** Developers checking whether a failure is new, recurring, or flaky.

**Situation:** You have a `testResultId` from a failed run and want the full diagnostic detail plus its recent history.

**What to ask:**

```text
Read this test result `<testResultId>` in `BACKEND-API` and tell me its error, stack trace, artifacts, and whether it failed in earlier runs.
```

**Tools used:** `get-test-result`, `get-test-history`.

`get-test-result` returns the bounded diagnostic payload. `get-test-history` returns a flaky summary and a paged history for the test, identified by `testResultId` or by `name` (optionally with `suite` and `filePath`); `days` defaults to 14 and maxes at 365 (plan limits can return `plan_limit` with `maxDays`).

## Create a bug from a failed test

**For:** Developers and QA engineers with **Run writes** enabled.

**Situation:** A failed test needs a Jira issue, or you want to link a result to an existing issue and tie the run to the release under review.

**What to ask:**

```text
Find the latest failed `BACKEND-API` run, create a Jira bug from the first failed test result, link the run to release `<release name>`, and request the PDF report.
```

**Tools used:** `list-runs`, `get-run`, `list-test-results`, `create-bug-from-failure`, `link-test-result-to-issue`, `link-run-to-release`, `request-run-report` / `get-run-report`.

`create-bug-from-failure` creates one Jira issue from a failed test result and links the result to it. It defaults to the `Bug` issue type and accepts a non-subtask `issueType`, plus custom `summary` and `description`. Calling it again for the same result returns the existing linked issue instead of creating a duplicate. `link-test-result-to-issue` links a result to an existing Jira issue, and `link-run-to-release` links the run to a Jira release (fix version) for run listing/filtering and the release's linked runs; behavior-level release readiness still uses linked spec/behavior evidence. Link calls report a conflict instead of overwriting a different existing link unless you pass `replace: true`. `request-run-report` queues the PDF report and `get-run-report` returns its status; the report itself is opened and downloaded in Jira.

**Note:** **Run writes** is off by default and must be enabled by a Jira site administrator. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project. Creating the Jira issue with `create-bug-from-failure` additionally requires Jira's **Create issues** permission. Created Jira issues include the failure details, a link to the run, and a `Created by <client> via Testream MCP` line.

**Where to verify in Jira:** [Failure Inspection](../features/failure-inspection), [Test Run Details](../features/test-run-details), and [Release Management](../features/release-management).

See the step-by-step recipe in [Workflows and Prompts](./workflows#create-a-bug-link-the-run-to-a-release-and-request-a-report).

## Record a manual cycle result or add a note

**For:** QA engineers and testers with **Manual testing writes** enabled.

**Situation:** You ran a manual check in a test cycle and want an AI client to record the outcome or add an observation without opening the cycle in Jira.

**What to ask:**

```text
In project `<PROJECT_KEY>`, open cycle `<cycle name>`. Find the item for `<behavior>`, record it as `passed` in `<environment>`, then add a note about what you verified.
```

**Tools used:** `list-test-cycles`, `get-test-cycle`, `record-test-cycle-result`, `add-test-cycle-note`, `list-test-cycle-results`, `list-test-cycle-notes`.

`get-test-cycle` returns each item's `cycleItemId`, current `resultId`, latest result, and result provenance. `record-test-cycle-result` appends a new result (`passed`, `failed`, `blocked`, or `skipped`) and uses `expectedResultId` to avoid overwriting a result recorded since the read. A stale write returns `result_conflict`; re-read with `get-test-cycle` and retry with the new `resultId`. `add-test-cycle-note` adds a plain-text note to the latest result using a `requestId` UUID so retries do not create duplicates. A note requires a recorded result (`result_required`), and completed or archived cycles cannot be changed (`cycle_closed`). Earlier notes and evidence stay visible after a new result is recorded. Use `list-test-cycle-results` and `list-test-cycle-notes` for history.

**Note:** **Manual testing writes** is off by default and must be enabled by a Jira site administrator. The connected user also needs **Edit issues** or **Administer projects** permission. MCP writes record the connected user and a client label such as `Claude Code via Testream MCP`. There is no MCP tool to confirm a result, delete a whole cycle, or download evidence.

**Where to verify in Jira:** [Test Cycles](../features/test-cycles) and [Release Visibility](../features/release-visibility).

See the step-by-step recipe in [Workflows and Prompts](./workflows#record-a-manual-cycle-result-and-add-a-note).

## Create or update a Test Cycle

**For:** QA leads with **Manual testing writes** enabled.

**Situation:** You want a draft cycle for a release and to add the behaviors you plan to verify.

**What to ask:**

```text
Create a draft Test Cycle named `Checkout regression` linked to release `<release>`, then add the behaviors for checkout and payment. Show me the item IDs afterwards.
```

**Tools used:** `list-releases`, `list-behaviors`, `create-test-cycle`, `add-test-cycle-items`, `update-test-cycle`, `delete-test-cycle-item`, `get-test-cycle`.

`create-test-cycle` creates a draft with 0–50 behaviors. `add-test-cycle-items` adds 1–50 behaviors. `update-test-cycle` updates the name, description, environment, release, or state (`draft`, `active`, `completed`, or `archived`); restoring an archived cycle means updating only `state` to `active`. `delete-test-cycle-item` removes one behavior from the cycle without deleting the library behavior; completed cycles still allow removal, while archived cycles reject changes. There is no MCP tool to delete a whole cycle.

## Execute a manual cycle item with an AI agent

**For:** QA teams that want an AI client to run a manual check in a real browser and attach proof.

**Situation:** A cycle item needs a browser check and evidence. You want the agent to execute it, record an unreviewed result, and upload proof for your confirmation.

**What to ask:**

```text
Use the Testream manual execution guide. In cycle `<cycle name>`, execute the item for `<behavior>` against `<environment>` and `<URL>`, attach a screenshot and console log, add a note, and tell me what needs my confirmation.
```

**Tools used:** `get-manual-execution-guide`, `get-test-cycle`, `list-test-cycle-notes`, `record-test-cycle-result`, `request-evidence-upload`, `add-test-cycle-note`.

The agent checks for a browser tool, reads the item and full Gherkin, executes the behavior, records the result (which is stored unreviewed), requests an upload token for each file, uploads it from your machine with `curl`, adds a note, and stops for your review. A browser tool is optional and only needed for this workflow; see [Browser Tool Setup](./browser-tool-setup).

**How review works:** In Jira, the cycle item shows **Executed by** `<client label as Jira display name>` with **Awaiting approval** until confirmed (for example `Claude Code via Testream MCP as Jane Doe`), then shows **Approved by** `<display name>`. You review the proof in the **Review** tab and select **Confirm evidence**. Unreviewed agent evidence still counts toward readiness and is flagged; if evidence changes after confirmation, the result returns to **Unreviewed**.

**Where to verify in Jira:** [Test Cycles](../features/test-cycles).

## Request a manual evidence report

**For:** QA leads and reviewers who need a PDF roll-up of a cycle or one result.

**Situation:** You want a shareable PDF of the cycle's results, notes, evidence, and provenance.

**What to ask:**

```text
Request the cycle evidence report for `<cycle name>` and tell me when it is ready.
```

**Tools used:** `request-evidence-report`, `get-evidence-report`.

The request returns a status (`queued`, `processing`, `completed`, `stale`, `failed`, or `retry_scheduled`); poll `get-evidence-report` until it finishes. The report is opened and downloaded in Jira, not from MCP. Stale reports can be regenerated. If generation is not on your plan, the tool returns `forbidden` with the plan message.

## Review release readiness

**For:** QA leads and release owners preparing a release review.

**Situation:** You want a quick read on whether a release has evidence gaps, failed or blocked work, unreviewed agent evidence, or linked cycles that need attention.

**What to ask:**

```text
Check release readiness for release X and summarize the verdict, reason codes, evidence coverage, linked cycles, unreviewed agent evidence, and the issue gaps that still need attention.
```

**Tools used:** `list-releases`, `get-release-readiness`, `list-test-cycles`, `get-test-cycle`.

`get-release-readiness` returns the backend verdict, reason codes, evidence coverage, issue buckets and gaps, active cycle count, linked cycles, linked runs, and unreviewed agent evidence. The verdict is computed by Testream and passed through unchanged.

**Where to verify in Jira:** [Release Visibility](../features/release-visibility) and [Test Cycles](../features/test-cycles).

See the step-by-step recipe in [Workflows and Prompts](./workflows#review-release-readiness).

![Release detail board showing linked cycles, readiness verdict, evidence coverage, and issue gap buckets](/img/product/testream-release-visibility.png)

## Check issue quality and BDD evidence

**For:** Reviewers and product teams checking whether a Jira issue has current BDD coverage.

**Situation:** You want to know which specs exist on an issue, whether their coverage verdicts are current, and which runs are linked.

**What to ask:**

```text
Review issue KEY and summarize its specs, coverage verdicts, freshness, reviewer decisions, assessor labels, and linked runs.
```

**Tools used:** `get-issue-quality`, `get-issue-spec`, `list-behaviors`.

`get-issue-quality` returns specs with status, Gherkin preview (truncated at 1,500 characters), the latest coverage verdict, confidence, staleness, reviewer decision, assessor label, evidence counts, and linked runs. Use `get-issue-spec` when you need the full Gherkin (up to 30,000 characters) and provenance. Inspect detailed evidence and gaps in the Jira issue panel and BDD views.

**Where to verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

See the step-by-step recipe in [Workflows and Prompts](./workflows#check-issue-quality-and-bdd-evidence).

## Monitor quality trends and recent run comparisons

**For:** Teams tracking whether quality is improving or drifting over time.

**Situation:** You want to review pass-rate movement, flaky tests, suite size, or the latest run's comparison summary without clicking through each run.

**What to ask:**

```text
Show the quality trends for the last 14 days, including the flakiest tests and latest suite size. Then check the latest run's comparison summary counts against its baseline.
```

**Tools used:** `get-quality-trends`, `list-runs`, `get-run`.

`get-quality-trends` returns pass-rate trends, duration trends, suite size, and the flakiest tests, with plan-limit handling for longer ranges. `get-run` returns comparison summary counts, baseline metadata, up to 10 added/removed test previews, and status-change counts/previews; the complete lists are in Jira's [Test Suite Changes](../features/test-suite-changes) view.

**Where to verify in Jira:** [Insights](../features/insights) and [Test Suite Changes](../features/test-suite-changes).

## Draft or update a BDD spec

**For:** Reviewers and product teams with **Issue writes** enabled.

**Situation:** An issue has acceptance criteria that still need a Gherkin draft, or an existing draft needs an update.

**What to ask:**

```text
Review issue `<KEY>` and write a draft Gherkin spec covering its acceptance criteria. Save it as a draft, then start a coverage assessment if linked evidence exists.
```

**Tools used:** `get-jira-issue`, `get-issue-quality`, `validate-gherkin`, `save-issue-spec` or `update-issue-spec`, `attach-behaviors-to-issue`, `link-run-evidence-to-spec`, and optionally `start-coverage-assessment` and `submit-coverage-assessment`.

**Note:** `get-jira-issue` returns the issue summary and description as bounded readable text with credentials redacted; acceptance criteria are included only when they are written there. If they live in a custom field, provide them separately. Specs are saved as drafts, and people still review assessments and mark specs ready in Jira. `validate-gherkin` validates the draft and returns ranked step suggestions. `attach-behaviors-to-issue` attaches 1–50 existing behaviors (flagged unreviewed); `link-run-evidence-to-spec` links a run as evidence (flagged unreviewed).

**Where to verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

See the step-by-step recipe in [Workflows and Prompts](./workflows#draft-or-update-a-bdd-spec-and-assess-coverage).

## Manage BDD Library content

**For:** QA leads with **Library writes** enabled.

**Situation:** You want to organize reusable behaviors in the BDD Library without opening Jira.

**What to ask:**

```text
Create a folder `Checkout` in the BDD Library and add a reusable behavior for a successful card payment. Validate the Gherkin before saving.
```

**Tools used:** `list-behaviors`, `save-behavior-folder`, `delete-behavior-folder`, `save-behavior`, `delete-behavior`, `validate-gherkin`.

`save-behavior` creates or fully replaces a behavior (`status` defaults to `draft`, `ready` when set). `delete-behavior` works only on unreferenced behaviors (`referenced` otherwise). `save-behavior-folder` creates or renames a folder; `delete-behavior-folder` deletes only empty folders. None of these tools approves linked coverage.

## Next Steps

- [Workflows and Prompts](./workflows) — follow copy-ready prompts for setup, triage, release readiness, issue quality, cycles, and spec drafting.
- [Connect an AI Client](./connect-ai-client) — set up your AI client to use Testream MCP.
- [Browser Tool Setup](./browser-tool-setup) — set up a browser tool for agent-executed manual cycle items.
- [Tools and Capability Groups](./tools) — see every available tool and its capability group.
- [Test Run Details](../features/test-run-details) — inspect run counts, failures, and suite changes.
- [Release Visibility](../features/release-visibility) — review release evidence and coverage gaps.
- [BDD Specs](../features/bdd-gherkin-specs) — review specs and assessment details on a Jira issue.
