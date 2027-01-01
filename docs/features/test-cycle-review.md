---
sidebar_position: 11
title: Review Agent-Executed Results
description: Confirm agent-executed manual results and evidence in the Review queue, understand what clears confirmation, and see unreviewed evidence in release readiness.
keywords:
  - review agent evidence jira
  - confirm evidence test cycle
  - ai agent manual test review
  - unreviewed agent evidence release
---

# Review Agent-Executed Results

When an AI client executes a manual Test Cycle item through Testream MCP, the result is stored as **unreviewed**. The **Review** tab in the cycle workspace is where a person confirms that the result and its proof are acceptable.

Unreviewed agent evidence still counts toward progress and release readiness and is flagged. Confirming it is a review of the evidence, not a change to the release verdict.

## Open the Review Tab

Open **BDD Library → Test cycles → cycle name**, then select the **Review** `<count>` tab (`?mode=review`). The tab count is the number of cycle items whose latest result is an unreviewed MCP result.

![Review queue showing an agent-executed item with its approval strip, proof, and Confirm evidence action](/img/product/testream-test-cycle-behavior.png)

In the Review tab you see:

- **Review queue** — the list of agent-executed results waiting for confirmation. The helper says `Confirm the proof for each agent-executed result. N item(s) waiting.`, or `Nothing waiting for review.` when empty.
- **View all cycle items** — returns to the Execute view.
- A focused card for one item at a time:
  - Behavior title, authored status, folder and issue links, **Reviewing X of Y**, and an **Open behavior** link.
  - The latest result and the approval strip (`Executed by <client> as <display name> → Awaiting approval`).
  - The scenario (open by default) and the read-only **Proof & activity** panel for that result.
  - **Result evidence report** actions for that result.
  - The confirmation band:
    - **Confirm evidence** button.
    - Caption: `Confirms this result and the evidence shown. If evidence changes later, the result returns to Unreviewed.`
    - **Next unreviewed →** when the queue has more than one item.
- When every item is reviewed: **All caught up**, with a message explaining either that every agent-executed result has been confirmed or that no agent-executed results are waiting, and a **Back to Execute** button.
- **Recently reviewed (N)** — confirmed MCP results, newest confirmation first, each showing `Recorded by <author> · Confirmed by <confirmer> · <confirmedAt>`.

## Confirm Evidence

1. Open the Review tab.
2. Check the scenario, the result, and every file in **Proof & activity**.
3. Select **Confirm evidence**.

Confirmation records who confirmed it and when.
The item then shows **Approved by `<name>` · `<date>`**.

Requirements and behavior:

- You need Jira **Edit issues** or **Administer projects** permission in the Jira project. Without it, the page says `You need Jira edit permission to confirm evidence.`
- Only the **latest** result of an item can be confirmed. If a newer result was recorded first, confirmation returns `The cycle item's result changed since it was read.`
- If the evidence changed after you loaded the page, confirmation fails with `The result's evidence changed since it was read.` Reload the cycle and try again.
- Confirmation is allowed on **Completed** and **Archived** cycles, because it is a review action and not an execution change.
- There is **no MCP confirm tool**. Confirmation is always a person's action in Jira.

## What Clears a Confirmation

- **Adding or deleting evidence** on a confirmed result clears the confirmation and returns the result to **Unreviewed**. The review revision increments so a stale review cannot silently confirm new evidence.
- **Adding, editing, or deleting notes** does not clear confirmation.
- Changing the result itself (recording a new result) creates a new attempt; the new attempt has its own review state.

## Attribution on Agent Evidence

Agent-authored results, notes, and evidence show both the client label and the acting Jira user:

- Format in the UI: `Executed by <client label as display name>` with **Awaiting approval** before confirmation (for example `Claude Code via Testream MCP as Jane Doe`), and `Approved by <display name> · <date>` after confirmation. Specs show provenance as `Jane Doe · Claude Code via Testream MCP`; assessments show `Assessed by Claude Code via Testream MCP`.
- The client label is composed as `<client name> via Testream MCP`; the fallback is `AI agent via Testream MCP`.
- The acting user comes from the Forge context and the Jira `/myself` display name.
- If the display name is missing, the label falls back to the client label only.

MCP read tools return the raw fields (`get-test-cycle` item `executedBy` and `reviewStatus`; evidence `uploadedBy`; `list-test-cycle-results` `executedBy`, `confirmedAt`, `confirmedBy`; `list-test-cycle-notes` `authorDisplayName`).

## How Review State Appears in Release Readiness

Unreviewed agent evidence can come from three paths:

1. The latest manual result recorded through MCP.
2. An MCP issue/behavior link, such as `attach-behaviors-to-issue`.
3. Linked automation evidence created or linked through MCP, such as `link-run-evidence-to-spec`.

All three are surfaced with the client label and acting Jira user.
On the release detail board, **Awaiting review** lists cycle review items from linked cycles and affected issue-scoped behaviors, with attribution such as `Recorded by OpenCode via Testream MCP as Jane Doe`, and states: `Unreviewed agent evidence still counts toward readiness; the release verdict is unchanged.` Cycle-only unreviewed results are listed on the Jira board from linked cycles; `get-release-readiness` reports cycle-only results only as a count under `cycleOnlyResults.agentUnreviewed`.

`get-release-readiness` returns `summary.agentUnreviewed`, `cycleOnlyResults.agentUnreviewed`, per-behavior review fields under `issueDetails`, and a bounded `unreviewedAgentResults` list (up to 20 issue-scoped items with `issueKey`, `behaviorTitle`, `manualStatus`, `clientLabel`, `executedBy`, `cycleName`, optional issue-link provenance fields, `total`, and `truncated`).

Confirming a manual result clears the manual review flag.
Issue links and automation links stay unreviewed; there is no confirm action for them in Jira or MCP. Confirming a manual result does not confirm them. Skipped results are still not evidence by themselves, regardless of review state.

## MCP Tools Used in the Review Loop

- `get-test-cycle` — full Gherkin, latest result, `reviewStatus`, `reviewRevision`, evidence metadata, latest note.
- `list-test-cycle-results` — all result attempts with review fields.
- `list-test-cycle-notes` — note history and author display names.
- `record-test-cycle-result` / `add-test-cycle-note` / `delete-test-cycle-note` — agent writes; results are unreviewed.
- `request-evidence-upload` — upload proof.
- `request-evidence-report` / `get-evidence-report` — generate and poll PDF evidence reports.
- `get-release-readiness` — see unreviewed agent evidence in release context.

See [Tools and Capability Groups](../mcp/tools) for full inputs and outputs.

## Related Pages

- [Test Cycles](./test-cycles)
- [Execute a Test Cycle and Manage Evidence](./test-cycle-execution)
- [Release Visibility](./release-visibility)
- [Browser Tool Setup](../mcp/browser-tool-setup)
- [Workflows and Prompts](../mcp/workflows)

## Next Steps

- Generate a report for the reviewed cycle in [Execute a Test Cycle and Manage Evidence](./test-cycle-execution).
- Review the release impact in [Release Visibility](./release-visibility).
