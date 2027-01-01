---
sidebar_position: 4
title: Failure Inspection
description: Review error messages, stack traces, screenshots, traces, videos, logs, and other artifacts for a failed automated test inside the Jira run details page.
keywords:
  - failure inspection jira
  - debug failed test jira
  - screenshots traces test failure jira
  - automated test evidence jira
---

# Failure Inspection

Debug test failures with the diagnostic information captured for each failed test: error messages, stack traces, and visual artifacts. Failure inspection lives in the **Failed tests** card of the run detail page (**Testream → Runs → run**).

![Failed test row showing the error message and source location before expanding details](/img/product/testream-failure-inspection.png)

## Error Messages

The collapsed failed-test row shows the error message preview and lets you open **View failure** for full detail.

Clear, formatted error output explaining why the test failed.

## Stack Traces

Expandable stack traces with **Show stack trace** / **Hide stack trace** actions showing:

- File paths with line numbers
- Function call hierarchy
- Error propagation

When no stack trace was captured, the row says `No stack trace captured.`

## Artifacts

Visual debugging aids captured during test execution:

- **Screenshots** - Visual state at the failure point
- **Videos** - Recording of test execution
- **Trace Files** - Detailed execution traces (Playwright trace viewer compatible)
- Other attached evidence such as logs or network captures

Artifacts appear as thumbnails you can click to view full-size or download. The card header shows `Artifacts (N)`.

## Controls on Each Failed Test

- **View failure** / **Hide failure** — expand or collapse the error and diagnostics.
- **Artifacts (N)** — the captured evidence for that failure.
- **Stack trace** / **Show stack trace** / **Hide stack trace**.
- **Create issue** — open the failure-to-issue form with the run context pre-filled.
- **Expand all** / **Collapse all** in the card header.

The same diagnostics are available to AI clients through `get-test-result` and `get-run` in [Testream MCP](../mcp/overview).

## Next Steps

- [Issue Creation](./issue-creation) to open a Jira issue with the failure context attached.
- [Test Run Details](./test-run-details) to review the full run around the failure.
- [Testream MCP](../mcp/overview) to read failures and diagnostics through an AI client.
- [Jira test reporting](https://testream.app/jira-test-reporting) for the product overview behind this workflow.
