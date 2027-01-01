---
sidebar_position: 10
title: Execute a Test Cycle and Manage Evidence
description: Record manual results, add notes, upload evidence, inspect behavior details, and generate PDF evidence reports for a Test Cycle in Jira, including plan limits.
keywords:
  - execute test cycle jira
  - manual test evidence jira
  - test cycle notes jira
  - cycle evidence report pdf
---

# Execute a Test Cycle and Manage Evidence

Use the **Execute** tab of a Test Cycle to record results for each behavior, add notes and evidence, and generate PDF evidence reports. The cycle workspace is described in [Test Cycles](./test-cycles); confirming agent-executed evidence is covered in [Review Agent-Executed Results](./test-cycle-review).

## Open the Execute Tab

Open **BDD Library → Test cycles → cycle name**. The **Execute** tab is the default (`?mode=execute`). The workspace header shows the cycle name, state lozenge, breadcrumb `BDD Library › Test cycles › <cycle name>`, linked release, environment, and last updated time.

The metrics strip shows **Progress**, **Passed**, **Failed**, **Blocked**, **Skipped**, **Not run**, and **Needs review**. If agent-executed results are waiting for confirmation, a banner says `N agent-executed results are waiting for review. Confirm the proof to mark them reviewed.` with a link `Review evidence · N →`.

## Record a Result

The **Cycle behaviors (N)** section lists every behavior in the cycle. For each item:

- Select **Passed**, **Failed**, **Blocked**, or **Skipped**.
- The result is saved with the item's current `resultId` as `expectedResultId`; if the item had no result yet, the expected result is `null`.
- If a person or another agent recorded a result after you opened the page, the save fails with `The cycle item's result changed since it was read.` Reload the cycle and record again against the new result.
- Recording a new result appends a new attempt; it does not overwrite earlier results. The latest result drives progress, counts, and [release readiness](./release-visibility), and earlier notes and evidence stay visible on the cycle item.
- Completed and archived cycles reject new results, notes, evidence uploads, and adding behaviors. Completed cycles still allow metadata/state updates and item removal; archived cycles reject those too. Restoring an archived cycle means updating only `state` to `active`.

### What each item shows

- The behavior title (opens the **Behavior details** modal) and its **Draft** or **Ready** status.
- Folder path, linked issue keys, and authored date.
- **Open behavior ↗** and the **Behavior actions** menu with **Remove from cycle**.
- The latest result, or **No manual result yet**.
- For agent results, an approval strip: `Executed by <client> as <display name> → Awaiting approval` with **Review & confirm →**, or `Approved by <name> · <date>` after confirmation.
- **Show scenario** / **Hide scenario** for the Gherkin.
- **Proof & activity (N)** to open the notes and evidence panel.

![Cycle behaviors section showing result buttons and the first cycle item](/img/product/testream-test-cycle-execute-item.png)

### Behavior details modal

Selecting the behavior title opens **Behavior details**:

- A read-only view for reviewers, with **Close** and **Edit behavior** actions.
- Metadata cards for **Folder**, **Issue links**, and **Authored**.
- The **Gherkin** preview, or `No Gherkin recorded for this behavior.`
- **Latest result in this cycle**, or `No manual result yet.`

## Proof & Activity: Notes and Evidence

Select **Proof & activity (N)** on an item that has a result. The panel lists evidence files and notes in chronological order, and shows the count as `N file(s) · N note(s)`.

### Add a note

1. Select **Proof & activity**.
2. Type in **Add a note** (`Add a note or observation...`).
3. Select **Add note**.

Notes can be edited inline (**Edit note** → **Save** / **Cancel**) and deleted through the **Delete note** dialog. Deleting a note is permanent (`Permanent deletion`). Changing notes does **not** clear a confirmed result's review state.

### Upload evidence

1. Select **Attach files** and choose one file.
2. Wait for the upload to finish and confirm it appears with its file name and size.

Evidence appears as image thumbnails for images, or file icons with file name and `<Kind> · <N> KB` for other artifacts. Delete it with the item's delete icon, which opens a **Delete evidence** confirmation (`Permanent deletion`).

Evidence is attached to the item's **latest result**. You cannot add notes or evidence until a result is recorded (`Record a result before adding notes or evidence.`).

### Evidence limits

- Allowed types include PNG, JPEG, WebP, GIF, MP4, WebM, ZIP, GZ, HAR/JSON, XML, TXT, and LOG. The extension and content type must agree.
- Evidence kinds: `screenshot`, `video`, `network`, `console`, `report`, `other`.
- Per-file size limit by plan: Free 5 MiB, Starter 10 MiB, Pro 25 MiB, Enterprise 50 MiB, Organization 100 MiB.
- Evidence count per result by plan: Free 10, Starter 25, Pro 50, Enterprise 100, Organization 250.
- When the limit is exceeded, the UI reports the plan limit (`evidence_limit` / `evidence_too_large` from MCP).

### Upload evidence with MCP

When **Manual testing writes** is enabled, an AI client uploads evidence with a short-lived token:

1. `request-evidence-upload` with `cycleId`, `cycleItemId`, `resultId`, `fileName`, `contentType`, `sizeBytes`, and optional `kind`.
2. It returns `uploadUrl`, `uploadToken`, `requiredHeader: "X-Upload-Token"`, `formField: "file"`, and `expiresInSeconds`.
3. Upload the exact file bytes:

```bash
curl -sS -X POST "<uploadUrl>" \
  -H "X-Upload-Token: <uploadToken>" \
  -F "file=@<path>;type=<contentType>"
```

4. If the token expires or the metadata is wrong, request a new token with corrected metadata.

The uploaded file then appears in `get-test-cycle` (`evidenceCount` and `evidence[]`, newest up to 10) and in the cycle workspace.

## Evidence Reports (PDF)

Two evidence report actions exist:

- **Result evidence report** — `PDF roll-up of this result and its proof items.`
- **Cycle evidence report** — `PDF roll-up of every cycle result, proof item, and note.`

Generate a report, poll or refresh its status, then view it:

| Status | Meaning |
| --- | --- |
| **Queued** | Waiting to be generated |
| **Generating...** | In progress |
| **Ready** | Available through **View report** |
| **Stale** | The source data changed; use **Regenerate evidence report** |
| **Failed** | Generation failed; use **Retry** |
| **Retrying...** | A failed report is being retried |
| **Not available on your plan** | Report generation is not included in the current plan |
| **Queue full — try again later** | Too many reports are being generated |

Reports are generated asynchronously. The **View report** action opens the PDF from Jira. AI clients can request a report with `request-evidence-report` and poll it with `get-evidence-report`; MCP returns status and timestamps only, never a signed report URL. Generating a report does not confirm any result.

Plan limits: PDF reports are unavailable on the Free plan (`Upgrade to Generate` / `Not available on your plan`) and have a per-project in-flight report queue on paid plans. A report becomes **Stale** when cycle metadata (name, description, state, environment, linked release), issue links, result confirmation/review fields, assigned display name, sort order, behaviors, results, evidence, notes, behavior titles, Gherkin, or status change after generation.

## Related Pages

- [Test Cycles](./test-cycles) — create and organize cycles, states, release links.
- [Review Agent-Executed Results](./test-cycle-review) — confirm agent evidence in the **Review** tab.
- [Release Visibility](./release-visibility) — how cycle results count toward the release verdict.
- [Browser Tool Setup](../mcp/browser-tool-setup) — let an agent execute a manual item in a browser.
- [Tools and Capability Groups](../mcp/tools) — MCP tools for cycles, results, notes, evidence, and reports.

## Next Steps

- Review agent results in [Review Agent-Executed Results](./test-cycle-review).
- Link the cycle to a release and open the release board in [Release Visibility](./release-visibility).
