---
title: Testream MCP & AI Documentation Section Implementation Plan
description: Implementation plan for the new MCP & AI documentation section, screenshots, and docs site wiring.
unlisted: true
---

# Testream MCP & AI Documentation Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a new five-page **MCP & AI Agents** documentation category under Start Here to `docs.testream.app`, with fresh MCP Settings screenshots and real FORGE-APP / BACKEND-API run examples.

**Architecture:** Content lives as Docusaurus Markdown pages under `docs/mcp/`, wired into a new sidebar category under Start Here. New product screenshots go in `static/img/product/`. Existing pages, `static/llms.txt`, and sitemap configuration are updated to link and expose the new section. Only shipped capabilities (14 read tools and 4 issue-write tools) are documented; Run writes and Manual testing writes are described as reserved placeholder groups.

**Tech Stack:** Docusaurus v3, TypeScript config, Markdown/MDX, existing `ProductScreenshot`-style image/caption conventions, Jira/Forge DEV or PROD UI for screenshots.

**Spec:** `docs/superpowers/specs/2026-12-21-mcp-docs-design.md`

## Global Constraints

- Repository: `/Users/hasanturan/Desktop/Projects/docs`; work stays on branch `docs/mcp-section`.
- Docusaurus config has `onBrokenLinks: 'throw'` and `onBrokenMarkdownLinks: 'throw'`; every task must leave `npm run build` passing.
- New category label is exactly `MCP & AI Agents`, nested under **Start Here**; pages live at `docs/mcp/overview.md`, `connect-ai-client.md`, `tools.md`, `use-cases.md`, `workflows.md` with sidebar ids `mcp/overview`, `mcp/connect-ai-client`, `mcp/tools`, `mcp/use-cases`, `mcp/workflows`.
- Every new page has frontmatter: `sidebar_position`, `title`, `description`, `keywords`.
- Document only shipped capabilities: 14 read tools (`list-jira-projects`, `list-testream-projects`, `list-releases`, `get-setup-guide`, `verify-setup`, `list-runs`, `get-run`, `list-test-results`, `get-quality-trends`, `list-behaviors`, `list-test-cycles`, `get-test-cycle`, `get-issue-quality`, `get-release-readiness`) and 4 issue-write tools (`save-issue-spec`, `update-issue-spec`, `start-coverage-assessment`, `submit-coverage-assessment`).
- `Run writes` and `Manual testing writes` are reserved capability groups with no tools yet; never present them or future write layers as available.
- Use production tool names (unsuffixed). Never add development/staging suffix details to public prose.
- Client snippets must match `apps/forge/src/components/McpConnectCard.tsx`: Claude Code command, OpenCode v2 `mcp.servers.testream` (`type: "remote"`, no `enabled`), Cursor `mcpServers.testream` (`type: "http"`), VS Code `servers.testream` (`type: "http"`), generic remote HTTP. Use placeholder `<MCP_URL_FROM_SETTINGS>`, never a hard-coded URL.
- Real examples: `FORGE-APP` passed run, 835 tests total; `BACKEND-API` failed run, 1196 tests total. Do not put internal Jira ticket keys (`KAN-137` etc.) in public page prose or captions. Verify totals against live runs before publishing.
- Screenshots: prefer PROD when latest main is deployed; otherwise DEV on `testream.atlassian.net`, Jira project `KAN`. Use default readiness Read tools **On**, Issue writes **Off** unless an Issue-writes capture intentionally shows it on.
- Redaction: no API keys, credentials, internal admin URLs, personal names/emails, or unrelated ticket details in screenshots or prose. Mask the MCP URL host/path if it exposes environment-specific deployment details. Real project key and run names (`FORGE-APP`, `BACKEND-API`) are allowed.
- Match existing tone: practical, outcomes-first, numbered steps, tables, `:::info`/`:::tip`/`:::warning` callouts, "What ... does not do", "Next steps".
- No merge, deploy, or docs publishing without explicit approval.

## Review Focus

- **Broken internal links or missing images** — a reader clicking any MCP page or image gets a 404; every task runs `npm run build`, and final verification checks all five `build/mcp/*.html` files and image existence.
- **Tool names or capability claims drift from the shipped app** — readers see a non-existent tool, a missing tool, or run/manual writes described as usable; Task 2 checks all 14 read and 4 issue-write names and the reserved-groups wording; Task 4 checks prompts only ask for data tools actually return.
- **Prompts promising unavailable detail** — workflow prompts ask for added/removed test names, new-failure classification, or detailed evidence gaps that `get-run`/`get-issue-quality` do not return; Tasks 3 and 4 pin the exact narrowed prompt wording.
- **Screenshot content or quality problems** — captures are illegible, cropped wrong, missing, or show personal/secret/internal data; Task 1 verifies saved dimensions and checks redaction before commit.
- **Internal process docs leaking into public sitemap** — `docs/superpowers/specs/2026-12-21-mcp-docs-design.md` and the plan appear in public sitemap; Task 7 changes sitemap filtering to ignore all `/superpowers/` and verifies `build/sitemap.xml` contains `/mcp/` pages but no `/superpowers/` URLs.

---

### Task 1: Capture new visual assets

**Files:**
- Create: `static/img/product/testream-mcp-connect-card.png`
- Create: `static/img/product/testream-mcp-connect-expanded.png`
- Create: `static/img/product/testream-mcp-run-summary.png`
- Create (preferred): `static/img/product/testream-mcp-issue-write.png`

**Interfaces:**
- Produces: four image files referenced by Tasks 2–6 under `/img/product/...`.
- Fallback: if no suitable MCP-written spec/assessment exists in DEV, skip `testream-mcp-issue-write.png` and use `/img/product/testream-bdd-specs.png` with the caption specified in Tasks 3/4/5.

- [ ] **Step 1: Decide capture site and open Settings**

Use the deployed production app if it shows the foldable **Connect an AI client** card; otherwise use DEV on `testream.atlassian.net`.

Open Jira project `KAN` → **Apps → Testream → Settings** (production app URL path uses env id `c44d0100-60bd-42e5-b4f0-9232e41ecf4c`; DEV uses `dc931052-fd64-4c20-95ec-a3e241384e50`, app id `3cc40cdd-3d74-4f88-b362-89846378b033`). Wait for `AI agent access (MCP)` and `Connect an AI client` to be visible. Confirm readiness shows `Read tools: On` and `Issue writes: Off` (if the site has different current state, record the state used for captions and do not toggle admin settings without permission).

- [ ] **Step 2: Capture Settings / connect card**

If the card is expanded, click **Hide setup details** so the collapsed state shows Readiness. Screenshot the `AI agent access (MCP)` section including the tool-group panel and card header/readiness, with `tools.browse.screenshot({ tab, selector or clip, path: "/Users/hasanturan/Desktop/Projects/docs/static/img/product/testream-mcp-connect-card.png" })`. Check the image is legible and contains no personal names/secrets.

- [ ] **Step 3: Capture expanded Connect an AI client card**

Click **Show setup details**. Select the **Claude Code** or **OpenCode** snippet tab so Step 1 server URL and Step 2 client snippet are visible. Before saving, mask the MCP URL host/path if it exposes internal deployment details (e.g., cover that code line in the page only for the screenshot, or crop it out). Save to `static/img/product/testream-mcp-connect-expanded.png`. Restore any page-only masking after capture.

- [ ] **Step 4: Capture real linked run summary**

Open a Jira issue carrying a linked `FORGE-APP` or `BACKEND-API` run (`KAN-137`, `KAN-144`, or `KAN-146` on `testream.atlassian.net`). Confirm the linked Testream run summary is visible and the totals match the examples (FORGE-APP 835 total, BACKEND-API 1196 total). Mask any personal names/emails; capture the Testream run summary/issue panel area to `static/img/product/testream-mcp-run-summary.png`.

- [ ] **Step 5: Capture MCP issue-write attribution if available**

On DEV, open a Jira issue whose Testream panel shows an MCP-written draft spec or assessment with a client attribution label (for example an existing OpenCode-written spec/assessment, `"Claude Code via Testream MCP"`, or `"AI agent via Testream MCP"`) and the human review controls. Mask personal names/emails; capture the panel to `static/img/product/testream-mcp-issue-write.png`.

If no suitable MCP-written state exists after checking, do not fake one; record the fallback decision and keep `/img/product/testream-bdd-specs.png` for Tasks 3/4/5 captions.

- [ ] **Step 6: Verify image files**

Run:

```bash
cd /Users/hasanturan/Desktop/Projects/docs
for f in static/img/product/testream-mcp-connect-card.png static/img/product/testream-mcp-connect-expanded.png static/img/product/testream-mcp-run-summary.png; do test -s "$f" && sips -g pixelWidth -g pixelHeight "$f"; done
test -s static/img/product/testream-mcp-issue-write.png && sips -g pixelWidth -g pixelHeight static/img/product/testream-mcp-issue-write.png || echo "issue-write fallback"
```

Expected: every required file exists, is non-empty, has sensible dimensions (roughly 1200–1800px wide or cropped section), and no unintended sensitive content is visible.

- [ ] **Step 7: Commit**

```bash
git add static/img/product/testream-mcp-*.png
git commit -m "docs: add MCP screenshots for AI documentation"
```

If no new `testream-mcp-issue-write.png` was created, commit the other three images.

---

### Task 2: Write Tools and Capability Groups page

**Files:**
- Create: `docs/mcp/tools.md`

**Interfaces:**
- Produces: route `/mcp/tools`, sidebar id `mcp/tools`, frontmatter title `Tools and Capability Groups`.
- Consumes: `/img/product/testream-mcp-connect-card.png`.

- [ ] **Step 1: Create the page with exact frontmatter**

```markdown
---
sidebar_position: 3
title: Tools and Capability Groups
description: Understand Testream MCP tool groups, the 14 read tools, the 4 issue-write tools, and how Jira permissions and site admin switches limit what an AI client can do.
keywords:
  - testream mcp tools
  - jira mcp tool groups
  - mcp read tools
  - mcp issue writes
---
```

- [ ] **Step 2: Write the page body**

Include these sections in order:

1. Intro: two-layer access model — the connected Jira user's permissions apply, and Jira site admins control site-wide tool groups. Note **Everyone in the project can connect an AI client; only a Jira site administrator changes tool groups.**
2. `## Capability Groups` table with exact rows:
   - **Read tools** — On by default. Read test runs, results, quality trends, behaviors, test cycles, issue quality, and release readiness; users see only what they can already see in Jira.
   - **Issue writes** — Off by default. Save/update draft BDD specs and start/submit coverage assessments; admin enables it, and a person still reviews every assessment.
   - **Run writes** — Reserved; no tools use this group yet.
   - **Manual testing writes** — Reserved; no tools use this group yet.
   Include screenshot `/img/product/testream-mcp-connect-card.png` with alt text describing Settings AI agent access and the Connect an AI client card.
3. `## Read Tools` table with these exact 14 tool names and plain-language purposes:
   - `list-jira-projects` — Find Jira projects the connected user can browse and see which have a Testream project connected.
   - `list-testream-projects` — List Testream projects connected to a Jira project.
   - `list-releases` — List a Jira project's releases.
   - `get-setup-guide` — Get reporter, install, CI, and checklist guidance for a test framework.
   - `verify-setup` — Check whether a run has arrived for a Testream project.
   - `list-runs` — List recent Testream runs for a project.
   - `get-run` — Get one run's counts, failed-test preview, comparison summary counts, and Jira link.
   - `list-test-results` — List test results in a run, defaulting to failed results.
   - `get-quality-trends` — Read pass-rate trends, suite size, and the flakiest tests for a date range.
   - `list-behaviors` — Search a Jira project's BDD behavior library.
   - `list-test-cycles` — List a Jira project's manual test cycles.
   - `get-test-cycle` — Get one cycle's progress and behaviors.
   - `get-issue-quality` — Review an issue's specs, coverage verdicts, freshness, evidence counts, and linked runs.
   - `get-release-readiness` — Read a release's backend verdict, reason codes, evidence coverage, issue gaps, and linked cycles.
4. `## Issue Write Tools` table with exact names:
   - `save-issue-spec` — Save a draft Gherkin spec on a Jira issue.
   - `update-issue-spec` — Update a saved spec (or fork a shared spec for one issue); saved as draft.
   - `start-coverage-assessment` — Start a coverage assessment from the saved Gherkin and frozen evidence candidates.
   - `submit-coverage-assessment` — Submit structured clause analysis; stored as not reviewed.
   Add bullets: specs are always saved as `draft`; a person still marks specs ready; approve/reject is never a tool; evidence linking is not a tool; Issue writes is off by default.
5. `## Admin Controls and Human Review`: site admin toggles are site-wide; the MCP server and readiness states are shown in **AI agent access (MCP)**; AI-written specs/assessments carry a client label such as `Claude Code via Testream MCP`; Jira permissions apply to every call; people still approve/reject assessments in Jira.
6. `## Next Steps` with links only to existing site pages for now: `/features/test-run-details`, `/features/release-visibility`, `/features/bdd-gherkin-specs`. (Task 7 adds links to the other MCP pages.)

- [ ] **Step 3: Verify tool coverage and build**

Run:

```bash
cd /Users/hasanturan/Desktop/Projects/docs
for t in list-jira-projects list-testream-projects list-releases get-setup-guide verify-setup list-runs get-run list-test-results get-quality-trends list-behaviors list-test-cycles get-test-cycle get-issue-quality get-release-readiness save-issue-spec update-issue-spec start-coverage-assessment submit-coverage-assessment; do grep -q "\`$t\`" docs/mcp/tools.md || { echo "missing $t"; exit 1; }; done
grep -qi "no tools use this group yet" docs/mcp/tools.md
npm run build
test -f build/mcp/tools.html
```

Expected: all tool-name checks pass, reserved-group wording exists, build exits 0, `build/mcp/tools.html` exists.

- [ ] **Step 4: Commit**

```bash
git add docs/mcp/tools.md
git commit -m "docs: add MCP tools and capability groups page"
```

---

### Task 3: Write Use Cases page

**Files:**
- Create: `docs/mcp/use-cases.md`

**Interfaces:**
- Produces: route `/mcp/use-cases`, sidebar id `mcp/use-cases`, title `Use Cases`.
- Consumes: `/mcp/tools`, existing product screenshots, new `/img/product/testream-mcp-run-summary.png`.

- [ ] **Step 1: Create the page with frontmatter**

```markdown
---
sidebar_position: 4
title: Use Cases
description: See how developers, QA leads, reviewers, and product teams use Testream MCP to triage failures, review release readiness, check BDD evidence, and inspect quality trends in Jira.
keywords:
  - testream mcp use cases
  - ai test triage jira
  - release readiness ai jira
  - qa ai assistant jira
---
```

- [ ] **Step 2: Write the page body**

Include:
1. Intro: Testream serves the whole team; pick the role/situation closest to your work.
2. Top decision table: `| If you are... | You want to... | Start with |` linking to the section anchors below.
3. Sections, each with **Situation**, **What to ask**, **Tools used**, **Where to verify in Jira**, and a relative link to `/mcp/tools` (and existing feature pages; links to Workflows added in Task 7):
   - **Developer — triage a failed CI run**: use the real `BACKEND-API` failed run as example. Tools `list-runs`, `get-run`, `list-test-results`, `get-quality-trends`. State that `get-run` returns counts, a failed-test preview, and comparison summary counts/baseline metadata; detailed added/removed test names are in Jira's Test Suite Changes view. Verify in `/features/test-run-details`, `/features/failure-inspection`, `/features/test-suite-changes`.
   - **QA or test lead — review release readiness**: tools `list-releases`, `get-release-readiness`, `list-test-cycles`, `get-test-cycle`; readiness returns verdict, reason codes, evidence coverage, issue buckets/gaps, active cycle count, linked cycles. Verify in `/features/release-visibility` and `/features/test-cycles`.
   - **Reviewer or product — check issue quality and BDD evidence**: tools `get-issue-quality`, `list-behaviors`; explain it returns specs, coverage verdict/confidence/staleness/reviewer decision/assessor label, evidence counts, and linked runs, not a detailed evidence/gap list. Verify in `/features/bdd-gherkin-specs` and `/features/bdd-coverage-agent`.
   - **Team — monitor quality trends and suite changes**: tools `get-quality-trends`, `list-runs`, `get-run`; verify in `/features/trends-analytics` and `/features/test-suite-changes`.
   - **Reviewer or product — draft or update a BDD spec (Issue writes enabled)**: note feature is off by default and admin-enabled; tools `get-issue-quality`, `save-issue-spec`/`update-issue-spec`, optionally `start-coverage-assessment`/`submit-coverage-assessment`; people still review assessments and mark specs ready; verify in `/features/bdd-gherkin-specs` and `/features/bdd-coverage-agent`.
4. Images: `/img/product/testream-mcp-run-summary.png` (real linked run summary; mask as captured), `/img/product/testream-release-visibility.png`, and `/img/product/testream-bdd-specs.png` (or `/img/product/testream-mcp-issue-write.png` if Task 1 captured it). If using the Rovo screenshot, caption: `Equivalent Jira issue surface. MCP-written content shows the AI client label instead of Rovo.`
5. `## Next Steps` linking to `/mcp/tools` and existing feature pages only for now.

- [ ] **Step 3: Build and verify**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
npm run build
test -f build/mcp/use-cases.html
```

Expected: build exits 0 and page exists.

- [ ] **Step 4: Commit**

```bash
git add docs/mcp/use-cases.md
git commit -m "docs: add MCP use cases page"
```

---

### Task 4: Write Workflows and Prompts page

**Files:**
- Create: `docs/mcp/workflows.md`

**Interfaces:**
- Produces: route `/mcp/workflows`, sidebar id `mcp/workflows`, title `Workflows and Prompts`.
- Consumes: `/mcp/tools`, `/mcp/use-cases`, new run/issue-write screenshots, existing product screenshots.

- [ ] **Step 1: Create the page with frontmatter**

```markdown
---
sidebar_position: 5
title: Workflows and Prompts
description: Copy-ready prompts and expected tool flows for Testream MCP using real FORGE-APP and BACKEND-API runs: triage failures, check release readiness, review issue quality, and draft specs.
keywords:
  - testream mcp prompts
  - jira mcp workflow
  - ai test triage prompt
  - testream ai client examples
---
```

- [ ] **Step 2: Write the page body with accurate workflow prompts**

Start with intro note: examples use real Testream runs from a sample Jira project (`FORGE-APP` passed, 835 tests; `BACKEND-API` failed, 1196 tests); replace project/run names with your own; confirm totals live before publishing if runs changed; AI clients choose tools themselves, verify in Jira.

Include four `##` workflow sections:

1. **Triage a failed run (`BACKEND-API`)**
   - Prompt: `Find the latest BACKEND-API run in project <PROJECT_KEY> and summarize the run totals, the failed tests shown, and the comparison summary (tests added and removed versus baseline). Then list the failing test results if I need more detail.`
   - Expected flow: resolve project → `list-runs` → `get-run` → `list-test-results` for more failure detail. State clearly `get-run` returns counts, failed-test preview, and comparison counts/baseline metadata—not added/removed test names or a new-failure classification; direct detailed suite-change inspection to Jira's Test Suite Changes view.
   - Verify in Jira: `/features/test-run-details`, `/features/failure-inspection`, `/features/test-suite-changes`. Image `/img/product/testream-run-details-overview.png` and/or `/img/product/testream-mcp-run-summary.png`.
2. **Review release readiness**
   - Prompt: `Check release readiness for release <release name> in project <PROJECT_KEY>. Summarize the verdict, reason codes, evidence coverage, linked cycles, and which issues or gaps still need attention.`
   - Expected flow: `list-releases` → `get-release-readiness` → `list-test-cycles`/`get-test-cycle` as needed. Mention readiness returns backend verdict, reason codes, evidence coverage, issue buckets/gaps, active cycle count, linked cycles.
   - Verify in Jira: `/features/release-visibility`; image `/img/product/testream-release-visibility.png`.
3. **Check issue quality and BDD evidence**
   - Prompt: `Review the Testream quality for issue <KEY>: list its specs, each spec's latest coverage verdict, freshness, reviewer decision, assessor label, evidence count, and linked runs.`
   - Expected flow: `get-issue-quality` (and `list-behaviors` if needed). State it returns specs, coverage verdict/staleness/reviewer decision/evidence counts/linked runs—not a detailed evidence/gap list; direct detailed inspection to Jira issue panel and BDD views.
   - Verify in Jira: `/features/bdd-gherkin-specs`, `/features/bdd-coverage-agent`; image `/img/product/testream-bdd-specs.png` or fresh MCP issue-write screenshot.
4. **Draft/save a BDD spec and run a coverage assessment (Issue writes enabled)**
   - Prerequisite callout `:::warning`: a Jira site administrator must enable **Issue writes**; off by default; connected user needs **Edit issues** or **Administer projects** permission; Testream MCP does not read Jira issue descriptions, so the prompt must include acceptance criteria; a person still reviews the assessment in Jira.
   - Prompt: `Review issue <KEY> and write a draft Gherkin spec covering these acceptance criteria: <paste acceptance criteria>. Save it as a draft, then start a coverage assessment if linked evidence exists.`
   - Expected flow: `get-issue-quality` → `save-issue-spec` or `update-issue-spec` → `start-coverage-assessment` → `submit-coverage-assessment` if the agent proceeds. Bullets: saved as draft; assessment stored as not reviewed; approve/reject is never a tool; no evidence link tool; label shows client name such as `Claude Code via Testream MCP`; if start returns `no_evidence`, link runs first or explain why it cannot start.
   - Verify in Jira: issue panel review controls/spec status; image `/img/product/testream-mcp-issue-write.png` if captured, else `/img/product/testream-bdd-specs.png` with caption from Task 3.
5. Add `:::warning Before you rely on an answer` callout: verify against Jira; use tool groups to limit scope; AI clients can make mistakes. Add `## Next Steps` linking to `/mcp/tools` and `/mcp/use-cases` for now (Task 7 adds Overview/Connect links).

- [ ] **Step 3: Verify prompts and build**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
! grep -qi "new failure" docs/mcp/workflows.md
grep -q "get-issue-quality" docs/mcp/workflows.md
grep -q "list-test-results" docs/mcp/workflows.md
npm run build
test -f build/mcp/workflows.html
```

Expected: banned unavailable-data phrase is absent, required tools/sequence present, build exits 0, page exists.

- [ ] **Step 4: Commit**

```bash
git add docs/mcp/workflows.md
git commit -m "docs: add MCP workflows and prompts page"
```

---

### Task 5: Write Connect an AI Client page

**Files:**
- Create: `docs/mcp/connect-ai-client.md`

**Interfaces:**
- Produces: route `/mcp/connect-ai-client`, sidebar id `mcp/connect-ai-client`, title `Connect an AI Client`.
- Consumes: `/mcp/tools`, `/mcp/use-cases`, `/mcp/workflows`, new `/img/product/testream-mcp-connect-card.png` and `/img/product/testream-mcp-connect-expanded.png`.

- [ ] **Step 1: Create the page with frontmatter**

```markdown
---
sidebar_position: 2
title: Connect an AI Client
description: Connect Claude Code, OpenCode, Cursor, VS Code, or any remote HTTP AI client to Testream's MCP server using OAuth, Admin Hub exposure, and readiness checks.
keywords:
  - connect ai client testream
  - testream mcp setup
  - claude code testream mcp
  - jira mcp remote http server
---
```

- [ ] **Step 2: Write the page body**

Include:
1. Intro outcome: after this page the AI client can call Testream tools using the connected user's Jira permissions.
2. `## Before You Start` list: Testream for Jira installed; Testream project connected to the Jira project; access to **Apps → Testream → Settings**; a remote HTTP (streamable) AI client; a Jira site administrator available for Admin Hub exposure and tool-group changes if not already configured.
3. Numbered steps:
   - **Open AI agent access (MCP)** in **Apps → Testream → Settings**; check **Readiness** (`Server on/off`, `Read tools`, `Issue writes`, and reserved groups). Screenshot `/img/product/testream-mcp-connect-card.png`.
   - **Copy the server URL**; explain it is a remote HTTP MCP URL, not a browser link; browser/SSE-only clients get HTTP 405. Use placeholder `<MCP_URL_FROM_SETTINGS>` in code examples, never a hard-coded URL.
   - **Add your client** with exact snippets (use code fences):
     - Claude Code: ```bash\nclaude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>\n```
     - OpenCode v2 JSON:
       ```json
       {
         "$schema": "https://opencode.ai/config.json",
         "mcp": {
           "servers": {
             "testream": {
               "type": "remote",
               "url": "<MCP_URL_FROM_SETTINGS>"
             }
           }
         }
       }
       ```
     - Cursor JSON: `mcpServers.testream` with `type: "http"`, `url: "<MCP_URL_FROM_SETTINGS>"`.
     - VS Code JSON: `servers.testream` with `type: "http"`, `url: "<MCP_URL_FROM_SETTINGS>"`.
     - Generic: `Transport: HTTP (streamable)` and `URL: <MCP_URL_FROM_SETTINGS>`.
     Screenshot `/img/product/testream-mcp-connect-expanded.png`.
   - **Complete OAuth consent**; consent scopes cover the app's scopes, not every exposed tool; Jira permissions and readiness switches still apply per call. Note remote HTTP uses OAuth and snippets contain no secrets.
   - **Expose tools in Admin Hub** exact path: Atlassian Admin → **Apps → Sites → site → Connected apps → Testream → Tools → Expose tools to MCP-compatible apps**. Jira site admin only; Testream cannot read this setting itself; if off, clients see no tools.
   - **Verify the connection** by asking the client to run `list-runs` for a Jira project; use production unsuffixed tool names; confirm a known run appears.
4. `## Troubleshooting` table with exact rows from `McpConnectCard`: HTTP 405, HTTP 401, No server or no tools, `disabled`, `capability_off`, `not_configured` and matching causes.
5. `## What This Setup Does Not Do`: does not bypass admin switches or Jira permissions; does not store API keys in client snippets; does not approve/reject assessments; does not work from a browser/SSE-only client without a bridge.
6. `## Next Steps` links to `/mcp/tools`, `/mcp/use-cases`, `/mcp/workflows` for now (Overview link added in Task 7).

- [ ] **Step 3: Verify snippets, links, and build**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
grep -q "mcp.servers" docs/mcp/connect-ai-client.md
grep -q '"type": "remote"' docs/mcp/connect-ai-client.md
grep -q "Expose tools to MCP-compatible apps" docs/mcp/connect-ai-client.md
grep -q "HTTP 405" docs/mcp/connect-ai-client.md
! grep -q '"enabled"' docs/mcp/connect-ai-client.md
npm run build
test -f build/mcp/connect-ai-client.html
```

Expected: OpenCode structure checks pass, no `enabled` field, build exits 0, page exists.

- [ ] **Step 4: Commit**

```bash
git add docs/mcp/connect-ai-client.md
git commit -m "docs: add MCP connect AI client guide"
```

---

### Task 6: Write Overview page

**Files:**
- Create: `docs/mcp/overview.md`

**Interfaces:**
- Produces: route `/mcp/overview`, sidebar id `mcp/overview`, title `Testream MCP Overview`.
- Consumes: all four other MCP routes and image assets.

- [ ] **Step 1: Create the page with frontmatter**

```markdown
---
sidebar_position: 1
title: Testream MCP Overview
description: Connect external AI clients to Testream for Jira to inspect test runs, failures, trends, BDD context, test cycles, and release readiness with Jira permissions applied.
keywords:
  - testream mcp
  - jira mcp server
  - ai agent test results jira
  - mcp test management
---
```

- [ ] **Step 2: Write the page body**

Include:
1. Outcome-led intro and hero image `/img/product/testream-mcp-connect-card.png` with alt text.
2. `## What You Can Ask Your AI Client` bullet summary linking to `/mcp/use-cases` and `/mcp/workflows`: triage failed runs, review release readiness, inspect issue quality/BDD context, review trends/suite changes, draft BDD specs with Issue writes enabled.
3. `## How Access Works`: remote HTTP MCP server with OAuth; Jira permissions always apply; everyone in the project can connect an AI client; only a Jira site administrator changes tool groups or exposes tools in Admin Hub; reference `/mcp/connect-ai-client`.
4. `## Current Capability Groups` table same 4 rows as Tools page; state **Run writes** and **Manual testing writes** are reserved and no tools use them yet; link to `/mcp/tools`.
5. `## What It Does Not Do`: does not bypass Jira permissions, does not replace human assessment review or spec readiness decisions, does not run tests or upload artifacts, does not expose API keys/credentials.
6. `## Next Steps` with links to `/mcp/connect-ai-client`, `/mcp/tools`, `/mcp/use-cases`, `/mcp/workflows`, plus `/features/test-run-details` and `/features/release-visibility`.

- [ ] **Step 3: Build and verify**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
npm run build
test -f build/mcp/overview.html
```

Expected: build exits 0 and page exists.

- [ ] **Step 4: Commit**

```bash
git add docs/mcp/overview.md
git commit -m "docs: add MCP overview page"
```

---

### Task 7: Wire navigation, cross-links, llms.txt, and sitemap configuration

**Files:**
- Modify: `sidebars.ts`
- Modify: `static/llms.txt`
- Modify: `docs/intro.md`
- Modify: `docs/getting-started/installation.md`
- Modify: `README.md`
- Modify: `docusaurus.config.ts`
- Modify: `docs/mcp/tools.md`, `docs/mcp/use-cases.md`, `docs/mcp/workflows.md`, `docs/mcp/connect-ai-client.md` for remaining MCP cross-links.

**Interfaces:**
- Produces: sidebar category **MCP & AI Agents** under **Start Here** with all 5 items; public links from intro/installation/llms.txt; sitemap entries for `/mcp/`; sitemap filtering for `/superpowers/`.

- [ ] **Step 1: Add sidebar category**

In `sidebars.ts`, add this nested category inside the **Start Here** category after `getting-started/ai-assisted-setup`:

```ts
{
  type: 'category',
  label: 'MCP & AI Agents',
  collapsed: false,
  items: [
    'mcp/overview',
    'mcp/connect-ai-client',
    'mcp/tools',
    'mcp/use-cases',
    'mcp/workflows',
  ],
},
```

- [ ] **Step 2: Add cross-links on MCP pages**

Update the "Next Steps" / relevant sections so all five MCP pages cross-link where specified in the design:
- `tools.md`: link to `/mcp/overview`, `/mcp/connect-ai-client`, `/mcp/use-cases`, `/mcp/workflows` from Next Steps.
- `use-cases.md`: link to `/mcp/workflows` and `/mcp/connect-ai-client` from Next Steps and workflow references.
- `workflows.md`: link to `/mcp/overview`, `/mcp/connect-ai-client`, `/mcp/tools`, `/mcp/use-cases`.
- `connect-ai-client.md`: link to `/mcp/overview` from Next Steps.
- `overview.md`: confirm links to all four MCP pages already present.

- [ ] **Step 3: Add public site links**

- `static/llms.txt`: add `## MCP & AI Agents` section after `## Jira workflows` (or before `## Reporter guides`) with links:
  - `[Testream MCP Overview](https://docs.testream.app/mcp/overview)`
  - `[Connect an AI Client](https://docs.testream.app/mcp/connect-ai-client)`
  - `[Tools and Capability Groups](https://docs.testream.app/mcp/tools)`
  - `[Use Cases](https://docs.testream.app/mcp/use-cases)`
  - `[Workflows and Prompts](https://docs.testream.app/mcp/workflows)`
- `docs/intro.md`: add a **Choose your path** row: `| Connect an AI client with MCP | [Testream MCP Overview](./mcp/overview) |`.
- `docs/getting-started/installation.md`: add a short `:::tip` or sentence pointing readers who want an external AI client (Claude Code, OpenCode, Cursor, VS Code) to `[Connect an AI client](../mcp/connect-ai-client)`.
- `README.md`: add `- MCP & AI Agents: https://docs.testream.app/mcp/overview` under Get Started links.

- [ ] **Step 4: Update sitemap config**

In `docusaurus.config.ts`:
- In the sitemap filter, replace `/superpowers/plans/` exclusion with all of `/superpowers/`:
  `return pathname !== '/search' && !pathname.startsWith('/superpowers/');`
- Add priority rules before the final else: `/mcp/overview` and `/mcp/connect-ai-client` get `priority = 0.7`; other `/mcp/` paths get `priority = 0.6`.

- [ ] **Step 5: Full build and verification**

Run:

```bash
cd /Users/hasanturan/Desktop/Projects/docs
npm run build
for f in overview connect-ai-client tools use-cases workflows; do test -f "build/mcp/$f.html" || { echo "missing build/mcp/$f.html"; exit 1; }; done
grep -q 'https://docs.testream.app/mcp/connect-ai-client' build/llms.txt
grep -q '/mcp/overview' build/sitemap.xml
grep -q '/mcp/workflows' build/sitemap.xml
! grep -q 'superpowers/specs' build/sitemap.xml
! grep -q 'superpowers/plans' build/sitemap.xml
for f in static/img/product/testream-mcp-connect-card.png static/img/product/testream-mcp-connect-expanded.png static/img/product/testream-mcp-run-summary.png; do test -s "$f"; done
npm run typecheck
git diff --check
```

Expected: build exits 0, all 5 MCP pages exist, `llms.txt` and sitemap contain MCP URLs, no `/superpowers/` URLs in sitemap, required screenshots non-empty, typecheck and diff check pass. Optional: serve/preview locally and spot-check rendered pages/screenshots.

- [ ] **Step 6: Commit and open PR**

```bash
git add sidebars.ts static/llms.txt docs/intro.md docs/getting-started/installation.md README.md docusaurus.config.ts docs/mcp docs/superpowers/plans/2026-12-21-mcp-docs-section.md
git commit -m "docs: add MCP & AI documentation section"
git push -u origin docs/mcp-section
gh pr create --base main --head docs/mcp-section --title "docs: add MCP & AI documentation section" --body "Adds the MCP & AI docs section (overview, client setup, tools/capability groups, use cases, workflows), screenshots, sidebar navigation, llms.txt links, and sitemap updates. No deploy or publishing."
```

Expected: branch pushed and PR opened for review; do not merge, deploy, or publish the docs site.
