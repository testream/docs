---
sidebar_position: 3
title: Use Testream in Jira
description: Review automated runs, failures, BDD behaviors, Test Cycles, release links, and PDF reports inside Jira after Testream receives a run from CI or local tests.
keywords:
  - use testream in jira
  - review test results in jira
  - jira test run workflow
  - failure evidence in jira
---

# Use Testream in Jira

After Testream receives an automated run, Jira becomes the place your team can review status, failures, evidence, reusable behaviors, and release context. Add manual Test Cycles and BDD coverage review when the workflow needs more than execution status.

## Open Testream

After installation, open Testream from your Jira project:

1. Open the Jira project where Testream is installed.
2. Select **Testream** in the project navigation.
3. Use the project page top navigation: **Overview**, **Releases**, **Runs**, **BDD Library**, **Insights**, and **Settings** (tabs **Projects & API keys** and **AI agents (MCP)**).

Need to install it first? Follow the [installation guide](../getting-started/installation) or open the [Atlassian Marketplace listing](https://marketplace.atlassian.com/apps/3048460704).

## Review Recent Runs

Use the [Overview](../features/overview) to see recent run status across projects, then open [Test Run Details](../features/test-run-details) for a specific run.

In a run, check:

- Pass rate and failed tests.
- Branch, commit, build, and environment metadata.
- [Test Suite Changes](../features/test-suite-changes) to see what was added, removed, or unchanged.
- Linked Jira release, when the run belongs to a version.

## Investigate Failures

Open failed tests from the run details view. [Failure Inspection](../features/failure-inspection) keeps the error message, stack trace, screenshots, traces, videos, logs, and metadata attached to the result.

When a failure needs follow-up, use [Issue Creation](../features/issue-creation) to create a Jira issue with the failure context already attached.

## Bring Test Evidence Into Jira Issues

[Test Run Summaries in Jira Issues](../features/test-run-summaries-in-jira-issues) show linked run status, branch, commit, and suite-change highlights on the Jira issue itself. This gives QA, engineering, product, and release teams the context behind the work without opening CI logs.

If your team writes acceptance criteria in Jira, [Testream BDD Specs](../features/bdd-gherkin-specs) can draft or improve Gherkin scenarios with Rovo and assess them against ingested automated evidence.

If you are still evaluating whether that workflow fits your team, read [BDD Jira integration](https://testream.app/bdd-jira-integration). For evidence-based scenario assessment, see the [BDD Coverage Agent](../features/bdd-coverage-agent).

If your team wants reusable behaviors instead of issue-local scenarios, use [BDD Library](../features/bdd-library). From there, you can organize behaviors into folders, link them across issues, and build [Test Cycles](../features/test-cycles) for manual execution.

## Review Releases and Share Reports

Use [Insights](../features/insights) to spot run and suite movement over time. Use [Release Management](../features/release-management) to connect runs to Jira releases before shipping. When you need BDD-aware release review, open [Release Visibility](../features/release-visibility) to review linked cycles, issue mapping gaps, and evidence coverage. When stakeholders need a portable summary, generate [PDF Reports](../features/pdf-reports) from the run.

For the broader release-readiness product overview, read [Jira release test management](https://testream.app/jira-release-test-management).

## Work With AI Clients (MCP)

Testream MCP exposes the same evidence to an external AI client. Connect Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP client by following [Connect an AI Client](../mcp/connect-ai-client). Read tools cover runs, results, test history, quality trends, behaviors, test cycles, issue quality, Jira issue context, and release readiness. Write groups (Issue writes, Run writes, Manual testing writes, Library writes) are off by default and can be enabled only by a Jira site administrator in **Settings → AI agents (MCP)**.

Agent-executed manual results are recorded as unreviewed and shown with the client label and acting Jira user; notes and evidence carry the same attribution, and changing evidence clears a confirmed result's approval. A person confirms results in the Test Cycle's **Review** tab; there is no MCP confirm tool. See [Tools and Capability Groups](../mcp/tools) for the full contract.

## Permissions

Access depends on your Jira workspace, project permissions, and Testream app configuration. Contact your Jira administrator if users cannot see the app, project, or issue panel they expect.

## Getting Help

If you encounter issues or have questions:

- Email: [contact@testream.app](mailto:contact@testream.app)
- Documentation: [Read the docs](/)
- Report bugs: [Testream Service Space](https://testream.atlassian.net/servicedesk/customer/portal/1/group/1/create)

## What's Next?

- Publish a first run with the [Quick Start](../getting-started/quick-start).
- Choose a reporter from the [Installation guide](../getting-started/installation#reporters).
- Use the [Testream Setup Agent](../features/testream-setup-agent) if your Jira workspace has Rovo enabled.
- Build reusable scenarios in [BDD Library](../features/bdd-library).
- Execute linked manual coverage with [Test Cycles](../features/test-cycles).
- Review [Jira test reporting](https://testream.app/jira-test-reporting) for the commercial overview.
- Review [Jira release test management](https://testream.app/jira-release-test-management) for release-focused evaluation.
