---
sidebar_position: 7
title: PDF Reports
description: Generate downloadable PDF summaries of test runs with pass rates, failed test details, stack traces, screenshots, run metadata, and evidence reports in Jira.
keywords:
  - pdf test report jira
  - downloadable test run report
  - share test results as pdf
  - jira automated test report pdf
---

# PDF Reports

Generate downloadable PDF reports that summarize your test run results, including pass rates, failed test details, error messages, stack traces, and screenshots. Testream also generates PDF evidence reports for manual Test Cycles; see [Test Cycles](./test-cycles).

![PDF report section on the test run details page showing the Generate evidence report action](/img/product/testream-pdf-report.png)

## What Are PDF Reports?

PDF Reports provide a shareable, offline-friendly summary of any test run. Each report is generated as a PDF document that you can download, share with stakeholders, or archive.

## How to Generate a Report

1. Open the run in **Testream → Runs → run**.
2. Under **Release and report**, find **Evidence actions** and the **PDF report** section.
3. Select **Generate evidence report**.
4. The report is generated asynchronously. Its status updates in the card.
5. Once ready, select **View report** to open the PDF in Jira and download it.

An AI client can request the same report with `request-run-report` when **Run writes** is enabled and check its status with `get-run-report` (a read tool, on by default); MCP never returns a signed report URL.

## What's Included

Each PDF report contains:

- **Project Information** - Project name, test run metadata (branch, commit, environment)
- **Test Summary** - Total tests, pass rate, and result breakdown
- **Failed Tests** - Detailed listing with error messages, stack traces, and captured screenshots
- **Passed & Skipped Tests** - Summary table of all remaining tests

## Report Statuses

| Status | Description |
| --- | --- |
| **Queued** | Report generation has been requested and is waiting to be processed |
| **Generating...** | The report is currently being generated |
| **Ready** | The report is complete and available to view or download |
| **Failed** | An error occurred during generation; you can retry |
| **Retrying...** | A failed report is being retried |
| **Not available on your plan** | Report generation is not included in the current plan |
| **Queue full — try again later** | The report queue is busy; try again later |

**Stale** applies to manual evidence reports for Test Cycles, not run PDF reports. See [Execute a Test Cycle and Manage Evidence](./test-cycle-execution#evidence-reports-pdf) for manual report statuses.

## Retry on Failure

If a report fails to generate, use **Retry** to request a new generation attempt.

## Availability

PDF Reports are available on **Starter**, **Pro**, **Enterprise**, and **Organization** plans.

## Next Steps

- [Release Management](./release-management) to link reports to shipping decisions.
- [Test Run Details](./test-run-details) to inspect the run before exporting it.
- [Test Cycles](./test-cycles) for manual evidence PDF reports.
- [CI/CD test results in Jira](https://testream.app/ci-test-results-jira) for the product overview behind this workflow.
