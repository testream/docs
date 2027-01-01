---
sidebar_position: 3
title: Test Suite Changes
description: Compare automated test runs on the same branch to track added, removed, and unchanged tests with net suite movement in Jira — before release and quality decisions.
keywords:
  - test suite changes jira
  - compare test runs jira
  - added removed tests jira
  - suite drift automated tests
---

# Test Suite Changes

Track how your suite evolves between runs directly from Test Run Details.

![Test suite changes summary card comparing the current run with the previous run on the same branch](/img/product/testream-test-suite-diff.png)

## What It Compares

Testream compares the current run against the previous run on the same branch and shows:

- Tests added since the previous run
- Tests removed since the previous run
- Net and percentage change in suite size
- Count of tests that are unchanged

## Summary States

The summary card adapts based on available data:

- **First run on branch** - shows all tests as new because no baseline exists
- **No changes** - confirms unchanged test count
- **Changes detected** - highlights added and removed totals with net trend

## Detailed Diff View

Select **View diff** on the **Test suite changes** card, or use the **Explore changes** action in the run detail header, to open the **Test Suite Changes** modal and inspect:

- Run-to-run comparison context (run IDs and branch)
- Counts and list for **Added (N)**
- Counts and list for **Removed (N)**
- Counts and list for **Unchanged (N)**
- A search field and Previous/Next paging for changed tests

![Test suite changes details modal listing added, removed, and unchanged tests between two runs](/img/jira/Test-Suite-Changes-Details.png)

Use this view to quickly validate suite refactors, identify accidental test removals, and track planned coverage growth.

## Related Feature

- [Test Run Details](./test-run-details)

## Next Steps

- [Test Run Details](./test-run-details) to review the run that produced this diff.
- [Insights](./insights) to track longer-term quality movement.
- [CI/CD test results in Jira](https://testream.app/ci-test-results-jira) for the product overview.
