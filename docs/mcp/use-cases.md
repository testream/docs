---
sidebar_position: 4
title: Use Cases
description: See how developers, QA leads, reviewers, and product teams use Testream MCP to triage, create bugs, record manual cycle results, and check BDD evidence.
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
| Developer | Triage a failed CI run | [Triage a failed run](#triage-a-failed-run) |
| Developer | Create a bug from a failed test and link run evidence | [Create a bug from a failed test](#create-a-bug-from-a-failed-test) |
| QA or test lead | Record a manual cycle result or add a note | [Record a manual cycle result or add a note](#record-a-manual-cycle-result-or-add-a-note) |
| QA or test lead | Review release readiness | [Review release readiness](#review-release-readiness) |
| Reviewer or product | Check issue quality and BDD evidence | [Check issue quality and BDD evidence](#check-issue-quality-and-bdd-evidence) |
| Team | Monitor quality trends and recent run comparisons | [Monitor quality trends and recent run comparisons](#monitor-quality-trends-and-recent-run-comparisons) |
| Reviewer or product | Draft or update a BDD spec | [Draft or update a BDD spec](#draft-or-update-a-bdd-spec) |

## Triage a failed run

**For:** Developers investigating a red CI run.

**Situation:** A pipeline failed and you want a quick summary before opening the run in Jira.

**What to ask:** "Find the latest failed `BACKEND-API` run in my project and summarize the failed tests and comparison summary."

**Tools used:** `list-runs`, `get-run`, `list-test-results`, `get-quality-trends`.

`get-run` returns run counts, a failed-test preview, and comparison summary counts with baseline metadata. `list-test-results` returns the bounded list of test results. Detailed added or removed test names are shown in Jira's Test Suite Changes view.

**Where to verify in Jira:** [Test Run Details](../features/test-run-details), [Failure Inspection](../features/failure-inspection), and [Test Suite Changes](../features/test-suite-changes).

See the step-by-step recipe in [Workflows and Prompts](./workflows#triage-a-failed-run).

![Linked Testream run summary card in Jira for the real FORGE-APP example run, showing 835 tests passed](/img/product/testream-mcp-run-summary.png)

## Create a bug from a failed test

**For:** Developers and QA engineers with **Run writes** enabled.

**Situation:** A failed test needs a Jira issue, or you want to link a result to an existing issue and tie the run to the release under review.

**What to ask:** "Find the latest failed `BACKEND-API` run, create a Jira bug from the first failed test result, and link the run to release `<release name>`."

**Tools used:** `list-runs`, `get-run`, `list-test-results`, `create-bug-from-failure`, `link-test-result-to-issue`, `link-run-to-release`.

`create-bug-from-failure` creates one Jira issue from a failed test result and links the result to it. It defaults to the `Bug` issue type and accepts a non-subtask `issueType`, plus custom `summary` and `description`. Calling it again for the same result returns the existing linked issue instead of creating a duplicate. `link-test-result-to-issue` links a result to an existing Jira issue, and `link-run-to-release` links the run to a Jira release (fix version). Link calls report a conflict instead of overwriting a different existing link unless you pass `replace: true`.

**Note:** **Run writes** is off by default and must be enabled by a Jira site administrator. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project. Creating the Jira issue with `create-bug-from-failure` additionally requires Jira's **Create issues** permission. Created Jira issues include the failure details, a link to the run, and a `Created by <client> via Testream MCP` line. MCP writes record the client label for provenance.

**Where to verify in Jira:** [Failure Inspection](../features/failure-inspection), [Test Run Details](../features/test-run-details), and [Release Management](../features/release-management).

See the step-by-step recipe in [Workflows and Prompts](./workflows#create-a-bug-and-link-the-run-to-a-release).

## Record a manual cycle result or add a note

**For:** QA engineers and testers with **Manual testing writes** enabled.

**Situation:** You ran a manual check in a test cycle and want an AI client to record the outcome or add an observation without opening the cycle in Jira.

**What to ask:** "In project `<PROJECT_KEY>`, open cycle `<cycle name>`. Find the item for `<behavior>`, record it as `passed` in `<environment>`, then add a note about what you verified."

**Tools used:** `list-test-cycles`, `get-test-cycle`, `record-test-cycle-result`, `add-test-cycle-note`.

`get-test-cycle` returns each item's `cycleItemId`, current `resultId`, latest result, and result provenance. `record-test-cycle-result` appends a new result (`passed`, `failed`, `blocked`, or `skipped`) and uses `expectedResultId` to avoid overwriting a result recorded since the read. A stale write returns `result_conflict`; re-read with `get-test-cycle` and retry with the new `resultId`. `add-test-cycle-note` adds a plain-text note to the latest result using a `requestId` UUID so retries do not create duplicates. A note requires a recorded result (`result_required`), completed or archived cycles cannot be changed (`cycle_closed`), and earlier notes and evidence stay visible after a new result is recorded.

**Note:** **Manual testing writes** is off by default and must be enabled by a Jira site administrator. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project. MCP writes record the connected user and a client label such as `Claude Code via Testream MCP`. Evidence uploads, note edits or deletes, cycle edits, and result history are not MCP tools.

**Where to verify in Jira:** [Test Cycles](../features/test-cycles) and [Release Visibility](../features/release-visibility).

See the step-by-step recipe in [Workflows and Prompts](./workflows#record-a-manual-cycle-result-and-add-a-note).

## Review release readiness

**For:** QA leads and release owners preparing a release review.

**Situation:** You want a quick read on whether a release has evidence gaps, failed or blocked work, or linked cycles that need attention.

**What to ask:** "Check release readiness for release X and summarize the verdict, reason codes, evidence coverage, linked cycles, and the issue gaps that still need attention."

**Tools used:** `list-releases`, `get-release-readiness`, `list-test-cycles`, `get-test-cycle`.

`get-release-readiness` returns the backend verdict, reason codes, evidence coverage, issue buckets and gaps, active cycle count, and linked cycles.

**Where to verify in Jira:** [Release Visibility](../features/release-visibility) and [Test Cycles](../features/test-cycles).

See the step-by-step recipe in [Workflows and Prompts](./workflows#review-release-readiness).

![Release Visibility board showing linked cycles, readiness verdict, evidence coverage, and issue gap buckets](/img/product/testream-release-visibility.png)

## Check issue quality and BDD evidence

**For:** Reviewers and product teams checking whether a Jira issue has current BDD coverage.

**Situation:** You want to know which specs exist on an issue, whether their coverage verdicts are current, and which runs are linked.

**What to ask:** "Review issue KEY and summarize its specs, coverage verdicts, freshness, reviewer decisions, assessor labels, and linked runs."

**Tools used:** `get-issue-quality`, `list-behaviors`.

`get-issue-quality` returns specs with status, Gherkin (truncated), the latest coverage verdict, confidence, staleness, reviewer decision, assessor label, evidence counts, and linked runs. It does not return a detailed evidence or gap list. Inspect detailed evidence and gaps in the Jira issue panel and BDD views.

**Where to verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

See the step-by-step recipe in [Workflows and Prompts](./workflows#check-issue-quality-and-bdd-evidence).

![Jira BDD Specs panel showing a saved spec and coverage assessment details](/img/product/testream-mcp-issue-write.png)

*Equivalent Jira issue surface. MCP-written content shows the AI client label instead of Rovo.*

## Monitor quality trends and recent run comparisons

**For:** Teams tracking whether quality is improving or drifting over time.

**Situation:** You want to review pass-rate movement, flaky tests, suite size, or the latest run's comparison summary without clicking through each run.

**What to ask:** "Show the quality trends for the last 14 days, including the flakiest tests and latest suite size. Then check the latest run's comparison summary counts against its baseline."

**Tools used:** `get-quality-trends`, `list-runs`, `get-run`.

`get-quality-trends` returns pass-rate trends, suite size, and the flakiest tests. `get-run` returns comparison summary counts and baseline metadata. Detailed added or removed test names are in Jira's [Test Suite Changes](../features/test-suite-changes) view.

**Where to verify in Jira:** [Trends & Analytics](../features/trends-analytics) and [Test Suite Changes](../features/test-suite-changes).

## Draft or update a BDD spec

**For:** Reviewers and product teams with **Issue writes** enabled.

**Situation:** An issue has acceptance criteria that still need a Gherkin draft, or an existing draft needs an update.

**What to ask:** "Review issue `<KEY>` and write a draft Gherkin spec covering its acceptance criteria. Save it as a draft, then start a coverage assessment if linked evidence exists."

**Tools used:** `get-jira-issue`, `get-issue-quality`, `save-issue-spec` or `update-issue-spec`, and optionally `start-coverage-assessment` and `submit-coverage-assessment`.

**Note:** `get-jira-issue` returns the issue summary and description as bounded readable text with credentials redacted; acceptance criteria are included only when they are written there. If they live in a custom field, provide them separately. **Issue writes** is off by default and must be enabled by a Jira site administrator. The connected user also needs **Edit issues** or **Administer projects** permission in the Jira project. Specs are saved as drafts, and people still review assessments and mark specs ready in Jira.

**Where to verify in Jira:** [BDD Specs](../features/bdd-gherkin-specs) and [BDD Coverage Agent](../features/bdd-coverage-agent).

See the step-by-step recipe in [Workflows and Prompts](./workflows#draft-or-update-a-bdd-spec).

## Next Steps

- [Workflows and Prompts](./workflows) — follow copy-ready prompts for triage, release readiness, issue quality, and spec drafting.
- [Connect an AI Client](./connect-ai-client) — set up your AI client to use Testream MCP.
- [Tools and Capability Groups](./tools) — see every available tool and its capability group.
- [Test Run Details](../features/test-run-details) — inspect run counts, failures, and suite changes.
- [Release Visibility](../features/release-visibility) — review release evidence and coverage gaps.
- [BDD Specs](../features/bdd-gherkin-specs) — review specs and assessment details on a Jira issue.
