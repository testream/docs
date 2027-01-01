---
sidebar_position: 9
title: Test Cycles
description: Create lean manual test cycles from reusable BDD Library behaviors, execute results in Jira, and attach notes plus evidence to each behavior.
keywords:
  - test cycles jira
  - manual test cycles jira
  - bdd test cycles jira
  - manual execution jira
---

# Test Cycles

Use **Test Cycles** to execute reusable BDD Library behaviors as lean manual test runs inside Jira.

Test cycles are not a separate test-case authoring system. They are execution batches built from behaviors you already maintain in [BDD Library](./bdd-library).

![Test cycles list showing cycle names, linked releases, states, progress, and updated timestamps](/img/product/testream-test-cycles-list.png)

## What Test Cycles Are For

Use Test Cycles when your team wants to:

- Group behaviors for a release or milestone.
- Execute manual checks without rewriting acceptance criteria.
- Capture passed, failed, blocked, or skipped outcomes per behavior.
- Add notes and evidence to each executed result.
- Let an AI client execute an item, record an unreviewed result, and upload proof for a person to confirm.
- Track progress across a shared execution batch.

When a cycle is linked to a release, it becomes part of the broader release workflow for the Jira issues in that version.

## Create a Cycle

You can create a cycle in two ways.

### Create from selected behaviors

1. Open **BDD Library → Behaviors**.
2. Select one or more behaviors.
3. Choose **Create cycle from selection**.
4. Fill in the cycle details and save.

### Create from the Test cycles tab

1. Open **BDD Library → Test cycles**.
2. Select **New cycle**.
3. In the **New cycle** dialog (`Choose cycle details and the behaviors to run.`), enter:
   - **Cycle name**
   - **Release** (optional)
   - **Environment** (optional)
   - **Description** (optional)
   - **Behaviors** — optionally pick behaviors from the library in the same dialog.
4. Select **Save**.

Then open the cycle to review its items. You can add more behaviors later with **Add behaviors**.

An AI client can also create or update a cycle with `create-test-cycle`, `update-test-cycle`, `add-test-cycle-items`, and `delete-test-cycle-item` when **Manual testing writes** is enabled. See [Tools and Capability Groups](../mcp/tools).

## Cycle States

| State | Meaning |
| --- | --- |
| **Draft** | The cycle is being prepared |
| **Active** | The cycle is being executed |
| **Completed** | Execution is finished and the cycle is closed for edits |
| **Archived** | The cycle is closed and no longer active |

Completed and archived cycles cannot be modified through execution changes, notes, or evidence uploads. Evidence confirmation in the **Review** tab is still possible on completed or archived cycles.

## Filter and Find Cycles

The Test cycles tab supports:

- **Search cycles** by cycle name
- **Release** filter
- **State** filter (`All states`, `Draft`, `Active`, `Completed`, `Archived`)
- Paging for larger cycle lists

Each cycle row shows **Cycle**, **Release**, **State**, **Progress**, **Updated**, and **Actions** (edit, archive, or unarchive).

## Execute Cycle Behaviors

Open a cycle to enter the cycle workspace. The page title is the cycle name with a state lozenge, the breadcrumb is `BDD Library › Test cycles › <cycle name>`, and the subtitle shows the linked release (or **No linked release**), environment, and last updated time.

![Cycle detail view showing cycle metrics, linked release context, behavior rows, and result actions](/img/product/testream-test-cycle-details.png)

The metrics strip shows:

- **Progress**
- **Passed**
- **Failed**
- **Blocked**
- **Skipped**
- **Not run**
- **Needs review** (with a **Review** action when count > 0)

The workspace has two tabs: **Execute** and **Review** `<count>`. The URL reflects the mode (`?mode=review`) and selected item (`?item=<cycleItemId>`).

In **Execute**, each cycle behavior shows:

- **Passed**, **Failed**, **Blocked**, and **Skipped** result buttons
- **No manual result yet** when the item has no result
- **Show scenario** / **Hide scenario** for the Gherkin
- **Open behavior ↗**
- **Remove from cycle** from the item action menu
- **Proof & activity (N)**
- The approval strip: **Awaiting approval** with **Review & confirm →** for an unreviewed agent result, or **Approved by `<name>` · `<date>`** after confirmation

The cycle summary updates as results are recorded. If a behavior has not been executed yet, the cycle detail shows **No manual result yet**.

Recording a new result for an already executed behavior appends a new attempt instead of overwriting the earlier result. The latest result drives progress, counts, and [release readiness](./release-visibility), and the cycle item's earlier notes and evidence stay visible.

### Evidence actions and reports

Each cycle item and the cycle itself have evidence report actions:

- **Result evidence report** (`PDF roll-up of this result and its proof items.`)
- **Cycle evidence report** (`PDF roll-up of every cycle result, proof item, and note.`)
- Actions: **Generate evidence report**, **Regenerate evidence report**, **View report**, **Retry**
- Statuses: **Ready**, **Stale**, **Queued**, **Generating...**, **Failed**, **Retrying...**, **Not available on your plan**, **Queue full — try again later**

Reports open and download in Jira. AI clients request them with `request-evidence-report` and check them with `get-evidence-report`; MCP never returns a signed report URL.

## Agent-Executed Results and Review

An external AI client (Claude Code, OpenCode, Cursor, VS Code, or another MCP client) can execute a manual cycle item in a browser, record the result, and upload evidence. That flow needs the **Manual testing writes** group, which is off by default.

A result recorded through MCP appears as **Agent-executed · Unreviewed** with the client label and the acting Jira user, for example `Claude Code as Jane Doe`. Unreviewed agent evidence still counts in progress and release readiness and is flagged.

In the **Review** tab:

- **Review queue** lists agent-executed results waiting for confirmation.
- Each card shows the behavior, scenario, proof, and **Confirm evidence**.
- The caption says: `Confirms this result and the evidence shown. If evidence changes later, the result returns to Unreviewed.`
- **Next unreviewed →** moves through the queue; **Recently reviewed (N)** shows past confirmations.
- Confirmation records who confirmed it and when. A person confirms in Jira; there is no MCP confirm tool.
- Evidence uploaded to or deleted from a confirmed result clears the confirmation and returns the result to **Unreviewed**. Adding, editing, or deleting notes does not clear confirmation.

See [Browser Tool Setup](../mcp/browser-tool-setup) for setting up browse, Playwright MCP, or Chrome DevTools MCP, and [Workflows and Prompts](../mcp/workflows) for a copy-ready agent execution prompt.

## Add or Remove Behaviors

Cycles stay flexible while they are editable.

From cycle detail you can:

- Add more behaviors from the library (**Add behaviors**)
- Remove behaviors that no longer belong in the execution batch

This makes it easy to start with a small set and expand the cycle only when needed. Completed and archived cycles cannot be changed; `cycle_closed` is returned by MCP writes in that case.

## Notes and Evidence

After a behavior has a manual result, you can add supporting execution context in **Proof & activity**:

- Notes for what was tested, observed, or deferred (`Add a note`, placeholder `Add a note or observation...`)
- Uploaded evidence files (**Attach files** or the drop zone `Drop files to attach or browse`)
- Image thumbnails for visual proof
- File links and metadata for non-image artifacts
- Delete actions for notes and evidence

![Test cycle behavior details showing behavior status, notes, and uploaded manual evidence](/img/product/testream-test-cycle-behavior.png)

Notes and evidence attach to execution results, not to the cycle header. Earlier notes and evidence stay visible on the behavior after you record a new result, and new notes attach to the latest result.

AI clients can upload evidence with `request-evidence-upload` using a short-lived, single-use token and a local `curl` command. Allowed evidence kinds are `screenshot`, `video`, `network`, `console`, `report`, and `other`.

## Link Cycles to Releases

Cycles can be linked to Jira releases. When they are linked:

- They appear in release-level readiness workflows.
- They show up in **Releases → Open release** and in linked release evidence views.
- Their progress contributes context for release decision-making.
- A failed or blocked result in the cycle sets the release to **Action needed**, whether or not that behavior is mapped to an issue in the release.

Passed results count toward the release's evidence coverage only for behaviors mapped to an issue in that release. A skipped result is not evidence. Archiving a cycle keeps the evidence for behaviors mapped to release issues, and stops failed or blocked results on unmapped behaviors from holding the release. See [Release Visibility](./release-visibility#what-counts-toward-the-state) for the full rules.

## Best Practices

- Build cycles from reusable behaviors instead of rewriting scenarios.
- Keep each cycle narrow enough for one release, environment, or execution window.
- Review and confirm agent-executed evidence in the **Review** tab before using it for a release decision.
- Move cycles to **Completed** only when manual execution is finished.
- Archive cycles when they should no longer be actively managed.
- Attach evidence at the behavior result level so later reviewers can see what actually happened.
- Use environment names when the execution context matters.

## Related Features

- [BDD Library](./bdd-library)
- [Release Visibility](./release-visibility)
- [Test Run Details](./test-run-details)
- [Browser Tool Setup](../mcp/browser-tool-setup)
- [Testream MCP](../mcp/overview)

## Next Steps

- Create or refine reusable behaviors in [BDD Library](./bdd-library).
- Link a cycle to a release and review [release visibility](./release-visibility).
- Compare cycle execution with automated evidence in [Test Run Details](./test-run-details).
