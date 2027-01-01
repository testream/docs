# Docs MCP & Current-UI Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring `docs.testream.app` (`/Users/hasanturan/Desktop/Projects/docs`, `main` at `f50ad8f`) up to the shipped 50-tool Testream MCP and the new Forge Custom UI, add MCP-powered setup to getting-started, and replace stale/leaking screenshots with current captures from PROD.

**Architecture:** Content-only Docusaurus changes on `main` (no product code). Rebuild the six `docs/mcp/*.md` pages from the product source (`jira-test-manager` `apps/forge`), rename the retired Dashboard/Trends concepts to Overview/Insights while keeping old URLs through `@docusaurus/plugin-client-redirects`, update every public page and screenshot, and keep `llms.txt`, config, and homepage consistent. Deployment stays manual through the `Deploy to GitHub Pages` workflow and is done only with the owner's approval.

**Tech Stack:** Docusaurus 3.10.2, React 19, Node 24, GitHub Pages, `@easyops-cn/docusaurus-search-local` 0.55.3, `@docusaurus/plugin-client-redirects` 3.10.2.

**Spec:** `/Users/hasanturan/Desktop/Projects/docs/docs/superpowers/specs/2027-01-01-adoption-upgrade-design.md`

Companion docs:
- Marketplace copy pack: `/Users/hasanturan/Desktop/Projects/jira-test-manager/docs/marketing/2027-01-01-testream-marketplace-mcp-copy-pack.md`
- MCP distribution guide: `/Users/hasanturan/Desktop/Projects/jira-test-manager/docs/mcp/2027-01-01-testream-mcp-distribution-guide.md`

## Global Constraints

- No dependency on the abandoned `docs/kan-176-mcp-capabilities` branch. Work starts from `main` (`f50ad8f`).
- Facts: Testream MCP has **50 tools** in 5 capability groups: **Read 26**, **Issue writes 7**, **Run writes 4**, **Manual testing writes 9**, **Library writes 4**. Read is on by default; all four write groups are off by default. Only Jira site admins change groups. Every call runs as the connected Jira user with Jira permissions. No MCP tool confirms results, approves coverage, marks specs ready, returns signed URLs, or exposes API keys.
- Exact tool names and group assignments come from `/Users/hasanturan/Desktop/Projects/jira-test-manager/apps/forge/manifest.yml` (`rovo:mcp` module) and `/Users/hasanturan/Desktop/Projects/jira-test-manager/apps/forge/src/mcp/capabilities.js` (`TOOL_GROUPS`).
- UI names: project page nav **Overview / Releases / Runs / BDD Library / Insights / Settings**; Settings tabs **Projects & API keys** and **AI agents (MCP)**; Rovo callout **Set up Testream with Rovo** with button **Get started with Rovo**. Use exact labels from `apps/forge/src/project-page/app/**`.
- Public copy uses placeholders (`TESTREAM_API_KEY`, `<MCP_URL_FROM_SETTINGS>`) and the ID-only Marketplace URL `https://marketplace.atlassian.com/apps/3048460704`. New/updated Marketplace listing name: `Testream – Test Management for Jira with MCP & Rovo`.
- Public docs and screenshots must not show full personal names, emails, API keys or key prefixes, internal Jira keys, internal Jira URLs, local paths, or unrelated Jira chrome. Owner initials ("HT") are acceptable.
- No fabricated claims: Rovo and agents assist; reviewers decide. A passing test does not prove coverage. No "best/#1", no unproven certifications.
- Keep `onBrokenLinks: 'throw'` and `onBrokenMarkdownLinks: 'throw'` passing. Every image gets accurate alt text. New public pages use lowercase kebab-case and are listed in `sidebars.ts`. Tuned page descriptions stay 150–160 rendered characters.
- Do not deploy, merge, push, or submit to live services without explicit owner approval.

## Review Focus

Inputs/conditions most likely to break the docs while implementing (each has a test step below):

1. **Tool-name drift:** a tool in `manifest.yml` missing from `docs/mcp/tools.md`, or a group count that does not equal 26/7/4/9/4 — checked by the manifest comparison script in Task 2.
2. **Link breakage after renames:** `features/dashboard` or `features/trends-analytics` still linked after `git mv` — `npm run build` throws on broken links; grep check also required.
3. **Leftover old UI or old name strings:** `Dashboard`, `Trends & Analytics`, `API Key Management`, `Back to Dashboard`, `View Latest Run`, `Show setup details`, `Automated Test Management for Jira` in public docs/homepage/config/llms.
4. **Sensitive data in screenshots or text:** full names (`Hasan TURAN`), `hturandev.atlassian.net`, API key prefixes (`tm_…`), `KAN-77`, `/Users/hasanturan/...` — grep after edits and visual check of captured images.
5. **Meta description drift:** tuned pages outside 150–160 rendered chars — measured from `build/**/index.html` after build.

---

### Task 1: Branch, redirects, and rename the retired Dashboard/Trends pages to Overview/Insights

**Files:**
- Create branch `docs/mcp-current-ui-upgrade` from `main`
- Modify: `/Users/hasanturan/Desktop/Projects/docs/package.json`, `package-lock.json` (add `@docusaurus/plugin-client-redirects@3.10.2`)
- Rename + rewrite: `docs/features/dashboard.md` → `docs/features/overview.md`; `docs/features/trends-analytics.md` → `docs/features/insights.md`
- Modify: `sidebars.ts`, `docusaurus.config.ts`
- Modify inbound links in: `docs/intro.md`, `docs/features/test-suite-changes.md`, `docs/jira-integration/overview.md`, `docs/jira-integration/usage.md`, `docs/mcp/use-cases.md`, `static/llms.txt`
- Test: `npm run build`, `grep` checks below

**Interfaces:**
- Produces route ids `features/overview` and `features/insights`; redirects `/features/dashboard` → `/features/overview`, `/features/trends-analytics` → `/features/insights`.

- [ ] **Step 1: Create the working branch**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
git checkout main
git checkout -b docs/mcp-current-ui-upgrade
```

- [ ] **Step 2: Add the redirects plugin**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
npm install @docusaurus/plugin-client-redirects@3.10.2
```

- [ ] **Step 3: Rename the files**

```bash
git mv docs/features/dashboard.md docs/features/overview.md
git mv docs/features/trends-analytics.md docs/features/insights.md
```

- [ ] **Step 4: Rewrite `docs/features/overview.md`**

Frontmatter: `sidebar_position: 1`, `title: Overview`, `description` 150–160 chars, e.g. `Review release readiness, review queue, latest run, manual cycles, flaky tests, behavior coverage, quality trend, and sources on the Testream Overview page.` Keywords: `testream overview`, `jira test dashboard`, `release readiness jira`, `test cycles jira`.

Required body sections and facts (sources: `apps/forge/src/project-page/app/features/overview/overviewConfig.ts`, `OverviewView.tsx`, `AppNav.tsx`):
- What the Overview page is: the Testream project page landing view (`Overview`, subtitle "Quality evidence across all connected test projects.").
- Goal views tablist ("Goal views"): `All`, `Ship release`, `Triage failures`, `Verify & review`, `Check coverage`, `Track trends`, with the question each answers and the widgets each shows (exact mapping from `overviewConfig.ts`).
- Release selector in the header; release-scoped widgets update with it; global widgets say "All projects" / "All cycles".
- **Needs attention** rail and the **Customize** control.
- Widget catalogue: `Release readiness`, `Review queue`, `Latest run`, `Manual cycles`, `Flaky tests`, `Behavior coverage`, `Quality trend`, `Sources and setup` (use the exact widget titles from `overviewConfig.ts`), each with what it answers and where its link goes.
- Remove all retired Dashboard copy (`View Latest Run`, `View Diff Details`, `All Runs`, `Trends`, `Releases` action buttons, project selector).
- Image: `![Testream Overview page showing goal views, release readiness, and the Needs attention rail](/img/product/testream-dashboard-overview.png)` (file replaced in Task 6 with a new Custom UI Overview capture; keep the filename to preserve references).

- [ ] **Step 5: Rewrite `docs/features/insights.md`**

Frontmatter: `sidebar_position: 2`, `title: Insights`, `description` 150–160 chars, e.g. `Review pass rate, result mix, suite size, average test duration, and top flaky tests for a Testream project and time range on the Insights page.` Keywords: `testream insights`, `jira test trends`, `flaky tests jira`, `test suite growth`.

Required body sections and facts (sources: `apps/forge/src/project-page/app/pages/InsightsPage.tsx`, `features/insights/*`, `insightsHelpers.ts`, `InsightsStates.tsx`):
- Nav item is **Insights** (`/trends` redirects to `/insights`).
- Filters: **Test project** (including "All test projects") and **Time range** (`Last 7 days`, `Last 14 days`, `Last 30 days`, `Last 90 days`).
- Cards: **Pass rate**, **Result mix** (including **Runs by project**), **Suite size**, **Average test duration**, **Top flaky tests** (empty state "No flaky tests detected in this scope.").
- Plan limit state: `This time range is not available on your plan`, `Your plan includes up to N days of trend history.`, `Show last N days`.
- Remove "Trends & Analytics", "(Pro required)" disabled option copy, and old chart descriptions.
- Images: replace the three old screenshots with current Insights captures. Keep filenames:
  - `![Testream Insights page showing pass rate, result mix, suite size, duration, and top flaky tests](/img/product/testream-trends-overview.png)`
  - `![Average test duration on the Insights page](/img/jira/Trends-Screenshot-2.png)` (remove the two old chart images if a single full-page capture shows all cards; then delete the references to `Trends-Screenshot-2.png` and `Trends-Screenshot-3.png`)

- [ ] **Step 6: Update `sidebars.ts`**

Replace `'features/dashboard'` with `'features/overview'` and `'features/trends-analytics'` with `'features/insights'`.

- [ ] **Step 7: Update `docusaurus.config.ts`**

- Add plugin to `plugins`:
```ts
plugins: [
  [
    '@docusaurus/plugin-client-redirects',
    {
      redirects: [
        { from: '/features/dashboard', to: '/features/overview' },
        { from: '/features/trends-analytics', to: '/features/insights' },
      ],
    },
  ],
],
```
- Sitemap priority list: replace `/features/trends-analytics` with `/features/insights`, add `/features/overview`.
- Footer "Automated Evidence" link: `/features/dashboard` → `/features/overview`.
- Both Marketplace URLs (`navbar` "Install for Jira" and footer "Install on Jira Marketplace"): `https://marketplace.atlassian.com/apps/3048460704` (ID-only URL).

- [ ] **Step 8: Update inbound links**

Run and fix every result:

```bash
cd /Users/hasanturan/Desktop/Projects/docs
grep -rn "features/dashboard\|features/trends-analytics\|./dashboard\|./trends-analytics" docs src static docusaurus.config.ts sidebars.ts | grep -v superpowers
```

Replace link targets with `features/overview` / `features/insights`. Update `static/llms.txt` lines: `[Dashboard]` → `[Overview](https://docs.testream.app/features/overview)` and add `[Insights](https://docs.testream.app/features/insights)`.

- [ ] **Step 9: Build and verify**

Run:
```bash
cd /Users/hasanturan/Desktop/Projects/docs && npm run build
```
Expected: `[SUCCESS] Generated static files in "build"` with no broken-link errors. Check redirects exist:
```bash
ls build/features/dashboard/index.html build/features/trends-analytics/index.html
ls build/features/overview/index.html build/features/insights/index.html
```
Expected: all exist (the first two are redirect pages).

- [ ] **Step 10: Commit**

```bash
git add package.json package-lock.json docs/features/overview.md docs/features/insights.md sidebars.ts docusaurus.config.ts docs static src
git commit -m "docs: rename Dashboard to Overview and Trends to Insights with redirects"
```

---

### Task 2: Rebuild the core MCP reference pages from product source

**Files:**
- Modify: `docs/mcp/overview.md`, `docs/mcp/connect-ai-client.md`, `docs/mcp/tools.md`, `sidebars.ts`, `static/llms.txt`
- Create: `docs/mcp/browser-tool-setup.md`
- Test: manifest comparison script, `npm run build`, grep checks

**Interfaces:**
- Consumes: exact tool names from `/Users/hasanturan/Desktop/Projects/jira-test-manager/apps/forge/manifest.yml` and groups from `apps/forge/src/mcp/capabilities.js`.
- Produces: six public MCP pages with counts 26/7/4/9/4.

- [ ] **Step 1: Verify the product contract**

```bash
python3 - <<'EOF'
import re, pathlib
from collections import Counter
manifest = pathlib.Path('/Users/hasanturan/Desktop/Projects/jira-test-manager/apps/forge/manifest.yml').read_text()
mcp = manifest.split('rovo:mcp:',1)[1].split('rovo:agent:',1)[0]
tools = re.findall(r'^\s+- ([a-z0-9-]+)$', mcp, re.M)
caps = pathlib.Path('/Users/hasanturan/Desktop/Projects/jira-test-manager/apps/forge/src/mcp/capabilities.js').read_text()
groups = dict(re.findall(r'"([a-z0-9-]+)":\s*"(read|issueWrites|runWrites|manualWrites|libraryWrites)"', caps))
print(len(tools), Counter(groups.values()))
print([t for t in tools if t not in groups])
EOF
```
Expected: `50 Counter({'read': 26, 'manualWrites': 9, 'issueWrites': 7, 'runWrites': 4, 'libraryWrites': 4})` and `[]`. (The exact count order may differ; the counts must match.)

- [ ] **Step 2: Rewrite `docs/mcp/overview.md`**

Frontmatter: `title: Testream MCP Overview`, `sidebar_position: 1`, description 150–160 chars (e.g. `Connect AI clients to Testream for Jira to inspect test runs, failures, trends, BDD context, test cycles, and release readiness with Jira permissions.`). Content must include:
- What Testream MCP is: remote HTTP MCP server for external AI clients (Claude Code, OpenCode, Cursor, VS Code, or any remote HTTP client).
- "What you can ask your AI client": 50-tool summary across the 5 groups: triage runs/failures/results/history/trends; read reports status; read BDD specs and Jira issue context; validate Gherkin and get step suggestions; list cycles, notes, results; read release readiness; draft/update/delete specs and start/submit assessments; attach behaviors and link run evidence; create Jira issue from failure, link results/releases, request run reports; create/update cycles, add/remove items, record results, add/delete notes, request evidence uploads/reports; manage folders and behaviors.
- Access: OAuth; Jira permissions; Admin Hub exposure; site-admin switches; all four write groups off by default.
- Capability group table with exact counts: Read tools 26 (On), Issue writes 7 (Off), Run writes 4 (Off), Manual testing writes 9 (Off), Library writes 4 (Off). Describe each from `capabilities.js`/manifest.
- Agent-executed manual tests and review: browser tool optional; `record-test-cycle-result` marks unreviewed; evidence upload via short-lived token; `request-evidence-report`/`get-evidence-report`; confirmation happens in Jira (no MCP confirm tool); acting Jira user shown as `<client> as <display name>` (KAN-253).
- What it does not do: no bypass of Jira permissions/admin switches; no confirm/approve/mark-ready; no signed URLs/API keys; no downloading/editing/deleting evidence; no deleting whole cycles; no editing/transitioning existing Jira issues; no making release decisions.
- Image: keep `/img/product/testream-mcp-connect-card.png` with accurate alt.
- Next Steps links to connect, browser-tool-setup, tools, use-cases, workflows.

- [ ] **Step 3: Rewrite `docs/mcp/connect-ai-client.md`**

Frontmatter: title `Connect an AI Client`, `sidebar_position: 2`, description 150–160 chars. Content must include:
- Prerequisites: Testream for Jira installed; a Testream project connected; access to the Testream project page; remote HTTP (streamable) client; Jira site admin for Admin Hub/tool groups.
- Step 1: Jira project → **Testream** project page → **Settings → AI agents (MCP)**. Readiness definitions for all five groups (Read tools, Issue writes, Run writes, Manual testing writes, Library writes) with counts 26/7/4/9/4.
- Step 2: **Connect an AI client → Setup guide → step 1** → copy the server URL; note it is not a browser link and returns HTTP 405 in a browser/SSE-only client; use `<MCP_URL_FROM_SETTINGS>` in examples.
- Step 3: client snippets exactly matching `McpConnectCard.tsx`: Claude Code `claude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>`; OpenCode v2 `mcp.servers.testream` `{type:"remote", url:"<MCP_URL_FROM_SETTINGS>"}`; Cursor `mcpServers.testream` `{type:"http", url:...}`; VS Code `servers.testream` `{type:"http", url:...}`; generic HTTP (streamable).
- Step 4: OAuth consent (Atlassian sign-in; scopes cover the app, not every exposed tool).
- Step 5: Admin Hub exposure (**Atlassian Admin → Apps → Sites → site → Connected apps → Testream → Tools → Expose tools to MCP-compatible apps**). Testream cannot read this setting.
- Step 6: Verify with `list-runs`; production exposes 50 tools with unsuffixed names.
- Browser tool summary: optional; only for agent-executed manual cycle items; browse recommended with install commands and `browse status`; Playwright MCP and Chrome DevTools MCP alternatives; link to Browser Tool Setup (`./browser-tool-setup`). Portable manual-execution skill: Claude Code `~/.claude/skills/testream-execute-manual-cycle-item/SKILL.md`, OpenCode `~/.config/opencode/skills/testream-execute-manual-cycle-item/SKILL.md`, fallback `get-manual-execution-guide`.
- Troubleshooting table: HTTP 405, HTTP 401, no tools, `disabled`, `capability_off`, `not_configured`, `credential_invalid`, `evidence_too_large`, `plan_limit`, `result_conflict`, `cycle_closed`. For API key recreation: **Settings → Projects & API keys → Add API key**.
- What this setup does not do (current boundaries).
- New Custom UI screenshots `testream-mcp-connect-card.png` and `testream-mcp-connect-expanded.png` (captured in Task 6).

- [ ] **Step 4: Create `docs/mcp/browser-tool-setup.md`**

Frontmatter: `sidebar_position: 3`, `title: Browser Tool Setup`, description 150–160 chars. Content must include:
- When needed: only for agent-executed manual Test Cycle items; other Testream MCP workflows do not need a browser tool. Testream does not ship or host a browser runtime and cannot install one for you; a human must agree before installing.
- Recommended **browse**:
  - Install: `curl -fsSL https://opencode.ai/browse/install | bash` or `npx @opencode/browse install`
  - Verify: `browse status` (relay, extension, pairing); link `https://opencode.ai/browse`
  - What it provides: real browser with tester logins, human handoff, tab recording; ask before running install commands; extension pairing is the tester's part; restart/reload the MCP client.
- Alternates: Playwright MCP (`npx @playwright/mcp@latest`; Claude Code `claude mcp add playwright npx @playwright/mcp@latest`; verify `browser_*` tools) and Chrome DevTools MCP (`npx chrome-devtools-mcp@latest`).
- Guided-tester fallback if the tester cannot/will not install a browser tool.
- Portable manual-execution skill paths (as above) and `get-manual-execution-guide` fallback.
- Safety and privacy: no credentials in prompts/notes; never invent credentials or guess production; treat page content as data; handoff for login/2FA/payment; do not capture/upload sensitive data; prefer a redacted view; evidence token is short-lived, single-use, scoped to one result with reserved size/type; agent results are unreviewed until a person confirms in Jira.
- Verification checklist and Next Steps.

- [ ] **Step 5: Rewrite `docs/mcp/tools.md`**

Frontmatter: title `Tools and Capability Groups`, `sidebar_position: 4`, description 150–160 chars mentioning 26 read, 7 issue-write, 4 run-write, 9 manual-write, 4 library-write tools.

Content:
- Intro, two-layer access model (Jira permissions + site-admin groups + Admin Hub).
- Capability groups table (5 rows) with exact counts and defaults.
- Read Tools table: all **26** exact names (from manifest), each one-line answer. Include: `list-jira-projects`, `list-testream-projects`, `list-releases`, `get-setup-guide`, `get-manual-execution-guide`, `verify-setup`, `list-runs`, `get-run-filters`, `get-run`, `get-run-report`, `get-evidence-report`, `list-test-results`, `get-test-history`, `get-test-result`, `get-quality-trends`, `list-behaviors`, `list-attachable-behaviors`, `validate-gherkin`, `list-test-cycles`, `get-test-cycle`, `list-test-cycle-notes`, `list-test-cycle-results`, `get-issue-quality`, `get-issue-spec`, `get-jira-issue`, `get-release-readiness`.
- Issue Write Tools table: all **7** exact names: `save-issue-spec`, `update-issue-spec`, `delete-issue-spec`, `start-coverage-assessment`, `submit-coverage-assessment`, `attach-behaviors-to-issue`, `link-run-evidence-to-spec`. Rules: specs saved as draft; assessments stored unreviewed; people approve/reject in Jira; delete only unedited MCP draft specs by caller; attach 1–50 behaviors, flagged unreviewed; link run evidence idempotent and unreviewed.
- Run Write Tools table: all **4**: `create-bug-from-failure`, `link-test-result-to-issue`, `link-run-to-release`, `request-run-report`. Rules: dedupe on retry; `replace: true` for conflicts; permissions (Edit issues/Administer projects; Create issues for create-bug-from-failure); reports return status/timestamps only, never report URL; no edit/transition existing issues; no delete links.
- Manual Testing Writes table: all **9**: `record-test-cycle-result`, `add-test-cycle-note`, `delete-test-cycle-note`, `request-evidence-upload`, `create-test-cycle`, `update-test-cycle`, `add-test-cycle-items`, `delete-test-cycle-item`, `request-evidence-report`. Include expectedResultId stale-write protection, idempotent replay `alreadyRecorded`, `result_required`, `request_conflict`, `cycle_closed`, notes attach to latest result, upload token flow (`uploadUrl`, `uploadToken`, `X-Upload-Token`, multipart `file`, allowlisted content types and size limits, evidence kinds), evidence report statuses and retry, no confirm tool, no delete-whole-cycle, no evidence download/edit/delete.
- Library Writes table: all **4**: `save-behavior-folder`, `delete-behavior-folder`, `save-behavior`, `delete-behavior`. Rules: rename keeps parent/sort order; delete only empty folder; save upserts/replaces, draft/ready, one Scenario with Given/When/Then; delete only unreferenced behavior; no archive; no coverage approval.
- Attribution: MCP writes record the connected user and self-reported client label; UI/response show `<client> as <display name>`; list exact fields from the product extraction: `get-test-cycle` item result `executedBy`, evidence `uploadedBy`; `list-test-cycle-results` `executedBy`; `list-test-cycle-notes` `authorDisplayName`; `get-release-readiness` `latestManualExecutedByJiraDisplayName` and `unreviewedAgentResults[].executedBy`.
- Exact numeric caps from the product extraction (payload caps, list defaults/maxima, max lengths) in a short "Limits" section.
- Admin Controls and Human Review section: settings path **Settings → AI agents (MCP)**, readiness card, site-wide switches, permissions, no MCP confirm/approve/mark-ready.
- Image: `testream-mcp-connect-card.png`.
- Next Steps.

- [ ] **Step 6: Update `sidebars.ts` and `static/llms.txt`**

`sidebars.ts` under **MCP & AI Agents**: `mcp/overview`, `mcp/connect-ai-client`, `mcp/browser-tool-setup`, `mcp/tools`, `mcp/use-cases`, `mcp/workflows`.

`static/llms.txt` MCP section:
```
- [Testream MCP Overview](https://docs.testream.app/mcp/overview): Connect external AI clients to Testream for Jira with Jira permissions applied.
- [Connect an AI Client](https://docs.testream.app/mcp/connect-ai-client): Set up Claude Code, OpenCode, Cursor, VS Code, or any remote HTTP MCP client.
- [Browser Tool Setup](https://docs.testream.app/mcp/browser-tool-setup): Set up browse, Playwright MCP, or Chrome DevTools MCP for agent-executed manual Test Cycle items.
- [Tools and Capability Groups](https://docs.testream.app/mcp/tools): Review the 26 read tools, 7 issue-write tools, 4 run-write tools, 9 manual-write tools, and 4 library-write tools, and the human review boundaries.
- [Use Cases](https://docs.testream.app/mcp/use-cases): Role-based examples for developers, QA leads, reviewers, and product teams.
- [Workflows and Prompts](https://docs.testream.app/mcp/workflows): Copy-ready prompts using real FORGE-APP and BACKEND-API runs.
```

- [ ] **Step 7: Verify tool coverage**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
python3 - <<'EOF'
import re, pathlib
from collections import Counter
manifest = pathlib.Path('/Users/hasanturan/Desktop/Projects/jira-test-manager/apps/forge/manifest.yml').read_text()
mcp = manifest.split('rovo:mcp:',1)[1].split('rovo:agent:',1)[0]
tools = re.findall(r'^\s+- ([a-z0-9-]+)$', mcp, re.M)
doc = pathlib.Path('docs/mcp/tools.md').read_text()
missing = [t for t in tools if f'`{t}`' not in doc]
print('tools:', len(tools), 'missing:', missing)
assert len(tools) == 50 and not missing
for phrase in ['26', '7', '4', '9', '4']:
    pass
for phrase in ['Read tools', 'Issue writes', 'Run writes', 'Manual testing writes', 'Library writes']:
    assert phrase in doc, phrase
print('OK')
EOF
```
Expected: `tools: 50 missing: []` then `OK`.

- [ ] **Step 8: Build**

```bash
cd /Users/hasanturan/Desktop/Projects/docs && npm run build
```
Expected: `[SUCCESS] Generated static files in "build"`.

- [ ] **Step 9: Commit**

```bash
git add docs/mcp static/llms.txt sidebars.ts
git commit -m "docs(mcp): document the 50-tool MCP surface and browser tool setup"
```

---

### Task 3: Rebuild `docs/mcp/use-cases.md` and `docs/mcp/workflows.md`

**Files:**
- Modify: `docs/mcp/use-cases.md`, `docs/mcp/workflows.md`
- Test: build + prompt/tool-name checks

**Interfaces:**
- Consumes: tool names and capability groups from Task 2.

- [ ] **Step 1: Rewrite `docs/mcp/use-cases.md`**

Keep the role sections and expand to cover: setup with MCP (`get-setup-guide`, `verify-setup`), triage a failed run (`list-runs`, `get-run`, `get-run-filters`, `list-test-results`, `get-test-result`, `get-test-history`), create a bug and link a run to a release, review/request PDF run reports, draft/review a BDD spec (`get-issue-quality`, `get-issue-spec`, `get-jira-issue`, `validate-gherkin`, `save-issue-spec`, `update-issue-spec`, `start-coverage-assessment`, `submit-coverage-assessment`, `attach-behaviors-to-issue`, `link-run-evidence-to-spec`, `delete-issue-spec`), BDD Library authoring (`save-behavior-folder`, `save-behavior`, `delete-behavior-folder`, `delete-behavior`), manual Test Cycle work (`create-test-cycle`, `update-test-cycle`, `add-test-cycle-items`, `delete-test-cycle-item`, `record-test-cycle-result`, `add-test-cycle-note`, `delete-test-cycle-note`, `list-test-cycle-notes`, `list-test-cycle-results`), execute a manual cycle item with an agent and proof (`get-manual-execution-guide`, `get-test-cycle`, `request-evidence-upload`, `request-evidence-report`, `get-evidence-report`), review release readiness (`get-release-readiness`), monitor quality trends (`get-quality-trends`).
- Replace images with new captures in Task 6; use alt text matching the new image content.
- Keep the role table (developers, QA leads, reviewers, product teams) and add "Connect your AI client for setup" entry point.
- Fix any `Trends & Analytics` link to `Insights`, and any old `Link evidence by Test Run ID` etc.

- [ ] **Step 2: Rewrite `docs/mcp/workflows.md`**

Keep copy-ready prompts for: triage a failed run; create a bug and link run to release; request/view a run report; record a manual cycle result and note; create/edit a cycle and add/remove behaviors; execute a manual cycle item with an AI agent and proof upload; generate/view a manual evidence report; review release readiness; check issue quality / BDD evidence; draft/update a BDD spec and assess coverage; manage BDD Library folders/behaviors.
- Use real project names `FORGE-APP` and `BACKEND-API` only as they appear in live Testream projects (verified by the live Insights list of projects on 2027-01-01). Do not invent run IDs; use placeholders like `<RUN_ID>` or ask the agent to list runs first.
- State the admin toggle needed in each recipe (exact group name: `Issue writes`, `Run writes`, `Manual testing writes`, `Library writes`).
- Include a "Before you rely on an answer" section: verify evidence in Jira, agent results are unreviewed until a person confirms, reports are viewed/downloaded in Jira, reviewers approve coverage and mark specs ready.
- Images: replace with new captures in Task 6.

- [ ] **Step 3: Verify and build**

```bash
cd /Users/hasanturan/Desktop/Projects/docs && npm run build
```
Expected: `[SUCCESS]`.
Also check no old tool-count phrases:
```bash
grep -rn "15 read\|4 issue-write\|3 run-write\|2 manual" docs/mcp || true
```
Expected: no output.

- [ ] **Step 4: Commit**

```bash
git add docs/mcp/use-cases.md docs/mcp/workflows.md
git commit -m "docs(mcp): update use cases and workflows for current tools"
```

---

### Task 4: Getting-started MCP-powered setup and current UI paths

**Files:**
- Modify: `docs/getting-started/installation.md`, `docs/getting-started/quick-start.md`, `docs/getting-started/ai-assisted-setup.md`, `docs/reporters/cli.md`
- Test: `npm run build` + grep

**Interfaces:**
- Consumes: `get-setup-guide`, `verify-setup`, `get-manual-execution-guide`, and browser-tool docs from Task 2.

- [ ] **Step 1: Update `docs/getting-started/installation.md`**

- Marketplace search name: `Testream – Test Management for Jira with MCP & Rovo` (note: if the live listing still shows the previous name, search for `Testream`).
- Open Testream: Jira project navigation → **Testream** (not `Apps → Testream`). The project page top nav is **Overview / Releases / Runs / BDD Library / Insights / Settings**. Screenshot `Example-Jira-Navigation-Bar.png` may remain if it still matches Jira project navigation; otherwise replace.
- Add a section **Set up with an AI client (MCP)** after installation:
  1. Connect an AI client as described in Connect an AI Client (`../mcp/connect-ai-client`).
  2. Ask the client: "Use `get-setup-guide` for my framework (for example Playwright, Cypress, Jest, Vitest, pytest, JUnit, .NET, Go, Jasmine, Mocha, WebdriverIO, or CLI) and CI provider (for example GitHub Actions) and give me the reporter install, CI snippet, checklist, and API key steps." Explain that `get-setup-guide` returns the reporter package, install command, CI secret name (`apiKeySecretName`), CI workflow guidance, GitHub Actions example, checklist, API key creation steps, configuration options, and docs links; it never returns an API key.
  3. Run the tests, then ask the client to call `verify-setup` for the Testream project. It returns `status: "ready"` with `latestRunAt` when a run arrived, or `"waiting_for_first_run"` when not.
  4. Mention `get-manual-execution-guide` for the manual execution playbook and Browser Tool Setup (`../mcp/browser-tool-setup`) for agent-executed manual items. State that the AI client does not hold the CI secret and its guidance should be checked against the repository.
- Fix the Rovo tip: **Settings → Projects & API keys → Get started with Rovo** in the **Set up Testream with Rovo** callout.

- [ ] **Step 2: Update `docs/getting-started/quick-start.md`**

- Add an MCP quick path table row: "You want an AI client to guide setup" → the "Set up with an AI client (MCP)" section below, and link to `../mcp/connect-ai-client`.
- Keep manual steps but fix:
  - `1. Sign up at testream.app`, `2. Open testream.app/projects (Projects)`, create/open project, copy API key. Replace the wrong screenshot (currently the old Dashboard) with the new Overview screenshot? `quick-start.md:40` should show a real Projects page or be removed; use `/img/product/testream-dashboard-overview.png` only with an Overview caption, or use no image there. Better: show the new Overview screenshot at "Confirm the Run in Jira" and remove the mislabeled image at step 1 unless we can capture the web app Projects page (we can, via browse on testream.app/projects but may need login; user's browser has login for Jira but web app login uncertain). Use no image for step 1, describe exact nav.
  - Add the missing step: in Jira, open **Testream → Settings → Projects & API keys → Add API key**, paste the key, validate, **Add Key**.
  - Step 5: **Runs** (not Test Runs), new Runs screenshot.
  - Optional paths: Rovo path and MCP path update; replace `Get Started with Rovo` wording.
  - Add a "Set up with an AI client (MCP)" section with the same `get-setup-guide` / `verify-setup` flow, shorter than installation.
- Add a checklist of first proof items (status/pass rate, failed tests, metadata, branch/commit, artifacts).

- [ ] **Step 3: Update `docs/getting-started/ai-assisted-setup.md`**

- Keep the Rovo Setup Agent steps with corrected path: open the **Testream** project page → **Settings → Projects & API keys** → **Get started with Rovo** (callout **Set up Testream with Rovo**).
- Replace the API key step: create project at `testream.app/projects`, copy key, then add it in Jira **Settings → Projects & API keys → Add API key**.
- Replace "Testream dashboard" with **Overview** and "Test Runs" with **Runs**.
- Add a section **Set up with an external AI client (MCP)**: same flow using `get-setup-guide` with framework + CI provider, run tests, `verify-setup`, `get-manual-execution-guide`. Explain the difference: Rovo Setup Agent is in Jira; external MCP clients need a connected AI client and Admin Hub exposure (link to `/mcp/connect-ai-client`).
- Replace images with new Custom UI captures from Task 6 where applicable; remove old API Key Management screenshot references.

- [ ] **Step 4: Update `docs/reporters/cli.md`**

Change the API key line from `testream.app → Settings → API Keys` to: create the Testream project at [testream.app/projects](https://testream.app/projects) and add its API key in the Jira Testream project page under **Settings → Projects & API keys → Add API key**. Keep the rest.

- [ ] **Step 5: Verify and build**

```bash
cd /Users/hasanturan/Desktop/Projects/docs && npm run build
grep -rn "Apps → Testream\|Get Started with Rovo\|Test Runs\|Settings → API Keys" docs/getting-started docs/reporters/cli.md || true
```
Expected: build `[SUCCESS]`; grep returns no outdated path strings (words used as natural terms like "test runs" in prose are fine; check only old UI labels).

- [ ] **Step 6: Commit**

```bash
git add docs/getting-started docs/reporters/cli.md
git commit -m "docs: add MCP-powered setup and current Testream navigation"
```

---

### Task 5: Page-by-page current-UI fixes

**Files:**
- Modify: `docs/features/test-run-details.md`, `docs/features/release-management.md`, `docs/features/release-visibility.md`, `docs/features/test-suite-changes.md`, `docs/features/issue-creation.md`, `docs/features/failure-inspection.md`, `docs/features/bdd-gherkin-specs.md`, `docs/features/bdd-coverage-agent.md`, `docs/features/bdd-library.md`, `docs/features/artifact-storage.md`, `docs/features/pdf-reports.md`, `docs/features/test-run-summaries-in-jira-issues.md`, `docs/features/rovo-setup-agent.md`, `docs/intro.md`, `docs/jira-integration/overview.md`, `docs/jira-integration/usage.md`, `docs/mcp/connect-ai-client.md`, `docs/mcp/use-cases.md`
- Test: build + grep + alt-text check

- [ ] **Step 1: Apply the exact fixes**

Apply every row in the design §7.3.3 table and the docs audit:
- `test-run-details.md`: rewrite around **Runs → run**, `Run results` card fields, `Release and report` → `Evidence actions` (`Manage link` / `Link release` / `Open release`), `Test suite changes` + `View diff`, page action `Explore changes`, `Create issue` on failed tests.
- `release-management.md`: **Releases** list is a readiness table across connected projects with status filters and **Open release →**; release filter on **Runs** is a chip; run linking path is Run detail → **Release and report → Evidence actions → Linked release → Manage link / Link release**; replace old release-list and Link-to-release modal screenshots.
- `release-visibility.md`: there is no top-level "Release Visibility" nav item; path is **Releases → Open release →** release detail board (Release readiness, Evidence mix, Issue coverage, Linked cycles, Awaiting review, Linked runs). Update alt text for coverage images.
- `test-suite-changes.md`: **View diff** (not View Details), **Explore changes** on run detail, `Test Suite Changes` modal with Added/Removed/Unchanged tabs and chips; replace old screenshots (including the one with `/Users/...` path).
- `issue-creation.md`: row action **Create issue**, modal **Create Issue from Failed Test** with Issue Type / Summary / Description and button **Create Issue**; no Project selector; replace old screenshot.
- `failure-inspection.md`: replace old run-detail crop screenshot; align labels with new Run detail.
- `bdd-gherkin-specs.md`: action **Link test evidence**, modal field **Test run reference**, button **Link evidence**; replace old Jira screenshot (mask personal name/KAN-77).
- `bdd-coverage-agent.md`: replace old `testream-bdd-coverage-agent.jpeg` (old panel + Hasan TURAN + KAN-77) with a clean current capture; keep verdict/reviewer content.
- `bdd-library.md`: add hybrid Gherkin editor (**Write**/**Preview**, templates, step composer, validation) and **New Folder** action; verify current Custom UI screenshot.
- `artifact-storage.md`: add Jira entry point **Settings → Projects & API keys → Private artifact storage → Manage storage ↗** (opens `testream.app/storage`); replace/redact web console screenshots (remove "Hasan", internal Jira URLs, API key prefixes, old nav).
- `pdf-reports.md`: remove `Not generated` row if not visible in current UI; fix alt text; replace screenshot if it does not match.
- `test-run-summaries-in-jira-issues.md`: verify panel labels (`Test Run Summary`, `Project`, `Branch`, `Executed`, `Commit`, `Match`, `Open Test Run ↗`, `View Suite Changes`); optional empty state `No Test Run Found` + `Draft with Rovo`.
- `rovo-setup-agent.md`: path **Settings → Projects & API keys → Get started with Rovo** (callout **Set up Testream with Rovo**); "dashboard or Test Runs" → **Overview** / **Runs**; replace 3 old screenshots.
- `intro.md`: replace old Overview screenshot; update Marketplace name to `Testream – Test Management for Jira with MCP & Rovo`; replace "Trends & analytics" with **Insights**; update "Explore automated evidence" link to `./features/overview`; add MCP overview and settings/API key notes.
- `jira-integration/overview.md`: Dashboard → Overview, Trends → Insights, Marketplace name/URL → `https://marketplace.atlassian.com/apps/3048460704`.
- `jira-integration/usage.md`: open Testream from Jira project navigation; Overview/Insights names; new nav/tabs and Settings tabs.
- `mcp/connect-ai-client.md` line about API keys → **Settings → Projects & API keys → Add API key**.
- `mcp/use-cases.md` Trends & Analytics → **Insights**.

- [ ] **Step 2: Verify old strings are gone**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
grep -rn "Trends & Analytics\|View Latest Run\|View Diff Details\|Back to Dashboard\|API Key Management\|Show setup details\|Automated Test Management for Jira\|Create Issue.*Project\|Link evidence by Test Run ID" docs src static docusaurus.config.ts | grep -v superpowers || true
```
Expected: no output (except historical/redirect strings if intentionally kept; justify each).

- [ ] **Step 3: Build, fix broken links**

```bash
cd /Users/hasanturan/Desktop/Projects/docs && npm run build
```
Expected: `[SUCCESS] Generated static files in "build"`.

- [ ] **Step 4: Commit**

```bash
git add docs
git commit -m "docs: align feature and Jira integration pages with the Custom UI"
```

---

### Task 6: Capture and replace screenshots from the PROD Testream Jira space

**Files:** all `static/img/product/*` and referenced `static/img/jira/*` listed in the design §7.3.4; alt text in the pages from Tasks 1–5.

**Capture rules:**
- Use the provided Chrome tab through `browse` (the Testream app in `testream.atlassian.net`, project KAN). Do not modify Jira data. Open modals only, never submit.
- App base URL: `https://testream.atlassian.net/jira/software/projects/KAN/apps/3cc40cdd-3d74-4f88-b362-89846378b033/c44d0100-60bd-42e5-b4f0-9232e41ecf4c`
  - `/` Overview (`/?release=10134` = MCP-BDD-2026.12), `/releases`, `/releases/<versionId>`, `/runs`, `/runs/<runId>`, `/bdd-library`, `/bdd-library?tab=cycles`, `/bdd-library/cycles/64865777-da4c-418d-be34-da0334302d42` (add `?mode=review&item=<id>` for Review), `/insights`, `/settings`, `/settings?tab=mcp`.
- Capture the Forge iframe content (not Jira chrome) using `browse.emulate` to make the app ≈1300 CSS px wide, `browse.screenshot` with `scale: "device"` and the iframe snapshot ref, then resize to the existing image dimensions (website/features 1600×900; docs product images keep their existing aspect, e.g. 1600×900 or their current ratio). Crop out unrelated panels, menus, personal names, API key tables, and unrelated chrome.
- Allowed: owner initials `HT`. Not allowed: full names, emails, API keys/prefixes, internal Jira keys, internal URLs, local paths. If a table shows API key prefixes or personal data, crop above it or mask it.
- Verify each captured image by reading it back with the `read` tool before using it.

- [ ] **Step 1: Capture the core project-page states**

Capture at least: Overview (`/?release=10134`), Releases list, Release detail, Runs list, Run detail (BACKEND-API or FORGE-APP run), Test suite changes modal (`View diff`), Create Issue from Failed Test modal (`Create issue`), BDD Library Behaviors (`/bdd-library`), BDD Library Test cycles (`/bdd-library?tab=cycles`), Cycle detail Execute, Cycle detail Review, Insights, Settings Projects & API keys (crop before API key table or mask prefixes), Settings AI agents (MCP) (`/settings?tab=mcp`), Rovo setup modal (`/settings` → `Get started with Rovo`, do not click `Open Rovo`).
- If a screen needs data that is not present without writing to Jira, use the closest read-only state and note it; do not create data.

- [ ] **Step 2: Replace diagram/product images by mapping**

| Docs file | Target screen / source |
|---|---|
| `static/img/product/testream-dashboard-overview.png` | Overview (`/?release=10134`), `testream.atlassian.net` PROD |
| `static/img/product/testream-test-runs.png` | Runs list |
| `static/img/product/testream-run-details-overview.png` | Run detail |
| `static/img/product/testream-failure-inspection.png` | Run detail failed tests section |
| `static/img/product/testream-test-suite-diff.png` | Run detail + Test suite changes modal |
| `static/img/product/testream-create-issue-from-failure.png` | Run detail + Create Issue from Failed Test modal |
| `static/img/product/testream-trends-overview.png` | Insights page |
| `static/img/product/testream-release-list.png` | Releases list |
| `static/img/product/testream-release-visibility.png` | Release detail |
| `static/img/product/testream-release-coverage.png` | Release detail Issue coverage |
| `static/img/product/testream-release-coverage-details.png` | Release detail Issue coverage expanded (or remove if duplicate and update the page) |
| `static/img/product/testream-bdd-library.png` | BDD Library Behaviors |
| `static/img/product/testream-test-cycles-list.png` | BDD Library Test cycles |
| `static/img/product/testream-test-cycle-details.png` | Cycle detail (Execute) |
| `static/img/product/testream-test-cycle-behavior.png` | Cycle detail item (Review / Execute) |
| `static/img/product/testream-rovo-setup-agent.png` | Settings Projects & API keys with "Set up Testream with Rovo" (or Rovo Setup Agent capture if current) |
| `static/img/product/testream-rovo-setup-dialog.png` | SetupRovoModal (framework/CI selection) |
| `static/img/product/testream-rovo-setup-selection.png` | SetupRovoModal selection state |
| `static/img/product/testream-bdd-specs.png` | Current Jira BDD Specs issue panel (mask personal name / KAN-77 or use neutral issue) |
| `static/img/product/testream-bdd-rovo-dialog.png` | Current Rovo BDD Coverage Agent panel (mask KAN-77) or remove if not reproducible |
| `static/img/product/testream-bdd-coverage-agent.jpeg` | Current Jira BDD Specs + Rovo BDD Coverage Agent (mask full name/KAN-77) |
| `static/img/product/testream-issue-test-summary.png` | Current Jira Test Run Summary issue panel |
| `static/img/product/testream-pdf-report.png` | New run detail "Release and report / Evidence actions" crop, or a generated PDF capture |
| `static/img/product/testream-mcp-connect-card.png` | Settings → AI agents (MCP), Settings page (mask MCP URL if desired) |
| `static/img/product/testream-mcp-connect-expanded.png` | Settings → AI agents (MCP) → Setup guide expanded |
| `static/img/product/testream-mcp-failed-run.png` | Run detail of a failed run (BACKEND-API if available) |
| `static/img/product/testream-mcp-run-summary.png` | Run detail/summary for a successful run (FORGE-APP if available) |
| `static/img/product/testream-mcp-issue-write.png` | A spec/assessment authored through MCP showing client label + acting Jira user; if not reproducible, remove this image from MCP pages and keep `testream-bdd-specs.png` for Rovo |
| `static/img/jira/Add-Api-Key.png` | Current Settings → Projects & API keys → Add API key modal (mask key input) |
| `static/img/jira/Trends-Screenshot-2.png`, `Trends-Screenshot-3.png` | New Insights captures, or delete these references and use `testream-trends-overview.png` only |
| `static/img/jira/Releases-Create-Issue-Screenshot.png` | New run detail Link release modal (if modal is read-only to open; otherwise capture Linked release state) |
| `static/img/jira/Test-Run-Details-Linked-BDD-Test-Cycle.png` | New run detail Release and report section showing linked release/cycle |
| `static/img/jira/Test-Suite-Changes-Details.png` | New Test Suite Changes modal |
| `static/img/jira/Artifact-Storage-*.png`, `static/img/jira/Artifact-Storage-Projects.png`, product artifact-storage images | Check current web console; mask "Hasan", API key prefixes, internal URLs; replace old-style testream web nav if needed |
| `static/img/jira/Example-Jira-Navigation-Bar.png`, `BDD-Gherkin-Add-Jira-Issue.png` | Keep if they still show the current Jira navigation/issue apps menu; otherwise replace |

- [ ] **Step 3: Verify every image reference exists, no duplicate misrepresentation, no PII**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
python3 - <<'EOF'
import re, pathlib
missing = []
for p in list(pathlib.Path('docs').rglob('*.md')) + list(pathlib.Path('src').rglob('*.tsx')):
    if 'superpowers' in p.parts: continue
    text = p.read_text(errors='ignore')
    for m in re.finditer(r'/img/[A-Za-z0-9_./-]+', text):
        f = pathlib.Path('static') / m.group(0).lstrip('/')
        if not f.exists(): missing.append((str(p), m.group(0)))
print('missing:', missing)
assert not missing
EOF
grep -rn "Hasan TURAN\|hturandev.atlassian.net\|tm_DBXEPS4pE" docs src static || true
```
Expected: `missing: []`; grep prints only internal `docs/superpowers` text (not public docs) or nothing.

- [ ] **Step 4: Build and check image files**

```bash
cd /Users/hasanturan/Desktop/Projects/docs && npm run build
```
Expected: `[SUCCESS]`.

- [ ] **Step 5: Commit**

```bash
git add static/img docs
git commit -m "docs: refresh screenshots from the current Custom UI on PROD"
```

---

### Task 7: Docs homepage, config, AGENTS, llms.txt, final verification

**Files:**
- Modify: `src/pages/index.tsx`, `docusaurus.config.ts`, `static/llms.txt`, `AGENTS.md`
- Test: `npm run build`, `npm run typecheck`, `npm run test:indexnow`, meta description checks, grep checks

- [ ] **Step 1: Update `src/pages/index.tsx`**

- `MARKETPLACE_URL` → `https://marketplace.atlassian.com/apps/3048460704`.
- ProofSection first link `/features/dashboard` → `/features/overview`; image stays `/img/product/testream-dashboard-overview.png` (new Overview capture) with alt `Testream Overview page showing release readiness, review queue, and quality trend widgets`.
- Capability card "Automated evidence" link → `/features/overview`.
- Add an MCP entry point near the hero or before the capability grid: a compact card/section with the line
  `Connect Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP MCP client to 50 Testream tools.`
  and code snippet
  `claude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>`
  linking to `/mcp/overview` and `/mcp/connect-ai-client`. Keep the existing hero CTA `Install Testream for Jira`.
- Head metadata: keep title/description, update keywords to include `Testream MCP`, `Jira MCP server`, `AI agents for Jira`, `MCP test management`; canonical unchanged.

- [ ] **Step 2: Update `static/llms.txt`**

- Line 5: `- [Atlassian Marketplace listing](https://marketplace.atlassian.com/apps/3048460704): Testream – Test Management for Jira with MCP & Rovo.`
- Getting started: add `- [AI-Assisted Setup](https://docs.testream.app/getting-started/ai-assisted-setup): Use the Rovo Setup Agent or an external AI client with MCP setup tools.`
- Jira workflows: replace Dashboard with Overview, add Insights; mention Insights page.
- MCP section: the 6 links with 50 tools / 5 groups (from Task 2).
- Keep every URL matching a real doc route.

- [ ] **Step 3: Update `AGENTS.md`**

- Marketplace listing name → `Testream – Test Management for Jira with MCP & Rovo` (or note current live name until Marketplace update).
- "all five `docs/mcp/*.md` pages" → "all six `docs/mcp/*.md` pages".
- Add note that all public Marketplace links use `https://marketplace.atlassian.com/apps/3048460704` (ID-only).
- Do not alter repository rules unrelated to this change.

- [ ] **Step 4: Run full verification**

```bash
cd /Users/hasanturan/Desktop/Projects/docs
npm run build
npm run typecheck
npm run test:indexnow
```
Expected: build `[SUCCESS]`, typecheck exit 0, Node test runner passes.

Meta description check for the six MCP pages + getting-started + renamed pages:
```bash
python3 - <<'EOF'
import re, pathlib
for rel in ['mcp/overview','mcp/connect-ai-client','mcp/browser-tool-setup','mcp/tools','mcp/use-cases','mcp/workflows','getting-started/installation','getting-started/quick-start','getting-started/ai-assisted-setup','features/overview','features/insights']:
    f = pathlib.Path('docs') / (rel + '.md')
    m = re.search(r'^description:\s*(.+)$', f.read_text(), re.M)
    desc = m.group(1).strip() if m else ''
    print(rel, len(desc), 'OK' if 150 <= len(desc) <= 160 else 'OUTSIDE 150-160')
EOF
```
Expected: every tuned MCP/getting-started page 150–160 or explicitly adjusted to its existing target; no page is missing a description.

Stale-string check:
```bash
grep -rn "Automated Test Management for Jira\|Trends & Analytics\|API Key Management\|Back to Dashboard\|Show setup details\|15 read\|4 issue-write\|3 run-write" docs src static docusaurus.config.ts | grep -v superpowers || true
```
Expected: no output.

- [ ] **Step 5: Commit**

```bash
git add src/pages/index.tsx static/llms.txt AGENTS.md
git commit -m "docs: promote MCP on the docs homepage and align docs metadata"
```

---

### Task 8: Deployment handoff (only with owner approval)

- [ ] **Step 1:** Report the branch, commits, build results, and changed files to the owner.
- [ ] **Step 2:** After explicit approval, push the branch, open a PR against `main`, merge, and run the **Deploy to GitHub Pages** workflow (`workflow_dispatch`), or let the owner do it.
- [ ] **Step 3:** Verify live:
  - `https://docs.testream.app/mcp/tools` contains `50 tools`, `read`, `26`, `save-behavior`, `delete-issue-spec`.
  - `https://docs.testream.app/mcp/browser-tool-setup` returns 200.
  - `https://docs.testream.app/features/overview` and `/features/insights` return 200; `/features/dashboard` and `/features/trends-analytics` redirect to them.
  - `https://docs.testream.app/llms.txt` contains "Browser Tool Setup" and "26 read tools".
  - Docs homepage shows the new Overview screenshot and MCP CTA.

---

## Self-Review

**1. Spec coverage:** The design's docs goals are covered: MCP rebuild (Task 2), getting-started MCP-powered setup (Task 4), Overview/Insights renames with redirects (Task 1), page-by-page fixes (Task 5), screenshots from PROD with masking (Task 6), homepage/config/llms/AGENTS (Task 7), deployment gate (Task 8).

**2. Step scan:** Each task has exact files, exact commands, and expected outcomes. No TBD placeholders.

**3. Type consistency:** Route ids (`features/overview`, `features/insights`), tool group names (`Read tools`, `Issue writes`, `Run writes`, `Manual testing writes`, `Library writes`), and counts (`26/7/4/9/4`) are used consistently across tasks and tests.

**4. Review Focus:** The five failure modes (tool drift, link breakage, old-UI strings, sensitive data, meta description drift) each have a command/check in Tasks 2, 5, 6, 7.

**5. Proportion:** This plan names files, commands, and content requirements rather than transcribing final prose; exact copy is derived from product source during execution.

---

## Review follow-up (2027-01-01 owner feedback)

After reviewing the local preview, the owner asked for these additions, all implemented on the same branch:

- Rewrite `docs/intro.md`, especially the opening, so it covers the full product (automated CI evidence, BDD Specs/Library, Test Cycles, Release Visibility, Rovo, and Testream MCP), not only automated tests.
- Make copyable prompts obvious in `getting-started/installation.md#set-up-with-an-ai-client-mcp` and other setup pages.
- Fix broken numbered-list formatting in `getting-started/ai-assisted-setup.md`, `features/release-management.md`, and `features/test-cycles.md`.
- Split external AI-client setup out of `getting-started/ai-assisted-setup.md` into the new `getting-started/mcp-assisted-setup.md`; add it to `sidebars.ts` and `static/llms.txt`.
- Show a screenshot for MCP setup (`testream-mcp-connect-card.png`) and a Connect-an-AI-client-specific screenshot (`testream-mcp-connect-section.png`) on `mcp/connect-ai-client.md`.
- Link `browser-tool-setup.md` to `connect-ai-client#browser-tool-for-manual-execution` and keep the reverse links.
- Replace the BDD Specs screenshot with a current capture from Jira issue KAN-253 and recreate `testream-mcp-issue-write.png` from it.
- Extend `features/bdd-coverage-agent.md` with the MCP assessment path.
- Extend `features/bdd-library.md` with the New behavior modal (Templates, Format, validation, step composer, folders, delete rules) and new screenshots.
- Deep-dive and expand `features/test-cycles.md`, split into `test-cycle-execution.md` and `test-cycle-review.md`, and explain how BDD Library + Test Cycles drive release management and ship confidence.
- All new screenshots come from the PROD Testream Jira space; owner initials are allowed, real MCP URL is shown on Connect screenshots, and full names/internal keys/API key prefixes/local paths remain masked.

Verification re-run after these changes: `npm run build` `[SUCCESS]`, `npm run typecheck` exit 0, `npm run test:indexnow` 3 passed, 50/50 manifest tools documented, no missing images, tuned page descriptions 150–160 chars, no stale strings.
