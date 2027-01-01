---
sidebar_position: 8
title: BDD Library
description: Build a reusable library of BDD behaviors in Jira, author Gherkin with templates and step suggestions, organize folders, link issues, and track evidence badges.
keywords:
  - bdd library jira
  - reusable bdd behaviors jira
  - behavior library jira
  - gherkin library jira
---

# BDD Library

Use **BDD Library** to manage reusable behaviors in Jira instead of rewriting the same Gherkin across multiple issues, cycles, and releases.

Looking for the broader product overview first? Read [BDD Jira integration](https://testream.app/bdd-jira-integration).

![BDD Library Behaviors tab showing reusable behavior titles, authored status badges, folders, issue link counts, and evidence badges](/img/product/testream-bdd-library.png)

## What BDD Library Stores

BDD Library stores reusable **behaviors**. Each behavior includes:

- A title (up to 200 characters)
- One focused Gherkin scenario with Given, When, and Then steps (up to 30,000 characters)
- An authored status: **Draft** or **Ready**
- An optional folder
- Links to Jira issues that use the behavior
- Evidence badges that show whether the behavior already has automation, manual results, or uploaded evidence

## Behaviors Tab

The Behaviors tab is the default view. It has:

- **New Behavior** and **New Folder** actions in the page header.
- A folder panel headed **Folders**, with **All behaviors** at the top. Selecting a folder filters the table. Use **Rename folder** or **Delete folder** from a folder's action menu.
- A search box with the placeholder `Search behavior titles and Gherkin`.
- A selection bar that appears when you select rows: **Clear selection** and **Create cycle from selection**.
- A table with columns **Select**, **Behavior**, **Status**, **Folder**, **Issue links**, **Updated**, and **Actions**.

Status badges on each row:

- **Draft** or **Ready** — the authored status.
- **Automation** — automation evidence is linked.
- **Result** — a manual result exists in a Test Cycle.
- **Evidence** — manual evidence was uploaded.
- **Shared** — the behavior is linked to more than one issue.

## Create a Behavior

Select **New Behavior** to open the **New behavior** dialog. The subtitle is `Gherkin stays the source of truth — the composer only adds lines.`

![New behavior dialog with Title, Folder, Status, Gherkin Write/Preview tabs, Templates, Format, validation, and the Add a step composer](/img/product/testream-bdd-new-behavior-modal.png)

### Fields

| Field | What to do |
| --- | --- |
| **Title** | Enter a short behavior title (backend limit 200 characters). |
| **Folder** | Leave **Unfiled** or choose a folder. Folder paths are shown with `›` separators. |
| **Status** | Choose **Draft** (default) or **Ready**. Use **Ready** only when the behavior is stable enough to reuse. |

### Gherkin editor

- **Write** and **Preview** tabs switch between editing and the rendered scenario. If the editor is empty, Preview says `Nothing to preview yet. Write Gherkin or apply a template.`
- **Templates** inserts one of:
  - **Scenario** — `Scenario: New scenario` with Given, When, and Then lines.
  - **Scenario Outline + Examples** — a Scenario Outline with a `<value>` example table.
  - **Add @checkout tag** — prepends `@checkout` when it is not already present.
  - If text already exists, Testream asks `Replace the current Gherkin with the Scenario template?` (or `...with the Scenario Outline + Examples template?`) with **Replace** and **Keep current**.
- **Format** re-indents the Gherkin without rewriting step wording: `Given`, `When`, `Then`, `And`, and `But` lines get two spaces, table rows get four spaces, blank lines collapse, and docstring bodies are preserved.
- Live validation chips show the scenario count (`0 scenarios`, `1 scenario`, ...) and `Given`, `When`, `Then`. The helper says `One Scenario or Scenario Outline with at least one Given, When and Then step.` When valid, it shows `Looks good — one Scenario with Given, When and Then.`
- Validation errors include `Gherkin is required.`, `Start with one Scenario: line, e.g. Scenario: Guest can pay with saved card.`, `Keep exactly one Scenario: or Scenario Outline: line.`, and `Add at least one Given step to describe the starting context.` (with matching When/Then messages).
- **Save** is disabled until the title and Gherkin are non-empty. A duplicate scenario returns `A behavior item already exists for this Gherkin scenario.` with the conflicting item.

![Templates menu open in the New behavior dialog showing Scenario, Scenario Outline + Examples, and Add @checkout tag](/img/product/testream-bdd-new-behavior-templates.png)

### Step composer

The right rail is **+ Add a step**: `Pick a keyword and a step from your library, or write a new one. It appends a line without reformatting your Gherkin.`

- **Keyword**: `Given`, `When`, `Then`, `And`, or `But` (default `Then`).
- **Step from this library**: search (`Search saved steps...`) returns steps already used in other behaviors in this library, ranked by usage, with a `N uses` count.
- **Or write a new step**: write a new step (for example `the receipt is emailed to the guest`).
- **Line to add**: previews the exact line (`Then <text>`), then **Add step** appends it to the end of the step list without reformatting the rest of the Gherkin.

### Edit and delete behaviors

Open a behavior from its title or the **Edit behavior** action to change it. The **Delete behavior** dialog says `Permanent deletion` and explains: `A behavior referenced by a test cycle, issue link, or automation link cannot be deleted. Remove those references first.` There is no archive state for library behaviors.

## Organize With Folders

Use folders to group behaviors by area, team, release stream, or product workflow.

1. Select **New Folder**.
2. Enter the **Folder name** (up to 120 characters) and select **Save**.
3. Use a folder's action menu to **Rename folder** or **Delete folder**.

Only empty folders can be deleted (`Only empty folders can be deleted. Folders with child folders or behaviors must be cleared first.`). The Jira UI creates top-level folders; nested folders can be created through the API or MCP (`parentFolderId` on `save-behavior-folder`) and are shown as paths such as `Parent › Child`.

![New folder dialog with a Folder name field and Cancel and Save buttons](/img/product/testream-bdd-new-folder-modal.png)

## Reuse Behaviors Across Jira Issues

A single behavior can be linked to more than one Jira issue. In the issue's **Testream BDD Specs** panel, select **Link existing behavior** to search for unlinked behaviors and attach one or more at once. The **Link existing behaviors** dialog has a **Search behaviors** field and a **Link N behavior(s)** button.

This helps teams:

- Keep acceptance criteria consistent
- Avoid duplicating Gherkin
- Track shared evidence across related issues
- Review release coverage from one reusable behavior map

## Test Cycles Tab

The **Test cycles** tab in BDD Library lists manual Test Cycles linked to this Jira project. It has **New cycle**, a **Search cycles** field, **Release** and **State** filters (`All states`, `Draft`, `Active`, `Completed`, `Archived`), and a table with **Cycle**, **Release**, **State**, **Progress**, **Updated**, and **Actions** (edit, archive, unarchive).

See [Test Cycles](./test-cycles) for creating cycles, executing behaviors, and reviewing evidence.

## Create a Cycle From Selected Behaviors

1. In **BDD Library → Behaviors**, select one or more behaviors with the **Select** column.
2. In the selection bar, select **Create cycle from selection**.
3. Complete the **New cycle** dialog and save.
4. Testream opens the new cycle workspace.

## Work With BDD Library Through MCP

When a Jira site administrator turns on **Library writes** in **Settings → AI agents (MCP)**, an AI client can author the same library content:

- `list-behaviors` reads folders and behaviors (Gherkin preview is truncated at 1,500 characters; use `get-issue-spec` for full issue-level Gherkin).
- `save-behavior-folder` creates or renames a folder; `delete-behavior-folder` deletes an empty folder only.
- `save-behavior` creates or replaces a behavior (`title`, one Scenario with Given/When/Then, optional `folderId`, `status` draft/ready).
- `delete-behavior` deletes an unreferenced behavior only.

See [Tools and Capability Groups](../mcp/tools) for the full contract.

## How BDD Library Drives Release Readiness

BDD Library is the reusable behavior layer behind [Test Cycles](./test-cycles) and [Release Visibility](./release-visibility):

1. Write a behavior once in **BDD Library** and mark it **Ready** when it is stable.
2. Link the behavior to the Jira issues it covers, either from the issue's **BDD Specs** panel or through MCP.
3. Include the behavior in a **Test Cycle** linked to a Jira release, either directly or from **Create cycle from selection**.
4. Execute the behavior and capture notes and evidence.
5. Open **Releases → Open release** to review the release's readiness, evidence mix, issue coverage gaps, linked cycles, and unreviewed agent evidence before the release review.

Because coverage is computed from behaviors mapped to the release's Jira issues, keeping the library clean and linking behaviors to the right issues directly improves the quality of the release view.

## Best Practices

- Keep each behavior small enough to be executed and reviewed independently.
- Prefer business-readable scenario titles over implementation details.
- Use **Ready** only after the behavior is stable enough to reuse.
- Prefer exact step wording — the library ranks saved steps by usage and reuses them across behaviors.
- Use folders only when they make retrieval easier for the team.
- Reuse existing behaviors instead of cloning similar scenarios.

## Related Features

- [BDD Specs](./bdd-gherkin-specs)
- [BDD Coverage Agent](./bdd-coverage-agent)
- [Test Cycles](./test-cycles)
- [Release Visibility](./release-visibility)
- [Use Testream in Jira](../jira-integration/usage)

## Next Steps

- Create a reusable set of behaviors, then [build a test cycle](./test-cycles).
- Link those behaviors to release work and review [release visibility](./release-visibility).
- Review [BDD Jira integration](https://testream.app/bdd-jira-integration) for the broader workflow overview.
- Read [Tools and Capability Groups](../mcp/tools) to let an AI client manage the library.
