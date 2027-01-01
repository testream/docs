---
sidebar_position: 1
title: Introduction
description: Learn how Testream turns automated tests, BDD behavior, Test Cycles, and release context into Jira-native evidence and connects AI clients with Testream MCP.
keywords:
  - jira test reporting docs
  - test management jira
  - quality evidence jira
  - ci cd test results jira
  - testream mcp
  - jira mcp server
---

# Introduction

**Testream for Jira** brings everything a team needs to decide whether software is ready to ship into one Jira-native workflow: automated CI test results, readable failures and artifacts, reusable BDD behaviors, focused manual Test Cycles, release visibility, and AI agents through Testream MCP.

Keep the test frameworks and CI pipelines you already run. Testream turns their results into durable Jira evidence, links that evidence to the Jira issues and releases where decisions happen, and lets developers, QA, product, and release owners review the same picture instead of rebuilding it in spreadsheets, chat threads, or CI logs.

You can also connect an external AI client (Claude Code, OpenCode, Cursor, VS Code, or any remote HTTP MCP client) to the same evidence with **Testream MCP**: 50 tools across 5 capability groups, with Jira permissions and site-admin controls applied underneath.

![Testream Overview showing release readiness, review queue, latest run, manual cycles, behavior coverage, and quality trend](/img/product/testream-dashboard-overview.png)

## What You Can Do With Testream

- **Turn CI runs into Jira evidence** - Publish real runs from Playwright, Cypress, Jest, Vitest, JUnit, .NET, WebdriverIO, Mocha, pytest, Go, Jasmine, or the Testream CLI. Keep failures, branch and commit context, artifacts, suite changes, and trends beside the Jira work.
- **Inspect failures** - See error messages, stack traces, screenshots, videos, traces, logs, and metadata for each failed test, then create a Jira issue with the run context already attached.
- **Write and reuse BDD behavior** - Draft Gherkin in Jira with **BDD Specs** or the **BDD Library**, and have **BDD Coverage Agent** assess scenarios against captured automated evidence with confidence, rationale, provenance, and reviewer control.
- **Run focused manual validation** - Build **Test Cycles** from reusable behaviors, record pass, fail, blocked, or skipped outcomes, attach notes and evidence, and let AI agents execute items with proof for a person to confirm.
- **Review what still needs validation** - Use **Release Visibility** to see linked runs, behavior coverage, evidence mix, linked cycles, unmapped issues, and unreviewed agent evidence before the release review.
- **Work with AI agents** - Connect Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP client to read evidence, draft BDD, manage cycles and library content, and create Jira work through Testream MCP.
- **Keep artifacts private** - Store screenshots, videos, traces, and reports in Testream-managed storage or your own S3-compatible bucket.

## Choose Your Path

| If you want to… | Start here |
| --- | --- |
| Publish your first automated run | [Quick Start](./getting-started/quick-start) |
| Choose a framework reporter | [Installation and reporter guides](./getting-started/installation) |
| Set up with an AI client over MCP | [MCP-Assisted Setup](./getting-started/mcp-assisted-setup) |
| Get guided setup in Jira | [AI-Assisted Setup with Rovo](./getting-started/ai-assisted-setup) |
| Connect an AI client | [Testream MCP Overview](./mcp/overview) |
| Author and organize reusable behaviors | [BDD Library](./features/bdd-library) |
| Map BDD behavior to test evidence | [BDD Coverage Agent](./features/bdd-coverage-agent) |
| Run focused manual coverage | [Test Cycles](./features/test-cycles) |
| Review evidence for a release | [Release Visibility](./features/release-visibility) |
| See the project landing page | [Overview](./features/overview) |
| See quality trends over time | [Insights](./features/insights) |

## Connect an AI Client to Testream MCP

Testream MCP exposes a remote HTTP MCP server. After connecting, your AI client can read runs, failures, trends, BDD context, test cycles, and release readiness, and (when a Jira site admin enables the write groups) draft BDD specs, create Jira issues from failures, manage cycles, and author the BDD Library.

```bash
claude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>
```

![Testream Settings, AI agents (MCP) tab showing the five capability groups and the Connect an AI client card](/img/product/testream-mcp-connect-card.png)

*Example shown with all MCP write groups enabled; write groups are off by default unless a Jira site administrator turns them on.*

- [Connect an AI Client](./mcp/connect-ai-client) — copy the server URL, add the client, and complete OAuth.
- [Tools and Capability Groups](./mcp/tools) — all 50 tools across 5 capability groups.
- [MCP-Assisted Setup](./getting-started/mcp-assisted-setup) — use `get-setup-guide` and `verify-setup` to set up a project from an AI client.
- [Browser Tool Setup](./mcp/browser-tool-setup) — let an agent execute manual Test Cycle items and capture proof.

## Key Features

### Multi-Framework Support

Testream supports the following reporters out of the box:

- **Playwright** - E2E testing for modern web apps
- **.NET** - xUnit, NUnit, MSTest, and TRX formats
- **Cypress** - E2E testing for web applications
- **Jest** - Unit and integration testing for JavaScript/TypeScript
- **Jasmine** - Jasmine 5 testing with source locations and run metadata
- **WebdriverIO** - E2E testing for web applications
- **Mocha** - Flexible JavaScript test framework
- **CLI** - Upload CTRF reports from any test tool
- **JUnit** - Parse and upload JUnit XML test results
- **Vitest** - Fast unit testing for Vite projects
- **pytest** - Python testing framework with rich plugin ecosystem
- **Go** - Go test runs with CTRF, source locations, and CI context

### CTRF Standard

All reporters use the [Common Test Report Format (CTRF)](https://github.com/ctrf-io/ctrf) - an open standard for test result reporting. This ensures consistency and interoperability across different testing tools.

### CI/CD Integration

Upload test results and artifacts from local runs or any stage of your pipeline. Whether you use GitHub Actions, GitLab CI, Azure DevOps, Bitbucket Pipelines, Jenkins, CircleCI, or another CI/CD provider, Testream reporters and the CLI can publish results with `TESTREAM_API_KEY`:

```bash
npx @testream/cli \
  --report-path ctrf/ctrf-report.json \
  --test-tool playwright \
  --api-key $TESTREAM_API_KEY
```

### Testream for Jira

Install the [Testream – Test Management for Jira with MCP & Rovo app](https://marketplace.atlassian.com/apps/3048460704) to make quality evidence visible inside Jira:

- **Overview** - The project landing page with goal views (`All`, `Ship release`, `Triage failures`, `Verify & review`, `Check coverage`, `Track trends`), a release selector, the **Needs attention** rail, and widgets for release readiness, review queue, latest run, manual cycles, flaky tests, behavior coverage, quality trend, and sources.
- **Releases and Release Visibility** - Review linked runs, Test Cycles, behavior coverage, evidence mix, unmapped issues, and unreviewed agent evidence for each Jira version.
- **Runs and Test Run Details** - Inspect run results, metadata, failures, artifacts, suite changes, release links, and reports.
- **Test Run Summaries in Jira Issues** - View linked run status, branch, commit, and suite changes directly on the Jira issue.
- **Test Suite Changes** - Track tests added, removed, and unchanged between runs on the same branch.
- **Failure Inspection and Issue Creation** - Debug failed tests and turn failures into Jira issues with context attached.
- **BDD Specs and BDD Library** - Draft, reuse, and assess Gherkin scenarios tied to Jira issues and captured evidence.
- **BDD Coverage Agent** - Assess Jira BDD scenarios against captured evidence with confidence, rationale, and provenance while keeping reviewers in control.
- **Test Cycles** - Execute focused manual coverage from reusable behaviors, including agent-executed results that need human confirmation.
- **Insights** - Review pass rate, result mix, suite size, average test duration, and top flaky tests over time.
- **Rovo setup** - Use the Testream Setup Agent to recommend a reporter, shape CI guidance, and verify first-run ingestion.
- **Testream MCP** - Let external AI clients read the same evidence and, when enabled, write BDD specs, create bugs from failures, manage cycles, and author library content.
- **PDF reports** - Generate downloadable PDF summaries of test runs and manual evidence.
- **Artifact storage** - Use Testream-managed storage or bring your own S3-compatible bucket.

[Learn more about the Jira integration](./jira-integration/overview) | [Explore the Overview page](./features/overview) | [Explore BDD coverage](./features/bdd-coverage-agent)

## Getting Started

The fastest proof is one real automated run in Jira:

- [**Quick Start**](./getting-started/quick-start) - Publish your first automated test run into Jira.
- [**Installation Guide**](./getting-started/installation) - Choose the reporter for your framework.
- [**MCP-Assisted Setup**](./getting-started/mcp-assisted-setup) - Let an external AI client guide setup with `get-setup-guide` and `verify-setup`.
- [**AI-Assisted Setup with Rovo**](./getting-started/ai-assisted-setup) - Let the Testream Setup Agent guide reporter and CI setup in Jira.
- [**Connect an AI Client**](./mcp/connect-ai-client) - Use Testream MCP with Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP client.
- [**CLI Reporter**](./reporters/cli) - Upload CTRF or converted reports from any test tool.

## Next Steps

- [Quick Start](./getting-started/quick-start) to publish your first run.
- [Testream MCP Overview](./mcp/overview) to connect an AI client to the same evidence.
- [BDD Library](./features/bdd-library) and [Test Cycles](./features/test-cycles) to build reusable behavior and manual execution.
- [Release Visibility](./features/release-visibility) to review evidence and gaps before the release review.

## Need Help?

- Email: [contact@testream.app](mailto:contact@testream.app)
- Website: [testream.app](https://testream.app)
- Support: [Testream Service Space](https://testream.atlassian.net/servicedesk/customer/portal/1/group/1/create)
