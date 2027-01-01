---
sidebar_position: 6
title: Release Management
description: Link automated test runs to Jira releases, review release readiness, linked runs and cycles, and inspect coverage gaps per version with Testream in Jira.
keywords:
  - release management jira test results
  - link test runs to jira releases
  - release readiness test reporting jira
  - jira version quality gates
---

# Release Management

Link test runs to Jira releases, then review the readiness, linked cycles, linked runs, and coverage gaps for each version.

Looking for the broader product overview first? Read [Jira release test management](https://testream.app/jira-release-test-management).

![Releases page showing the release readiness table across connected test projects](/img/product/testream-release-list.png)

## Releases page

Open **Testream → Releases** in your Jira project. The subtitle is `Readiness for every Jira version. Each release spans all connected test projects.`

Use the **Show** filter to switch between **All**, **Unreleased**, and **Released**. The table lists every Jira release with:

- **Release** — the version name and status (`Released`, `Unreleased`, release date, `archived` when archived).
- **Verdict** — `Ready`, `Needs attention`, `Blocked`, or `Insufficient evidence` (with loading, not connected, and unavailable states).
- **Evidence coverage** — `N%` and `N of M behaviors`.
- **Issue gaps** — issues without evidence and how many release issues have evidence.
- **Cycles** — active cycles and linked cycles.
- **Agent review** — `N to review` or `0`.
- **Open release →** to open the release detail board.

Releases span all connected test projects.
Each release row links to the release detail board described above.

## Release detail board

Opening a release shows the release name and verdict, with the breadcrumb `Releases / <release name>` and an **Open in Jira ↗** action.
The board contains:

- **Readiness** — verdict (`Ready`, `Needs attention`, `Blocked`, `Insufficient evidence`), the readiness message, **Evidence mix** (`Automated`, `Manual pass`, `Manual fail`, `Blocked`, `No evidence`), mapped behavior count, and `N of M mapped behaviors have evidence`.
- **Issue coverage** — `X of Y issues have evidence`, with buckets for **Issues with evidence**, **Mapped, no evidence**, and **Unmapped issues**.
- **Linked cycles** — cycles linked to the release, with pass rate and review counts.
- **Awaiting review** — unreviewed agent evidence; it still counts toward readiness and the release verdict is unchanged.
- **Linked runs** — runs linked to the release, with project, branch, status, test count, and started time.

See the dedicated guide: [Release Visibility](./release-visibility).

## Linking test runs to releases

From a run detail page:

1. Open the **Release and report** section and find **Evidence actions**.
2. In **Linked release**, select **Link release**.
3. In the **Link Test Run to Release** modal, choose the **Release**.
4. Optionally set **Also create a Jira issue for this release** to **Yes** and choose the **Issue type**.
5. Select **Link** (or **Link & Create Issue** when also creating an issue).
If the run is already linked, the action is **Manage link** and the button is **Update**.

After saving, the run appears under that release on the Releases page and in the release's **Linked runs** section.
You can also link a run from an AI client with the MCP tool `link-run-to-release`. That tool links the run for listing/filtering and the release's linked runs; behavior-level release readiness still uses linked spec/behavior evidence.

To unlink a run, open **Manage link** and select **Remove**, then **Confirm remove**. Unlinking does not remove the release from an existing release issue's Fix versions; update that issue in Jira if needed.

## Link and create issue

When a run is not already linked, the **Link Test Run to Release** modal can create a release issue in the same step.

![Link Test Run to Release modal showing the release picker and issue creation option](/img/product/testream-release-link.png)

1. Select a **Release**.
2. Set **Also create a Jira issue for this release** to **Yes**.
3. Choose an **Issue type**.
4. Select **Link & Create Issue**.

The modal shows `Linked Release:` and `Existing Release Issue:` context when those already exist.
If the issue creation step fails after linking, use **Retry Issue Creation**.

## Filter runs by release

The Runs page has no release picker. Open a release from the Releases page (for example **View all linked runs →**) or use a deep link with the `?release=<versionId>` query parameter to scope the run list to one release.
A release chip appears in the Runs filter bar when a release scope is active and can be cleared with its `×` control.
The other run filters are Search run, branch, commit, or build; Test project; Status; Test type; and Branch.

## Linked cycles from releases

If your team uses [Test Cycles](./test-cycles), any cycle linked to a release appears on the release detail board under **Linked cycles**, with its pass rate and an **Open cycle** action. Linked-cycle rows show the cycle name, state, execution summary, pass rate, and review count; they do not show a separate last-updated timestamp.
This lets you move from release readiness into the exact manual execution batch that still needs attention.

## Next Steps

- [Release Visibility](./release-visibility) to review BDD evidence, issue coverage, and readiness.
- [Test Cycles](./test-cycles) to execute manual coverage linked to a release.
- [Test Run Details](./test-run-details) to inspect one release-linked run.
- [PDF Reports](./pdf-reports) to share release evidence with stakeholders.
- [Jira test reporting](https://testream.app/jira-test-reporting) for the broader product overview.
- [Jira release test management](https://testream.app/jira-release-test-management) for the commercial release-readiness path.
