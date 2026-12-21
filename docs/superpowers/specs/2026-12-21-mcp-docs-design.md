---
title: Testream MCP & AI Documentation Section Design
description: Design for the new public MCP & AI documentation section in the Testream docs site.
unlisted: true
---

# Testream MCP & AI Documentation Section — Design

> Date: 2026-12-21
> Status: Draft
> Repository: `/Users/hasanturan/Desktop/Projects/docs`
> Branch: `docs/mcp-section`
> Related product repo: `/Users/hasanturan/Desktop/Projects/jira-test-manager`

## 1. Intent and why

Testream now exposes a remote HTTP MCP server for Jira teams. Testream Settings has a foldable **Connect an AI client** card, 14 read tools, and 4 issue-write tools behind admin-controlled tool groups. The public docs site (`docs.testream.app`) has no MCP section yet.

This work adds an **MCP & AI Agents** documentation category nested under **Start Here** so a whole team can understand what the MCP server does, connect an AI client safely, see which capabilities are available, and follow practical team workflows using real Testream runs.

Testream is a team product. The docs should not narrow the audience to one role. They should show how developers, QA/test leads, reviewers, and product people each use the same connected Testream data in their own work.

## 2. Goals

- Add a new Docusaurus category **MCP & AI Agents** under **Start Here** with five pages:
  1. **Overview**
  2. **Connect an AI client**
  3. **Tools and capability groups**
  4. **Use cases**
  5. **Workflows and prompts**
- Match the existing docs voice: practical, framework-neutral, outcome-led, concise. Use the same patterns as Quick Start, AI-Assisted Setup, and Release Visibility:
  - Short opening paragraph saying what the reader can do.
  - Tables for choosing a path or comparing capabilities.
  - Numbered setup steps with exact Jira UI labels.
  - Real screenshots with alt text and optional captions.
  - `:::info`, `:::tip`, and `:::warning` callouts where useful.
  - "What ... does not do" and "Next steps" sections.
- Use real product surfaces from our Jira site:
  - `FORGE-APP` run: passed, 835 tests total.
  - `BACKEND-API` run: failed, 1196 tests total.
  - Both runs are linked to Jira issues through the real branch-token flow.
- Keep pending capabilities out of the documented contract:
  - Document **Read tools** and **Issue writes** only.
  - Treat **Run writes** and **Manual testing writes** as reserved Settings groups with no tools yet.
- Add fresh visuals from the updated DEV app and reuse existing product screenshots where they already show the right Jira surface.
- Update navigation, `static/llms.txt`, cross-links, and SEO metadata.

## 3. Non-goals

- No documentation for run-loop writes (KAN-138), manual-loop writes (KAN-136), short-lived artifact links (KAN-152), or other future capabilities.
- No promise of a Beta or GA label beyond the actual Settings readiness state. The docs describe what the current product shows.
- No app or backend code changes in `jira-test-manager`.
- No Docusaurus component or CSS redesign. Reuse existing Markdown image/caption styles and the existing product image directory.
- No merge, deploy, or publishing of the docs site without explicit approval.
- No internal rollout checklist, deployment environment notes, or separate staging/production tool-name suffix details in customer-facing docs. Public examples use production tool names (unsuffixed).

## 4. Constraints and assumptions

- Docusaurus runs with `onBrokenLinks: 'throw'` and `onBrokenMarkdownLinks: 'throw'`, so all links must resolve.
- Existing docs pages use frontmatter with `title`, `description`, and `keywords`; frontmatter should be included on every new page.
- Existing product screenshots live in `static/img/product/`; Jira UI screenshots live in `static/img/jira/`. Use `/img/product/...` or `/img/jira/...` paths.
- The docs repo is clean on `main` at the start of this work. Create branch `docs/mcp-section`.
- Use the UI labels from the Forge app:
  - **AI agent access (MCP)**
  - **Connect an AI client**
  - **Show setup details** / **Hide setup details**
  - **Read tools**, **Issue writes**, **Run writes**, **Manual testing writes**
  - **Readiness**
  - **Expose tools to MCP-compatible apps** in Atlassian Admin Hub
- Client snippets must match the current `McpConnectCard` component:
  - Claude Code: `claude mcp add --transport http testream <MCP_URL>`
  - OpenCode v2: `mcp.servers.testream` with `type: "remote"` and `url`
  - Cursor: `mcpServers.testream` with `type: "http"` and `url`
  - VS Code: `servers.testream` with `type: "http"` and `url`
  - Generic: remote HTTP (streamable), URL from Settings
- Never include a real API key or credential in docs or screenshots.
- Use the real FORGE-APP / BACKEND-API runs as examples, but do not rely on internal Jira ticket keys in public prose. Project and run names are enough; readers replace them with their own.
- Screenshots are captured by the implementer with browser access. Prefer the deployed **production** app when it has the latest main changes (including the Settings MCP card and Test Suite Changes modal); otherwise use the deployed DEV app on `testream.atlassian.net` (v25.55.0 or later). Use Jira project `KAN` on that site. The linked FORGE-APP / BACKEND-API runs are on Jira issues `KAN-137`, `KAN-144`, and `KAN-146` in that site. Use the default readiness state (Read tools **On**, Issue writes **Off**) for Settings captures unless an issue-write screenshot intentionally shows Issue writes enabled. The local product checkout branch does not matter for screenshots because captures come from the deployed app.
- Redaction for screenshots: no API keys, credentials, internal admin URLs, or unrelated ticket/person details. Mask personal names or email addresses where visible. The real project key and run names (`FORGE-APP`, `BACKEND-API`) are acceptable. The MCP URL is OAuth-protected, but mask its host/environment-specific path if it exposes internal deployment details. Verify the quoted 835/1196 run totals against the live runs before publishing.

## 5. Approaches considered

### 5.1 One long MCP page vs a category

**Chosen: five-page category under Start Here.** Setup, capability reference, team use cases, and workflows have different reader goals. Splitting them matches the existing docs structure and avoids one long page with mixed setup and example content.

**Rejected:** a single long page. It would be harder to scan and would not match the docs site's category structure.

### 5.2 Use cases split

**Chosen: separate Use cases and Workflows pages.** Use cases are organized by team role and outcome ("who/when/why"). Workflows are the concrete recipes ("how"): copy-ready prompts, expected tool sequences, and what to verify in Jira.

**Rejected:** one combined examples page. That would blur outcome discovery with prompt recipes and make each section do two jobs.

### 5.3 Pending write layers

**Chosen: document only shipped tools; mention reserved groups briefly.** The current product exposes read tools and issue-write tools. Run writes and manual testing writes have no tools yet. The Tools page can note that the reserved groups exist in Settings but expose nothing yet. No pages, prompts, or workflow claims for future layers.

**Rejected:** documenting planned run/manual write workflows now. That would create docs for capabilities customers cannot use and would have to be rewritten when those layers ship.

### 5.4 Visuals

**Chosen: fresh captures for the new MCP Settings experience, real run examples, and reuse existing product screenshots for Jira surfaces already shown accurately.**

Capture new screenshots from production when it has the latest main app changes, otherwise from DEV (`v25.55.0` or later), showing:
- Settings **AI agent access (MCP)** with tool groups and the collapsed **Connect an AI client** card.
- The expanded **Connect an AI client** card with readiness, MCP URL step, and client snippet tabs.
- A Jira issue view or run detail showing one of our real linked runs (`FORGE-APP` passed / `BACKEND-API` failed).

Reuse existing product screenshots where they already show the exact surface (Test Run Details, Release Visibility, Failure Inspection, BDD Specs/assessment panel, Test Suite Changes, Test Cycles, BDD Library).

## 6. Information architecture and page design

Place this category inside the **Start Here** category in `sidebars.ts`, after `getting-started/ai-assisted-setup`:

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
}
```

All new pages live under `docs/mcp/`.

### 6.1 `docs/mcp/overview.md` — Testream MCP Overview

**Purpose:** explain what the MCP server is, what the team can ask an AI client to do, how permissions work, and what is currently available.

**Outline:**
- Outcome-led intro: connect an AI client to Testream for Jira so it can inspect runs, failures, quality trends, BDD context, test cycles, and release readiness using the connected user's Jira permissions.
- Screenshot: Settings **AI agent access (MCP)** with the Connect an AI client card.
- "What you can ask your AI client" bullet summary (links to Use cases and Workflows).
- "How access works":
  - Remote HTTP MCP server with OAuth consent.
  - Jira permissions always apply underneath; users see only what they can already see in Jira.
  - Everyone in the project can connect an AI client.
  - Only a Jira site administrator can change tool groups or expose tools in Atlassian Admin Hub.
- "Current capability groups" table:
  - Read tools — available, on by default.
  - Issue writes — available, off by default, Jira site admin enables it; a person still reviews assessments.
  - Run writes / Manual testing writes — reserved groups, no tools use them yet.
- "What the MCP server does not do" (does not bypass Jira permissions, does not approve/reject assessments, does not run tests, does not expose raw API keys).
- "Next steps" linking to Connect an AI client, Tools and capability groups, Use cases, Workflows.

**Keywords:** Testream MCP, Jira MCP server, AI agent test results Jira.

### 6.2 `docs/mcp/connect-ai-client.md` — Connect an AI Client

**Purpose:** get a remote HTTP AI client connected and verified.

**Outline:**
- Outcome-led intro: after this page, the AI client can call Testream tools using your Jira permissions.
- "Before you start": Testream for Jira installed, Testream project connected to the Jira project, access to **Apps → Testream → Settings**, remote HTTP client, Jira site admin available for Admin Hub exposure/tool groups if needed.
- Numbered steps:
  1. **Open AI agent access (MCP)** in **Apps → Testream → Settings**. Check **Readiness**; note **Server on/off** and **Read tools** status. Screenshot of settings/tool groups.
  2. **Copy the server URL.** Explain it is a remote HTTP MCP URL, not a browser link; opening in a browser or SSE-only client returns HTTP 405.
  3. **Add your client.** Include copy-paste snippets for Claude Code, OpenCode, Cursor, VS Code, and generic remote HTTP, matching the Settings card. Screenshot of expanded Connect an AI client card / client snippet tabs. Use placeholder `<MCP_URL_FROM_SETTINGS>` rather than a hard-coded URL.
  4. **Complete OAuth consent.** Note consent scopes cover the app's scopes, not every exposed tool; Jira permissions and capability switches still apply per call.
  5. **Expose tools in Admin Hub.** Exact path: Atlassian Admin → **Apps → Sites → site → Connected apps → Testream → Tools → Expose tools to MCP-compatible apps**. Note Testream cannot read this setting itself; clients see no tools if it is off. Admin only.
  6. **Verify the connection.** Ask the client to call `list-runs` for a Jira project. Mention tool names are unsuffixed in production; use names shown in the client if they differ. Confirm a known run appears.
- Troubleshooting table matching the card:
  - HTTP 405
  - HTTP 401
  - No server or no tools
  - `disabled`
  - `capability_off`
  - `not_configured`
- "What this setup does not do": does not install a Jira bug/issue tool, does not store API keys in client config, does not bypass admin switches.
- "Next steps": Tools and capability groups, Use cases, Workflows.

**Visuals:** new Settings tool-group screenshot, new expanded Connect card screenshot. Possibly one image if both fit cleanly; plan for two if text remains legible.

### 6.3 `docs/mcp/tools.md` — Tools and Capability Groups

**Purpose:** explain the tool groups, what current tools can answer, and the permission/review boundaries.

**Outline:**
- Intro: two layers of access—your Jira permissions and the site's tool-group switches.
- "Capability groups" table:
  - Read tools — On by default; reads runs, results, trends, behaviors, cycles, issue quality, release readiness.
  - Issue writes — Off by default; save/update draft specs and start/submit coverage assessments; admin enables; person still approves/rejects in Jira.
  - Run writes — Reserved; no tools use this group yet.
  - Manual testing writes — Reserved; no tools use this group yet.
- Screenshot: Settings tool groups with switches/readiness.
- "Read tools" table (14 tools) grouped by purpose:
  - Setup/navigation: `list-jira-projects`, `list-testream-projects`, `list-releases`, `get-setup-guide`, `verify-setup`.
  - Runs/results/trends: `list-runs`, `get-run`, `list-test-results`, `get-quality-trends`.
  - BDD/cycles/issue quality: `list-behaviors`, `list-test-cycles`, `get-test-cycle`, `get-issue-quality`.
  - Release readiness: `get-release-readiness`.
  - Each row: plain-language question it answers, not implementation detail.
- "Issue write tools" table (4 tools):
  - `save-issue-spec` — save a draft Gherkin spec on a Jira issue.
  - `update-issue-spec` — update a draft or fork a shared spec; saved as draft.
  - `start-coverage-assessment` — start an assessment from the saved Gherkin and frozen evidence candidates.
  - `submit-coverage-assessment` — submit structured assessment; stored as not reviewed; person approves or rejects in Jira.
  - Note: approve/reject is never a tool; specs are saved as draft; link-evidence is not a tool.
- "Admin controls and human review":
  - Jira site admins control tool groups; the setting is site-wide.
  - Everyone in the project can connect an AI client; non-admins see status but cannot change switches.
  - The connected user's Jira permissions apply to each call.
  - AI-written content is labeled with the client name and "via Testream MCP"; people still review assessment decisions and mark specs ready.
- "Next steps": Use cases, Workflows, Connect an AI client.

**Keywords:** Testream MCP tools, Jira MCP tool groups, MCP read tools, MCP issue writes.

### 6.4 `docs/mcp/use-cases.md` — Use Cases

**Purpose:** show how the whole team uses Testream MCP, organized by role/outcome.

**Outline:**
- Intro: Testream serves developers, QA, reviewers, and product teams; pick the situation closest to your work.
- Use case sections (concise, each with situation, what to ask, tools used, where to verify, link to workflow):
  1. **Developer — triage a failed CI run.** Use the real `BACKEND-API` failed run as the illustrative example. Tools: `list-runs`, `get-run`, `list-test-results`, `get-quality-trends`. `get-run` returns run counts, a failed-test preview, and a comparison summary with added/removed counts and baseline branch/mode; `list-test-results` returns the bounded list of test results. Detailed added/removed test names and comparison views stay in Jira's Test Suite Changes modal. Verify in Test Run Details / Failed Tests / Failure Inspection.
  2. **QA or test lead — review release readiness.** Tools: `list-releases`, `get-release-readiness`, `list-test-cycles`, `get-test-cycle`. `get-release-readiness` returns the backend verdict, reason codes, evidence coverage, issue buckets/gaps, active cycle count, and linked cycles. Verify in Release Visibility and Test Cycles.
  3. **Reviewer or product — check issue quality and BDD evidence.** Tools: `get-issue-quality` (read), plus `list-behaviors`. `get-issue-quality` returns specs with status, Gherkin (truncated), latest coverage verdict/confidence/staleness/reviewer decision/assessor label, evidence counts, and linked runs—not a detailed evidence or gap list. Verify detailed evidence and gaps in the Testream panel on the Jira issue and BDD Specs/assessment views.
  4. **Team — monitor quality trends and suite changes.** Tools: `get-quality-trends`, `list-runs`, `get-run`. Verify in Dashboard/Trends and Test Suite Changes.
  5. **Reviewer or product — draft or update a BDD spec with Issue writes enabled.** Tools: `get-issue-quality` then `save-issue-spec` or `update-issue-spec`; optionally `start-coverage-assessment` and `submit-coverage-assessment`. Human review remains required.
- Visuals: reuse existing product screenshots for Test Run Details, Release Visibility, Dashboard/Trends, Issue BDD panel, and Test Suite Changes; include our real linked run screenshot and a fresh MCP issue-write attribution screenshot where it demonstrates the Jira-to-run handoff.
- Table at the top: "If you are... | You want to... | Start with..." linking to sections/workflows.
- "Next steps": Workflows and prompts.

**Keywords:** Testream MCP use cases, AI test triage Jira, release readiness AI Jira, QA AI assistant Jira.

### 6.5 `docs/mcp/workflows.md` — Workflows and Prompts

**Purpose:** give copy-ready prompts and expected flows using the real FORGE-APP and BACKEND-API runs.

**Intro note:** examples use real Testream runs from a sample Jira project (`FORGE-APP`, passed 835 tests; `BACKEND-API`, failed 1196 tests); replace project and run names with your own. AI clients choose tools themselves; verify results in Jira.

**Workflow sections (each: when to use, example prompt, what the agent does/tool sequence, what to verify in Jira):**
1. **Triage a failed run (`BACKEND-API`)**
   - Prompt: "Find the latest BACKEND-API run in project … and summarize the run totals, the failed tests shown, and the comparison summary (tests added and removed versus baseline). Then list the failing test results if I need more detail."
   - Expected flow: resolve Jira/Testream project → `list-runs` → `get-run` → `list-test-results` for more failure detail. Be accurate about tool output: `get-run` returns run counts, a failed-test preview, and comparison counts/baseline metadata—not added/removed test names or a new-failure classification. Direct detailed suite-change inspection to Jira's Test Suite Changes view.
   - Verify in Jira: Test Run Details page, Failed Tests list, Failure Inspection, and Test Suite Changes for added/removed test names; screenshot of Test Run Details/Failure Inspection and mention the linked real run summary.
2. **Review release readiness**
   - Prompt: "Check release readiness for release X in project Y. Summarize the verdict, reason codes, evidence coverage, linked cycles, and which issues or gaps still need attention."
   - Expected flow: `list-releases` → `get-release-readiness` → `list-test-cycles` / `get-test-cycle` as needed. The readiness tool returns the backend verdict, reason codes, evidence coverage, issue buckets/gaps, active cycle count, and linked cycles.
   - Verify in Jira: Release Visibility board; screenshot.
3. **Check issue quality and BDD evidence**
   - Prompt: "Review the Testream quality for issue KEY: list its specs, each spec's latest coverage verdict, freshness, reviewer decision, assessor label, evidence count, and linked runs."
   - Expected flow: `get-issue-quality` (and `list-behaviors` if needed). Be accurate: the tool returns specs, coverage verdict/staleness/review counts, evidence counts, and linked runs—not a detailed evidence/gap list. Direct detailed evidence inspection to the Jira issue panel and BDD views.
   - Verify in Jira: Testream panel on the issue, BDD Specs/assessment details; screenshot.
4. **Draft/update a BDD spec and start an assessment (Issue writes enabled)**
   - Prerequisite callout: a Jira site admin must turn on **Issue writes** and the connected user needs **Edit issues** or **Administer projects** permission; Testream MCP does not read the Jira issue description, so the prompt must include the acceptance criteria (or another Jira integration must supply them); a person still reviews the result.
   - Prompt: "Review issue KEY and write a draft Gherkin spec covering these acceptance criteria: `<paste acceptance criteria>`. Save it as a draft, then start a coverage assessment if linked evidence exists."
   - Expected flow: `get-issue-quality` → `save-issue-spec` or `update-issue-spec` → `start-coverage-assessment` → `submit-coverage-assessment` if the agent proceeds.
   - Explain boundaries: saved as draft; assessment stored as not reviewed; human approves/rejects in Jira; no approve/reject tool.
   - Verify in Jira: issue panel spec source/assessment label ("Claude Code via Testream MCP"), review action; screenshot.
- "Before you rely on an answer" callout: verify against Jira; agents can make mistakes; use tool groups to limit scope.
- "Next steps": Tools and capability groups, Use cases, Connect an AI client.

**Visuals:** reuse existing product screenshots and the new real linked-run screenshot; include screenshots with captions tying to the FORGE-APP/BACKEND-API examples where possible.

## 7. Visual asset plan

### New captures (from production when latest main is deployed, otherwise DEV app at v25.55.0+ / Jira site; project `KAN`)

Save under `static/img/product/` with descriptive kebab-case names:

1. `testream-mcp-connect-card.png`
   - Settings **AI agent access (MCP)** section showing tool groups/readiness and the folded **Connect an AI client** card.
   - Use in Overview, Tools, and/or Connect page.
2. `testream-mcp-connect-expanded.png`
   - Expanded **Connect an AI client** card showing server URL step, client snippets (e.g., Claude Code or OpenCode selected), and Admin Hub/verify guidance.
   - Crop or capture so text is legible; avoid exposing credentials (MCP URL is OAuth-protected but mask internal host if needed).
3. `testream-mcp-run-summary.png`
   - Jira issue view showing a real linked run summary for `FORGE-APP` or `BACKEND-API` from our Jira tickets (`KAN-137` / `KAN-144` / `KAN-146` in the internal plan; keep internal keys out of public prose).
   - Use in Overview/Use cases/Workflows to show the handoff from MCP answer to Jira surface.
4. `testream-mcp-issue-write.png` (preferred for the Issue writes workflow)
   - Jira issue panel showing an MCP-written draft spec or assessment with the client attribution (e.g. "Claude Code via Testream MCP") and the human review controls.
   - Use in Use cases and Workflows to keep the Rovo-vs-MCP distinction accurate. If no suitable MCP-written spec/assessment exists in DEV after a reasonable attempt (or creating one is blocked), reuse the existing Rovo screenshot (`testream-bdd-specs.png`) only with a caption that explicitly says it shows the equivalent Jira surface and that MCP-written content shows the AI client label instead; mask personal names and ticket-specific details.

Capture at the current browser width used for docs screenshots (comparable to existing 1728px-wide product captures) and crop to the relevant panel when full-page capture makes text too small. Do not include unrelated project/ticket data, secrets, personal names/emails, or internal URLs.

### Reuse existing screenshots (no recapture unless inaccurate)

- `/img/product/testream-run-details-overview.png` — Test Run Details
- `/img/product/testream-failure-inspection.png` — failure details
- `/img/product/testream-release-visibility.png` — release board
- `/img/product/testream-release-coverage.png` / `testream-release-coverage-details.png` — coverage buckets
- `/img/product/testream-bdd-specs.png` — BDD specs/issue panel (only if a fresh MCP attribution screenshot is not feasible, with the caption note above)
- `/img/product/testream-bdd-coverage-agent.jpeg` — assessment flow (only as generic context; prefer fresh MCP issue-write screenshot for the attribution workflow)
- `/img/product/testream-test-suite-diff.png` — suite changes
- `/img/product/testream-dashboard-overview.png` — dashboard/trends
- `/img/product/testream-test-cycles-list.png` / `testream-test-cycle-details.png`
- `/img/product/testream-test-runs.png`
- `/img/product/testream-rovo-setup-selection.png` only if useful for Settings context (prefer new MCP Settings captures).

Avoid reusing screenshots that visibly show Rovo attribution, personal names, or internal ticket keys when the page is teaching the MCP attribution or public reader flow; prefer the fresh MCP capture. All images need meaningful alt text; use captions where they clarify the example (match Release Visibility's `*caption*` style).

## 8. Supporting site updates

- `sidebars.ts`: add **MCP & AI Agents** category under **Start Here** with the 5 pages.
- `static/llms.txt`: add `## MCP & AI Agents` section with the 5 docs URLs and one-line descriptions in the current style.
- `docs/intro.md`: add a row in **Choose your path** for connecting an AI client (link to `/mcp/overview` or `/mcp/connect-ai-client`).
- `docs/getting-started/installation.md`: add a short `:::tip` or sentence linking to **Connect an AI client** for users who want an external AI client instead of Rovo setup.
- `README.md`: add MCP overview link under Get Started (optional, small).
- `docusaurus.config.ts`:
  - Add `/mcp/` priority handling (0.7 for Connect/Overview, 0.6 for other MCP pages) or equivalent in the sitemap priority list.
  - Ensure internal `docs/superpowers/specs/` design doc is excluded from sitemap (extend ignore to `/superpowers/` or add `/superpowers/specs/`) so internal process docs do not enter the public sitemap.
- No changes to `src/pages/index.tsx` or homepage unless a link is clearly needed.

## 9. Content and tone guidelines

- Write in second person, direct and practical: "Use ...", "Open ...", "Ask your client to ...".
- Use short paragraphs and tables. Keep each page scannable.
- Use exact UI labels in bold, tool names in code style, and commands/config in fenced code blocks.
- Use British/neutral product spelling consistent with existing docs (e.g., "summarize" appears in existing docs; follow existing docs style and keep terminology consistent).
- Distinguish Rovo Setup Agent / BDD Coverage Agent from external AI clients using the MCP server. Rovo agents are built into Jira; MCP lets external clients (Claude Code, OpenCode, Cursor, VS Code) call Testream tools.
- Never claim an AI client "will" do something; describe what it can ask/read and tell the reader to verify. Use callouts for human review and permission limits.
- Keep pending capabilities honest: mention reserved groups only where relevant; never create dead links or pages for them.

## 10. Verification and delivery

- Branch: `docs/mcp-section` in `/Users/hasanturan/Desktop/Projects/docs`.
- Work through a plan with tasks per page/asset/site update.
- After content edits:
  - `npm run build` passes with broken-link checks.
  - `npm run typecheck` passes (if available/needed for config edits).
  - Check generated routes exist under `build/mcp/...` and `build/sitemap.xml` includes MCP pages, excludes internal `/superpowers/specs/`.
  - Check `build/llms.txt` includes MCP links.
  - Spot-check rendered pages and image paths in browser or local preview if feasible.
- Commit changes to the branch and open a PR in `testream/docs` for review; no merge/deploy/publish without explicit approval.

## 11. Decisions left to the builder

- Exact caption wording and alt text; keep them accurate and descriptive.
- Image crop dimensions and whether to combine Settings tool groups + connect card into one screenshot or two; prioritize legibility.
- Number/order of example prompts in Workflows; keep the 4 planned workflows and the real FORGE-APP/BACKEND-API examples.
- Minor wording and formatting choices consistent with existing docs.
- Whether to add the optional README link and installation tip; do so only if it stays small and does not distract.

## 12. Open questions for the owner

- None blocking. The structure, use-case split, real-run examples, and current-capabilities-only approach were confirmed in conversation. If a Beta/availability label is required for MCP, add one consistent callout in Overview/Connect; otherwise the docs use the actual Settings readiness state.
