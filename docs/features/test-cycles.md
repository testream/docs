---
sidebar_position: 9
title: Test Cycles
description: Create lean manual Test Cycles from reusable BDD Library behaviors, link them to Jira releases, and ship with tracked, evidence-backed confidence in Jira.
keywords:
  - test cycles jira
  - manual test cycles jira
  - bdd test cycles jira
  - manual execution jira
---

# Test Cycles

Use **Test Cycles** to execute reusable BDD Library behaviors as lean manual test runs inside Jira. A Test Cycle is an execution batch of behaviors linked to a release or milestone, with per-behavior results, notes, evidence, and review state.

Test cycles are not a separate test-case authoring system. They are built from the behaviors you already maintain in [BDD Library](./bdd-library), so the same expected behavior drives issue coverage, manual execution, and release readiness.

![Test cycles list showing cycle names, linked releases, states, progress, and updated timestamps](/img/product/testream-test-cycles-list.png)

## Why Test Cycles Matter for Releases

BDD Library and Test Cycles together let a team manage releases from expected behavior instead of a spreadsheet:

1. **Describe behavior once** in [BDD Library](./bdd-library) and mark it **Ready** when it is stable.
2. **Map behavior to issues** through the Jira **BDD Specs** panel (or MCP).
3. **Batch behaviors into a Test Cycle** that is linked to the Jira release you are validating.
4. **Execute** each behavior, recording **Passed**, **Failed**, **Blocked**, or **Skipped**, with notes and evidence.
5. **Review and confirm** agent-executed evidence in the cycle's **Review** tab.
6. **Open the release** in **Releases → Open release** to see readiness, evidence mix, issue coverage gaps, linked cycles, and unreviewed agent evidence before the release review.

A few rules make the release view trustworthy:

- Only the **latest result per behavior** drives progress and release readiness.
- **Skipped is not evidence.** A behavior whose latest manual result is skipped counts as having no evidence only when it also has no linked automation evidence. Failed or blocked results in a linked cycle still count.
- **Passed results count toward release evidence coverage only for behaviors mapped to a release issue.**
- **Failed or blocked results in a cycle linked to the release always count** toward the release verdict, even when that behavior is not mapped to a release issue.
- **Archiving a cycle** keeps evidence for behaviors mapped to release issues and stops failed or blocked results on unmapped behaviors from holding the release.
- **Unreviewed agent evidence counts and is flagged.** Confirming it in Jira is a review of the evidence, not a change to the verdict.

See [Release Visibility](./release-visibility) for the full release rules and verdict states.

## Create a Cycle

You can create a cycle in two ways.

### Create from selected behaviors

1. Open **BDD Library → Behaviors**.
2. Select one or more behaviors.
3. Choose **Create cycle from selection**.
4. Complete the **New cycle** dialog and save.

### Create from the Test cycles tab

1. Open **BDD Library → Test cycles**.
2. Select **New cycle**.
3. In the **New cycle** dialog (`Choose cycle details and the behaviors to run.`), fill in:
   - **Cycle name** (required, up to 200 characters)
   - **Release** (optional, defaults to `No linked release`)
   - **Environment** (optional, up to 120 characters)
   - **Description** (optional)
   - **Behaviors** — optionally pick behaviors from the library now, or leave it empty and add them later
4. Select **Save**.

![New cycle dialog with cycle details and the Behaviors picker](/img/product/testream-test-cycle-new-modal.png)

The dialog creates the cycle in **Draft** state and opens its workspace. In the picker you can filter by folder, search behaviors, expand scenario details (`Show details`), and select behaviors. The test cycle starts with the selected behaviors or starts empty if none are selected.

## Cycle States

| State | Meaning |
| --- | --- |
| **Draft** | The cycle is being prepared |
| **Active** | The cycle is being executed |
| **Completed** | Execution is finished and the cycle is read-only for execution changes |
| **Archived** | The cycle is closed and no longer active |

Draft and Active cycles can still be edited and executed. Completed and archived cycles reject new results, notes, and evidence uploads; completed cycles still allow metadata/state updates and item removal, while archived cycles reject those too. Evidence review and confirmation in the **Review** tab stay available for completed and archived cycles.

Use **Cycle actions → Edit cycle** to change the name, release, environment, description, or state (Draft, Active, Completed). **Archive cycle** / **Unarchive cycle** is a separate action. MCP `update-test-cycle` can also set `state` to `draft`, `active`, `completed`, or `archived`; restoring an archived cycle means updating only `state` to `active`.

## Find and Filter Cycles

The **Test cycles** tab supports:

- **Search cycles** by name
- **Release** filter (`All releases` or a Jira version)
- **State** filter (`All states`, `Draft`, `Active`, `Completed`, `Archived`)
- Paging for larger cycle lists (25 per page)

Each row shows **Cycle**, **Release**, **State**, **Progress** (`N% (N behaviors)`), **Updated**, and **Actions**.

## Cycle Workspace

Open a cycle to enter its workspace. The page title is the cycle name with a state lozenge, the breadcrumb is `BDD Library › Test cycles › <cycle name>`, and the subtitle shows the linked release (or **No linked release**), environment, and last updated time.

![Cycle detail view showing metrics, linked release context, Execute/Review tabs, and cycle behaviors](/img/product/testream-test-cycle-details.png)

The metrics strip shows **Progress**, **Passed**, **Failed**, **Blocked**, **Skipped**, **Not run**, and **Needs review** (with a **Review** action when there are unreviewed agent results). The workspace has two tabs:

- **Execute** — record results, add notes and evidence, and upload proofs. See [Execute a Test Cycle and Manage Evidence](./test-cycle-execution).
- **Review** — confirm agent-executed results and their evidence. See [Review Agent-Executed Results](./test-cycle-review).

Above the tabs is the **Cycle evidence report** action, which generates a PDF roll-up of every cycle result, proof item, and note. The report opens and downloads in Jira.

The **Cycle actions** menu has **Edit cycle** and **Archive cycle**. Archived cycles show an **Unarchive cycle** button instead.

## Add or Remove Behaviors

From the cycle workspace, select **Add behaviors** to add more library behaviors. Use a behavior's action menu (**Behavior actions**) to select **Remove from cycle**; this removes the item from the cycle without deleting the behavior from the library.

## Link Cycles to Releases

The **Release** field on the cycle editor links a cycle to a Jira release. Linked cycles:

- Appear in **Releases → Open release** under **Linked cycles**
- Contribute manual pass/fail/blocked/skipped evidence to the release readiness calculation
- Show up in the Release Visibility board and in `get-release-readiness` through MCP

There is no separate "Release Visibility" item in the top navigation; open **Releases**, then **Open release →** for a version.

## Work With Test Cycles Through MCP

When a Jira site administrator turns on **Manual testing writes** in **Settings → AI agents (MCP)**, an AI client can use:

- `list-test-cycles`, `get-test-cycle`, `list-test-cycle-results`, `list-test-cycle-notes` to read cycles and their history.
- `create-test-cycle`, `update-test-cycle`, `add-test-cycle-items`, `delete-test-cycle-item` to author the cycle and its items.
- `record-test-cycle-result`, `add-test-cycle-note`, `delete-test-cycle-note` to record results and notes.
- `request-evidence-upload` to upload proof from the tester's machine.
- `request-evidence-report` and `get-evidence-report` to generate and poll a manual evidence report. Reading status with `get-evidence-report` needs only the default-on Read tools group.

See [Tools and Capability Groups](../mcp/tools) and [Workflows and Prompts](../mcp/workflows) for the exact contracts and prompts.

## Best Practices

- Build cycles from reusable behaviors instead of rewriting scenarios.
- Keep each cycle narrow enough for one release, environment, or execution window.
- Link the cycle to the release you are validating as early as possible.
- Record a result before adding notes or evidence; notes and evidence attach to the latest result.
- Review and confirm agent-executed evidence in the **Review** tab before using it for a release decision.
- Move cycles to **Completed** only when manual execution is finished, and archive cycles that should no longer be actively managed.
- Use environment names when the execution context matters.

## Related Features

- [BDD Library](./bdd-library)
- [Execute a Test Cycle and Manage Evidence](./test-cycle-execution)
- [Review Agent-Executed Results](./test-cycle-review)
- [Release Visibility](./release-visibility)
- [Release Management](./release-management)
- [Test Run Details](./test-run-details)
- [Browser Tool Setup](../mcp/browser-tool-setup)
- [Testream MCP](../mcp/overview)

## Next Steps

- Create or refine reusable behaviors in [BDD Library](./bdd-library).
- Execute items and attach proof in [Execute a Test Cycle and Manage Evidence](./test-cycle-execution).
- Confirm agent evidence in [Review Agent-Executed Results](./test-cycle-review).
- Link a cycle to a release and review [Release Visibility](./release-visibility).
