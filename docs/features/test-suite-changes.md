---
sidebar_position: 3
title: Test Suite Changes
description: Compare automated test runs with the resolved baseline to track added, removed, and unchanged tests and net suite size movement in Jira before release.
keywords:
  - test suite changes jira
  - compare test runs jira
  - added removed tests jira
  - suite drift automated tests
---

# Test Suite Changes

Track how your suite evolves between runs directly from Test Run Details.

![Test suite changes summary card comparing the current run with its comparison baseline](/img/product/testream-test-suite-diff.png)

## What It Compares

Testream compares the current run against the resolved baseline and shows:

- Tests added since the baseline
- Tests removed since the baseline
- Net change in suite size
- Count of tests that are unchanged

Baseline precedence is:

1. The latest trunk (`main`/`master`) run for same-branch (trunk) comparisons
2. An exact merge-base trunk run when available for a feature or pull-request branch
3. An execution-time trunk fallback run
4. No baseline when none of those exist

The card labels the comparison mode (`Exact merge-base`, `Trunk fallback`, `Previous same-branch run`, or `No baseline`) and the baseline branch/commit. The API returns `percentageChange`, but the card and modal do not display a percentage; they show added, removed, unchanged, and net change counts only.

## Summary States

The summary card adapts based on available data:

- **First run on branch** - shows all tests as new because no baseline exists
- **No changes** - confirms unchanged test count
- **Changes detected** - highlights added and removed totals with net trend

## Detailed Diff View

Select **View diff** on the **Test suite changes** card, or use the **Explore changes** action in the run detail header, to open the **Test Suite Changes** modal and inspect:

- Run-to-run comparison context (branch and commit for the current run and baseline)
- Count and list for **Added (N)** and **Removed (N)**
- Count and message for **Unchanged (N)**; individual unchanged tests are not stored or listed
- A search field and Previous/Next paging for Added and Removed tests only

![Test Suite Changes modal showing comparison context, Added/Removed/Unchanged tabs, and search](/img/jira/Test-Suite-Changes-Details.png)

Use this view to quickly validate suite refactors, identify accidental test removals, and track planned coverage growth.

## Related Feature

- [Test Run Details](./test-run-details)

## Next Steps

- [Test Run Details](./test-run-details) to review the run that produced this diff.
- [Insights](./insights) to track longer-term quality movement.
- [CI/CD test results in Jira](https://testream.app/ci-test-results-jira) for the product overview.
