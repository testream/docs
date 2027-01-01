---
sidebar_position: 3
title: Test Run Summaries in Jira Issues
description: Show linked run status, branch, commit, match, and suite-change highlights directly inside Jira issues with the compact Test Run Summary panel on the issue.
keywords:
  - jira issue test run summary
  - test results in jira issues
  - branch linked test runs jira
  - automated test context in jira issues
---

# Test Run Summaries in Jira Issues

Testream brings test context into your Jira workflow with a compact **Test Run Summary** panel embedded directly in Jira issues. Test runs are automatically linked to your Jira issues when the issue key appears in the branch name from your CI/CD pipelines.

![Jira issue panel showing linked test run summaries with status, branch, commit, and suite change context](/img/product/testream-issue-test-summary.png)

## What You Can See at a Glance

The issue panel summarizes the linked test runs across all your projects:

- Run status badge (Passed when the run status is `passed`; otherwise Failed)
- Project name
- Branch name
- Execution timestamp
- Commit SHA with link
- Branch matching status (`Matched exact branch name` or `Matched issue key in branch name`)
- Test suite change chips for Added, Removed, and Total

## Quick Actions

Use the panel actions to jump straight into deeper analysis:

- **Open Test Run ↗** - Opens the full run details page
- **View Suite Changes** - Opens the detailed added/removed test diff

## When No Run Matches

If no run matches the issue, the panel shows **No Test Run Found for** `<issueKey>` and explains that Testream matches runs by finding the issue key in the branch name. It suggests including the issue key in the branch name, running tests from that branch, and pushing results to Testream. The panel also offers **Draft BDD Specs with Rovo** so you can start on acceptance criteria while waiting for a run.

## Why It Helps

- Speeds up triage during bug investigation
- Keeps branch and commit context visible while working on Jira issues
- Highlights test suite drift without switching between multiple screens

## Related Features

- [Test Run Details](./test-run-details)
- [Test Suite Changes](./test-suite-changes)
- [Issue Creation](./issue-creation)

## Next Steps

- [Test Run Details](./test-run-details) to inspect the linked run.
- [Issue Creation](./issue-creation) to open follow-up Jira work from failures.
- [Jira test reporting](https://testream.app/jira-test-reporting) for the higher-level product path.
