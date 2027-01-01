---
sidebar_position: 10
title: Release Visibility
description: Review linked runs, Test Cycles, behavior coverage, evidence mix, issue mapping, and unreviewed agent evidence for a Jira release before the release review.
keywords:
  - release visibility jira
  - release readiness jira bdd
  - bdd release readiness
  - release evidence jira
---

# Release Visibility

Use the release detail board in **Testream → Releases → Open release →** to review a Jira release with automated runs, manual cycle outcomes, and BDD behavior mapping in view.

This view extends basic release linking by showing which runs belong to a release, which behaviors are mapped, and which work items still lack evidence.

![Release detail board showing linked cycles, readiness callout, evidence mix, and issue coverage for a selected Jira release](/img/product/testream-release-visibility.png)

## What Release Visibility Shows

For a selected Jira release, the release detail board can show:

- Readiness verdict and reason text
- Evidence coverage percentage and evidence mix
- Issue coverage buckets and issue behavior detail
- Linked test cycles with progress and pass rate
- Unreviewed agent evidence awaiting review
- Linked runs and their outcomes

## Linked Cycles

When a release has linked test cycles, the release detail board shows:

- Cycle name
- Cycle state
- Pass rate
- A compact execution summary
- A direct **Open cycle** action

This helps release owners move from aggregate status into the exact cycle that still needs work.

## Release Review Callout

Testream summarizes the selected release with a state that points to the next review action.

| Readiness          | Meaning                                                                |
| ------------------ | ---------------------------------------------------------------------- |
| **No scope**       | The release has no Jira issues yet                                     |
| **Needs mapping**  | The release issues are not yet mapped to BDD behaviors                 |
| **Action needed**  | Failed or blocked evidence is present; this also covers skipped or unknown automation, or automation older than 24 hours (stale) |
| **Needs evidence** | Behaviors are mapped, but some still have no evidence                  |
| **Ready**          | All issues are mapped, 100% of mapped behaviors have evidence, and every behavior has a manual pass or a current passing automation run with no failed or blocked results |

Automated evidence is **current** only when the latest eligible run is 24 hours old or newer. Older runs are marked **stale** and runs with a future start time are marked **unknown**; both trigger **Action needed** instead of counting as passing automation. A manual pass remains valid evidence regardless of automation freshness.

The Releases list and release detail lozenge uses **Ready**, **Needs attention**, **Blocked**, or **Insufficient evidence**. The backend verdict returned by `get-release-readiness` also carries the label (`No scope`, `Needs mapping`, `Action needed`, `Needs evidence`, or `Ready`) and its reason codes.

Use this state as review support, not as a replacement for release judgment.

### What counts toward the state

Testream reads a release through its Jira issues: each issue's mapped behaviors, and the evidence for those behaviors.

- **Automated evidence** counts when the behavior is mapped to an issue in the release, the automation link is confirmed, and the test run is linked to the release.
- **Manual evidence** counts when the behavior is mapped to an issue in the release and the result was recorded in a test cycle linked to the release.
- **Unreviewed agent evidence counts and is flagged.** Agent-recorded manual results, MCP issue links, and linked automation runs marked unreviewed still count toward the state; the verdict does not change. See [Unreviewed Agent Evidence](#unreviewed-agent-evidence).
- **Failed or blocked results in a linked cycle always count.** If a cycle linked to the release has a failed or blocked result, the release shows **Action needed**, even when that behavior is not mapped to an issue in the release. A passed result on a behavior that is not mapped to a release issue does not move the release toward **Ready**, because it does not show that a release issue is covered.
- **Skipped is not evidence.** A behavior whose latest manual result is skipped is treated as having no evidence yet.
- **Archiving a cycle clears its unmapped failures.** A failed or blocked result on a behavior that is not mapped to a release issue stops counting once its cycle is archived. Results for behaviors mapped to a release issue still count after archiving, so archiving a finished cycle does not remove evidence.

When a behavior has several manual results in the release's cycles, the latest one is used. If the latest manual result is skipped, the behavior has evidence only when it also has a linked automation run; the skipped result itself is not evidence.

## Evidence Coverage and Evidence Mix

The release board shows how much of the mapped behavior set already has evidence. The percentage covers behaviors mapped to the release's Jira issues. Results on behaviors that are only in a linked cycle do not change it.

Evidence can come from:

- Automation linked to the release
- Manual pass results
- Manual fail results
- Blocked manual results
- Behaviors that still have no evidence, including behaviors whose latest manual result is skipped

This helps teams distinguish between:

- A release that has broad coverage
- A release that is only partially evidenced
- A release that still needs mapping work before execution can even begin

## Issue Coverage Buckets

Release Visibility also groups release issues into three buckets:

| Bucket                             | Meaning                                                                |
| ---------------------------------- | ---------------------------------------------------------------------- |
| **Issues with evidence**           | At least one mapped behavior already has manual or automation evidence. A skipped result is not evidence |
| **Mapped, no evidence** | Behaviors exist, but none has evidence yet                             |
| **Unmapped issues**        | No BDD behaviors are linked yet                                        |

This is especially useful for finding release items that look in scope from Jira planning, but still have no usable test behavior map.

![Readiness and Issue coverage sections on the release detail board showing evidence counts and unmapped issues](/img/product/testream-release-coverage.png)

*Readiness and Issue coverage on the release detail board: the evidence mix, mapped behavior counts, and issue coverage with unmapped issues.*

## Unreviewed Agent Evidence

Unreviewed agent evidence can come from three paths. A behavior is treated as unreviewed agent evidence when any of them is unreviewed:

- **Latest manual result recorded through MCP:** `latestManualReviewStatus` is `unreviewed`, with `latestManualClientLabel` and `latestManualExecutedByJiraDisplayName` when present.
- **MCP issue/behavior link:** `issueLinkReviewStatus` is `unreviewed`, with `issueLinkSource` and `issueLinkClientLabel`. This includes behaviors attached to an issue through `attach-behaviors-to-issue`.
- **Linked automation evidence created or linked through MCP:** `automation.latestAutomatedRun.reviewStatus` is `unreviewed`, with its `linkSource` (for example from `link-run-evidence-to-spec`).

The release detail shows an **Unreviewed agent evidence** card titled **Awaiting review**. It lists affected issue-scoped behaviors and cycle review items from linked cycles with their review context, status, cycle or evidence source, and attribution such as `Recorded by OpenCode via Testream MCP as Jane Doe`. Its footer states: **Unreviewed agent evidence still counts toward readiness; the release verdict is unchanged.** Cycle-only unreviewed results without an issue/behavior link are not returned individually by `get-release-readiness`; it reports them as a count under `cycleOnlyResults.agentUnreviewed`.

- **Manual result confirmation:** A person confirms an unreviewed manual result in the Jira cycle workspace's **Review** tab. Confirmation clears the manual review flag and records who confirmed it and when. If evidence is uploaded or deleted later, confirmation clears and the result returns to **Unreviewed**; adding, editing, or deleting notes does not clear confirmation.
- **Issue and automation links:** There is no confirmation action for MCP issue links or automation links in the Jira UI or MCP. They stay unreviewed and are changed only by replacing or removing the link through the normal issue/behavior workflow. Confirming a manual result does not confirm those links.
- **Release readiness fields:** MCP `get-release-readiness` returns `summary.agentUnreviewed` and `cycleOnlyResults.agentUnreviewed` counts; per-behavior fields (`latestManualReviewStatus`, `latestManualClientLabel`, `latestManualExecutedByJiraDisplayName`, `issueLinkSource`, `issueLinkClientLabel`, `issueLinkReviewStatus`, `automation.latestAutomatedRun.reviewStatus` and `linkSource`) under `issueDetails`; and a bounded `unreviewedAgentResults` list (up to 20 issue-scoped items with `issueKey`, `behaviorTitle`, `manualStatus`, `clientLabel`, `executedBy`, `cycleName`, optional issue-link provenance fields, plus `total` and `truncated`). The result is passed through from the backend and never changes the verdict.
- **Skipped results:** A skipped manual result is not evidence by itself, regardless of review state; a behavior with a skipped manual result can still have evidence from a linked automation run. An unreviewed passed result still counts as evidence while flagged; confirmation is a review of the evidence, not a verdict change.

## How It Connects To Test Run Details

If a test run is linked to a release, [Test Run Details](./test-run-details) also shows:

- The linked release
- The release issue, when present
- Linked test cycles for that release
- A direct path to the release board

That means teams can move in both directions:

- From a release into a cycle
- From a run into the release board
- From a release-linked run into the specific cycle that still needs execution

## Best Practices

- Link runs to releases as soon as they become relevant to a shipping version.
- Map release issues to reusable BDD Library behaviors early, not at the end.
- Use cycles for manual evidence that automation does not cover yet.
- Treat unmapped issues as a visibility gap, not just a documentation gap.
- Review blocked and failed manual evidence before treating a release as ready.
- Review agent-executed results in the cycle workspace and confirm the evidence before a release decision.
- Expect a confirmed agent result to return to **Unreviewed** if its evidence changes later.
- Map the behaviors in a release's cycles to the release issues they verify, so passed results count toward coverage.

## Related Features

- [Release Management](./release-management)
- [BDD Library](./bdd-library)
- [Test Cycles](./test-cycles)
- [Test Run Details](./test-run-details)

## Next Steps

- Link runs to a Jira version with [Release Management](./release-management).
- Build reusable behaviors in [BDD Library](./bdd-library).
- Execute linked manual coverage with [Test Cycles](./test-cycles).
