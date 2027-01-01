---
sidebar_position: 2
title: Insights
description: Review pass rate, result mix, suite size, average test duration, and top flaky tests for a Testream project and time range on the Insights page in Jira.
keywords:
  - testream insights
  - jira test trends
  - flaky tests jira
  - test suite growth
---

# Insights

The **Insights** page shows quality trends from automated test runs across your connected test projects. Use it to review pass rate, result mix, suite size, average test duration, and top flaky tests for one Testream project or all projects over a chosen time range.

![Testream Insights page showing pass rate, result mix, suite size, average test duration, and top flaky tests](/img/product/testream-trends-overview.png)

## Filters

| Filter | Options |
| --- | --- |
| **Test project** | **All test projects** or one connected Testream project |
| **Time range** | **Last 7 days**, **Last 14 days** (default), **Last 30 days**, **Last 90 days** |

The selected time range can also be opened directly with the `days` query parameter (`?days=7`, `?days=14`, `?days=30`, `?days=90`), and a project with `?project=<id>`.

## Summary strip

Above the cards, Insights shows the run count, latest pass rate, average pass rate, and suite size for the current scope. The Top flaky tests card counts flaky results against the selected scope's runs, and tests can be grouped across projects by test name.

## Cards

| Card | What it answers |
| --- | --- |
| **Pass rate** | Daily pass rate over the selected time range. |
| **Result mix** | The share of passed, failed, skipped, and flaky results in scope, with a **Runs by project** breakdown and run counts per project. **Runs by project** appears only when **All test projects** is selected. Flaky is an overlapping signal, so legend percentages can add up to more than 100%. |
| **Suite size** | How the automated suite size changed over time. |
| **Average test duration** | Average whole-run duration per day. The card shows the most recent five days with data in the selected range (the footer says **Whole-run duration per day**). |
| **Top flaky tests** | The tests with the most reporter-flagged flaky results in the selected scope. When none are found, it shows **No flaky tests detected in this scope.** |

The **Average test duration** card plots average whole-run duration per day (not average duration per individual test) and shows the five most recent days with data. See the footer label **Whole-run duration per day** when data is present.

## Plan limits and empty states

If the selected time range is longer than your plan includes, Insights shows **This time range is not available on your plan**, explains **Your plan includes up to N days of trend history.**, and offers **Show last N days**.

When there is no automated run data in range, Insights shows **No automated run data in this range**. If no Testream project is connected, it shows **Connect a Testream project**.

## Related pages

- [Overview](./overview) — goal views for release readiness, review queue, latest run, cycles, and coverage.
- [Test Run Details](./test-run-details) — inspect one run that feeds these trends.
- [Test Suite Changes](./test-suite-changes) — compare added, removed, and unchanged tests between runs.
- [Testream MCP](../mcp/overview) — let an AI client read the same trends with `get-quality-trends`.

## Next Steps

- Review the [Overview](./overview) goal views for release readiness and coverage.
- Open [Test Run Details](./test-run-details) to inspect runs behind a trend.
- Use [Test Suite Changes](./test-suite-changes) to compare suite movement.
