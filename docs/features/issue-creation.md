---
sidebar_position: 3
title: Issue Creation
description: Create Jira issues directly from failed tests with pre-filled failure details, environment, run context, and custom fields from Testream in your project.
keywords:
  - create jira issue from failed test
  - failed test issue creation jira
  - automated bug creation jira tests
  - testream issue creation
---

# Issue Creation

Create Jira issues directly from failed tests with pre-filled failure context and custom fields.

![Create Issue from Failed Test form opened from a failed test with pre-filled summary and description](/img/product/testream-create-issue-from-failure.png)

## Steps to Create an Issue

1. Open a run in **Testream → Runs** and select **Create issue** next to any failed test.
2. Review the **Create Issue from Failed Test** form:
   - **Issue Type** — choose Bug, Task, or another non-subtask issue type.
   - **Summary** — pre-filled with `Test failure: <test name>`.
   - **Description** — pre-filled with `Automated test failed: <test name>` and failure context.
3. The issue is created in the current Jira project; the form notes: `The bug will be created with custom fields for Test Run ID, Test Name, and Environment (if available).`
4. Select **Create Issue** to create it. On success the dialog shows `Issue created successfully!` with a **View** `<issueKey>` link.

The created issue contains the run context developers need to investigate the failure. If the issue is created but linking to the test result fails, the dialog says `Issue created, but it could not be linked to this test result.` and offers **Retry link**.

You can also create an issue from a failed test through Testream MCP with `create-bug-from-failure` when **Run writes** is enabled. See [Tools and Capability Groups](../mcp/tools).

## Next Steps

- [Failure Inspection](./failure-inspection) to review the failed evidence before opening work.
- [Test Run Summaries in Jira Issues](./test-run-summaries-in-jira-issues) to keep linked run context visible on the issue.
- [Testream MCP](../mcp/overview) to create Jira work from a failure with an AI client.
- [Jira test reporting](https://testream.app/jira-test-reporting) for the higher-level product overview.
