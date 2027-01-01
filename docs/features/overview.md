---
sidebar_position: 1
title: Overview
description: Review release readiness, the review queue, latest run, manual cycles, flaky tests, behavior coverage, quality trend, and sources on the Testream Overview page.
keywords:
  - testream overview
  - jira test dashboard
  - release readiness jira
  - test cycles jira
---

# Overview

The **Overview** page is the Testream project page landing view in Jira. It shows quality evidence across all connected test projects and gives you goal-based views for shipping a release, triaging failures, reviewing agent work, checking coverage, and tracking trends.

![Testream Overview page showing goal views, release readiness, and the Needs attention rail](/img/product/testream-dashboard-overview.png)

## Goal views

Use the goal tabs above the widgets to switch between six views. Each goal shows the widgets that answer that goal; all of them work from the same release and project data.

| Goal | What it shows |
| --- | --- |
| **All** | Release readiness, review queue, latest run, manual cycles, flaky tests, behavior coverage, quality trend, and sources. |
| **Ship release** | Release readiness, issue coverage, manual cycles, and linked runs. |
| **Triage failures** | Latest run, failed tests, flaky tests, quality trend, and recent runs. |
| **Verify & review** | Review queue, manual cycles, failed and blocked items, and issues missing evidence. |
| **Check coverage** | Behavior coverage, issue coverage, and issues missing evidence. |
| **Track trends** | Quality trend, flaky tests, and release history. |

The selected goal can also be opened directly with the `goal` query parameter, for example `?goal=ship`.

## Release selector and context

Select a release from the release selector at the top of the Overview. Release-scoped widgets update for that release. Widgets that span every project or every cycle state their own scope, such as **All projects** or **All cycles**, so you can tell which numbers follow the release selector and which do not.

## Needs attention

The **Needs attention** rail highlights work that needs a next action, such as:

- **agent results to review** across all cycles, linking to the first unreviewed item's cycle Review tab (or the Test cycles tab when nothing is waiting).
- **release issues without evidence**, with counts for unmapped issues and issues with no evidence, linking to the release view.

Release-specific items follow the selected release. Global items stay visible and say so.

## Customize

Select **Customize** to choose which widgets appear in the current goal view. If every widget is hidden, the page shows a prompt to open **Customize** and bring widgets back.

## Widgets and what they answer

| Widget | What it answers |
| --- | --- |
| **Release readiness** | Whether the selected release is ready, what evidence mix it has (Automated, Manual pass, Manual fail, Blocked, No evidence), and what still needs validation. Links to **Open release →**. |
| **Review queue** | How many agent-executed manual results are waiting for confirmation and where to review them. Links to **Open queue →**; opens the first unreviewed item's cycle Review tab, or the Test cycles tab when nothing is waiting. (The **Customize** list labels this widget **Agent results awaiting review**.) |
| **Latest run** | The newest automated run received across all projects, with its status and a link to the run. (Customize label: **Latest automated run**.) |
| **Manual cycles** | Non-archived manual Test Cycles linked to the selected release (up to two), their progress, and the path to open them. |
| **Flaky tests** | Reporter-marked flaky results from the last 14 days, grouped by project and test name. |
| **Behavior coverage** | How many BDD behaviors are linked to issues and connected to evidence. |
| **Quality trend** | Pass-rate movement over time, linking to the Insights page for the full chart set. |
| **Sources** | Connected test sources and whether runs are arriving. (Customize label: **Sources and setup**.) |
| **Issue coverage** | Which Jira issues in the release have evidence, are mapped without evidence, or are unmapped. |
| **Linked runs** | Automated runs linked to the selected release. (Customize label: **Runs linked to release**.) |
| **Failed tests** | Failed automated tests from the latest run. |
| **Recent runs** | Recent automated runs across projects. |
| **Failed and blocked items** | Manual cycle items that need attention. (Customize label: **Failed and blocked cycle items**.) |
| **Issues missing evidence** | Jira issues in the release without linked evidence. |
| **Release history** | The newest four releases with their readiness context. |

## Related pages

- [Insights](./insights) — pass rate, result mix, suite size, average test duration, and top flaky tests over time.
- [Releases](./release-management) — link runs to Jira releases and open a release from the Overview.
- [Release Visibility](./release-visibility) — review linked runs, Test Cycles, behavior coverage, and gaps for a release.
- [Runs and test run details](./test-run-details) — inspect one automated run's metadata, results, suite changes, and failures.
- [BDD Library](./bdd-library) and [Test Cycles](./test-cycles) — manage reusable behaviors and manual execution.
- [Testream MCP](../mcp/overview) — let an AI client read the same run, BDD, cycle, and release evidence.

## Next Steps

- Open [Releases](./release-management) to review release readiness and evidence gaps.
- Inspect [Test Run Details](./test-run-details) for the run behind a widget.
- Open [BDD Library](./bdd-library) or [Test Cycles](./test-cycles) to work on coverage.
