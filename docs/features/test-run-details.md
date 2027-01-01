---
sidebar_position: 2
title: Test Run Details
description: Inspect one Testream run in Jira with branch, commit, build, app, reporter, release, cycle, failure, and suite-change context plus PDF report actions.
keywords:
  - test run details jira
  - inspect automated test results jira
  - build metadata test results jira
  - failed tests jira details
---

# Test Run Details

Open any run from **Runs** or **Overview** to see its results, metadata, failures, suite changes, release link, and report actions. The page title is `Run #<runId>`, with the breadcrumb `Runs / #<runId>` and a subtitle with the Testream project, build, and test type.

![Test run details page showing Run results, Evidence actions, Failed tests, and Test suite changes](/img/product/testream-run-details-overview.png)

The top navigation is **Overview / Releases / Runs / BDD Library / Insights / Settings**, with **Runs** active. The page header has an **Explore changes** action.

## Run results

The **Run results** card shows the result summary and the run's metadata:

- Status, `#<runId>`, `N failed of M tests · X% pass rate`, and flaky count when non-zero.
- Counts for **total**, **passed**, **failed**, and **skipped**; **pending** and **flaky** counts appear only when greater than zero.
- Metadata fields when available:

| Field | Details |
| --- | --- |
| **Branch** | Git branch name |
| **Commit** | Short commit SHA, linking to the repository when a commit URL is available |
| **Build** | Build name or number, with a **View pipeline** link when available |
| **Reporter** | Reporter or tool that generated the payload |
| **Started** | When the run started |
| **Duration** | Total execution time |
| **Environment** | Test environment, such as staging or production |
| **Tool** | Test framework and version |
| **Test type** | Run type tag, such as `unit`, `integration`, or `e2e` |
| **App** | Application name and version under test |

## Release and report: Evidence actions

The **Evidence actions** card (eyebrow **Release and report**) contains the linked release, linked cycles, and the PDF report:

- **Linked release** — shows `Not linked` or the release status (`Released`, `Archived`, `Unreleased`), the `Release issue` key when present, a summary of this run's passed/failed/skipped counts (plus pending when present), and the linked test cycles for that release.
- **Actions** — **Link release** when unlinked, or **Manage link** and **Open release** when linked. The link modal also offers **Remove** (with **Confirm remove**) and warns that unlinking does not update an existing release issue's Fix versions.
- **Linked test cycles** — lists cycles linked to the same release with a **N% pass rate** summary, **Open cycle** actions, and an empty state when no cycles are linked.
- **PDF report** — shows the report status (`Ready`, `Queued`, `Generating...`, `Failed`, `Retrying...`, `Not available on your plan`, `Queue full — try again later`) and the **Generate evidence report** / **View report** / **Retry** actions. Run reports do not currently enter **Stale**, so **Regenerate evidence report** is not shown for a run. The generated run PDF includes project information, run metadata, the test summary, failed tests, and passed/skipped tests; it does not include a baseline/suite-change section. The PDF is opened and downloaded in Jira.

![Link Test Run to Release modal opened from the Release and report section](/img/product/testream-release-link.png)

The same release and report actions can be reached through Testream MCP with `link-run-to-release`, `request-run-report`, and `get-run-report`.

## Failed tests

The **Failed tests** card lists every failed test in the run:

- Error message preview.
- **View failure** / **Hide failure** to expand or collapse details.
- **Artifacts (N)** and the captured artifacts.
- **Stack trace** / **Show stack trace** / **Hide stack trace**.
- **Create issue** to open the **Create Issue from Failed Test** form.

The form pre-fills the issue type, summary (`Test failure: <test name>`), and description (`Automated test failed: <test name>`). It also notes: `The bug will be created with custom fields for Test Run ID, Test Name, and Environment (if available).` It creates the issue in the current Jira project and shows `View <issueKey>` when it succeeds.

**Expand all** and **Collapse all** control every failure on the page.

See [Failure Inspection](./failure-inspection) and [Issue Creation](./issue-creation).

## Test suite changes

The **Test suite changes** card compares the run with the baseline on the same branch:

- Eyebrow `Compared to baseline · <baseline>`
- Counts for `+N added`, `-N removed`, and `N unchanged`
- First-run and no-change states (`No comparison baseline available.`, `No test suite changes against the selected baseline.`)
- **View diff** opens the **Test Suite Changes** modal with **Added (N)**, **Removed (N)**, and **Unchanged (N)** tabs. Search and Previous/Next paging apply to Added and Removed; Unchanged shows only the count and an explanation that individual unchanged tests are not persisted.

See the dedicated guide: [Test Suite Changes](./test-suite-changes).

## Passed tests

The **Passed tests (N)** section uses **Show passed tests** / **Hide passed tests** and shows per-test **View details** / **Hide details** actions.

## Next Steps

- [Release Visibility](./release-visibility) to review release-level BDD evidence and readiness.
- [Test Cycles](./test-cycles) to inspect linked manual execution batches.
- [Failure Inspection](./failure-inspection) to debug a specific failed test.
- [Test Suite Changes](./test-suite-changes) to review run-to-run drift.
- [CI/CD test results in Jira](https://testream.app/ci-test-results-jira) for the higher-level product overview.
- [Testream MCP](../mcp/overview) to read run results and request reports from an AI client.
