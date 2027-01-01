---
title: Testream MCP and current-UI adoption upgrade design
description: Design for bringing the Atlassian Marketplace listing, testream.app, and docs.testream.app up to the shipped 50-tool Testream MCP, Rovo agents, and Custom UI, and for distributing Testream MCP.
unlisted: true
---

# Testream Adoption Upgrade — Design

> Date: 2027-01-01
> Status: Draft for approval (no public changes made yet)
> Repositories:
> - Docs: `/Users/hasanturan/Desktop/Projects/docs` (docs.testream.app, `main` at `f50ad8f`; the obsolete `docs/kan-176-mcp-capabilities` branch is disregarded and will be deleted by the owner)
> - Product / website: `/Users/hasanturan/Desktop/Projects/jira-test-manager` (`main` at `d1e32f7c`; website in `apps/web`)
> - Marketplace app `3048460704`: [Testream on Atlassian Marketplace](https://marketplace.atlassian.com/apps/3048460704/testream-release-evidence-test-management-for-jira)
> Companions:
> - Marketplace copy pack: `/Users/hasanturan/Desktop/Projects/jira-test-manager/docs/marketing/2027-01-01-testream-marketplace-mcp-copy-pack.md`
> - MCP distribution guide: `/Users/hasanturan/Desktop/Projects/jira-test-manager/docs/mcp/2027-01-01-testream-mcp-distribution-guide.md`

## 1. Intent and why

**Top-priority outcome (user decision, 2027-01-01): more Atlassian Marketplace installs from people who do not already know Testream.** All other work serves discovery, first evaluation, and installation.

Testream has moved far ahead of everything a stranger can see:

- Product: 50 MCP tools in 5 capability groups (26 read, 7 issue writes, 4 run writes, 9 manual testing writes, 4 library writes), remote MCP through Atlassian's Forge gateway, 2 Rovo agents (BDD Coverage Agent, Testream Setup Agent), agent-executed manual tests with reviewer confirmation, PDF evidence reports, 12 native reporters/CLI, and a new Custom UI project page (KAN-236..248) with Overview / Releases / Runs / BDD Library / Insights / Settings.
- Marketplace listing: 0 mentions of "MCP" or "AI agents"; 5 installs; 0 reviews; no category; v7.0.0 release notes say "Minor version update".
- testream.app: 0 visible mentions of MCP on `/features` and `/pricing`; one MCP mention in JSON-LD; all 25 website screenshots predate the Custom UI; `apps/web/public/llms.txt` still says "15 read, 4 issue-write, and 3 run-write tools".
- docs.testream.app: live site still serves the pre-KAN-176 MCP pages (four groups, no library writes, no browser-tool page). The local docs branch already has the 50-tool rewrite but was never merged or deployed.

The user's instruction is to upgrade all of these, including a holistic docs pass for old Forge UI references and screenshots, and to create a doc covering where Testream MCP can be distributed.

**User decisions on 2027-01-01:**

- Approach 3 is the path: upgrade all owned surfaces and include external agent-discovery distribution.
- Do the work in this order: **docs.testream.app first, then testream.app, then the Jira Marketplace listing**.
- Redefine the public stack instead of preserving existing constraints. The public app name is likely to change; the recommended Marketplace name `Testream – Test Management for Jira with MCP & Rovo` is approved.
- Docs getting-started pages must add the MCP-powered setup path (the MCP has setup/workflow tools such as `get-setup-guide`, `verify-setup`, and `get-manual-execution-guide`).
- New screenshots must come from the PROD Testream Jira space via the provided browse tab, cropped to relevant product detail. The owner's initials ("HT") in screenshots are acceptable.
- Existing brand/SEO docs are inputs, not frozen constraints. Keep facts truthful and public surfaces consistent.
- **No public changes until the design is approved and executed.** Do not deploy or update the Marketplace portal until the owner enables it.

Use subagents for information gathering; the main agent keeps the design and the cross-surface context consistent and does the edits.

## 2. Goals

1. **Marketplace listing** becomes findable and credible for `MCP`, `test management for Jira`, `Rovo`, and AI-agent searches: exact copy pack with MCP in name/tagline/highlights/More details/media/release notes, category `Testing & QA`, refreshed Custom UI media.
2. **testream.app** tells the MCP story visibly: a new `/features/mcp` feature page, a new `/jira-mcp` SEO landing page, MCP in header/footer/homepage/Feature Atlas/FAQ/JSON-LD/`llms.txt`, and fresh Custom UI screenshots.
3. **docs.testream.app** is current: deploy the 50-tool MCP docs; rewrite "Dashboard" → **Overview** and "Trends & Analytics" → **Insights** (with redirects); fix every old UI path/label; replace old UI and leaking screenshots with new Custom UI captures from the provided PROD Testream Jira space; fix Marketplace name/URL drift.
4. **External MCP distribution** is documented and ready to execute: Official MCP Registry, Claude Connectors Directory, Glama + awesome-remote-mcp-servers, GitHub MCP Registry, PulseMCP, mcpservers.org, plus blocked/paid channels and exact submission assets.
5. **Verification** is mechanical and repeatable: builds and tests pass, character limits are checked, links resolve, and live state can be compared before/after.

## 3. Non-goals and anti-goals

Non-goals:

- No product/backend code changes, MCP tool changes, pricing changes, or plan-gating changes.
- No Marketplace portal edits by the agent (the publisher account is the user's; copy pack is a prepared handoff).
- No external account submissions by the agent; the distribution guide gives the user exact steps, forms, and `server.json`.
- No newly invented product claims, customer stories, review counts, or install numbers.
- No mass expansion of SEO pages beyond the one MCP landing page and MCP additions to existing pages.
- No change to the existing public URLs without redirects.

Anti-goals (failure even if technically done):

- Publishing screenshots or copy that show personal names, emails, API key prefixes, internal Jira keys, internal Jira URLs, or local file paths (for example `/Users/hasanturan/...`).
- Documenting future or unshipped features, or claiming that Rovo/agents approve their own results.
- Letting the docs still describe the old UI Kit after the upgrade.
- Breaking the docs build (`onBrokenLinks: 'throw'`, `onBrokenMarkdownLinks: 'throw'`) or existing tests.

## 4. What stays true and what is re-opened

**Re-opened by the owner on 2027-01-01:** existing public naming, the Marketplace listing name, website copy and visuals, docs navigation/page names, and earlier brand/SEO constraints are not frozen. The public stack is being re-imagined and improved, and the Jira app/Marketplace name is likely to change. Earlier `AGENTS.md` and marketing docs describe the old state; where they conflict with this design, this design wins.

**Approved public name:** `Testream – Test Management for Jira with MCP & Rovo` (51/60 chars) for the Marketplace listing. Until that listing is updated, public links use the ID-only URL `https://marketplace.atlassian.com/apps/3048460704` so no page depends on the slug.

**Product facts that must stay accurate (not constraints on ambition, but on claims):**

- MCP: **50 tools** in 5 capability groups — Read 26 (on by default), Issue writes 7, Run writes 4, Manual testing writes 9, Library writes 4 (all four write groups off by default). Only Jira site admins change switches. Every call runs as the connected user with Jira permissions. No MCP tool confirms results, approves coverage, marks specs ready, returns signed URLs, or exposes API keys.
- Rovo assists with setup and BDD evidence assessment; a person reviews and decides. A passing test does not prove coverage.
- Product names in the UI: **Testream for Jira**, **Testream MCP**, **BDD Specs**, **BDD Library**, **BDD Coverage Agent**, **Testream Setup Agent**, **Test Cycles**, **Release Visibility**, **Test Run Details**, **Test Suite Changes**. New UI page names: **Overview**, **Releases**, **Runs**, **BDD Library**, **Insights**, **Settings** (tabs **Projects & API keys**, **AI agents (MCP)**).
- Project-based pricing, never per-seat; Free for one Jira project. Marketplace tagline/More details keep pricing out, per Marketplace best practice.
- Public docs and screenshots must not contain real personal full names, emails, API keys or key prefixes, internal Jira ticket keys, internal Jira URLs, local machine paths, or unrelated Jira chrome. Owner initials ("HT") are acceptable per the owner. Use placeholders such as `TESTREAM_API_KEY` and `<MCP_URL_FROM_SETTINGS>`.
- Truthfulness on claims: no invented customer quotes, install counts, review counts, certifications, or competitor limitations. Marketplace field limits are platform limits (name ≤60, tagline ≤130 no final punctuation, summary ≤250, 3 highlights with title ≤50/description ≤220, More details 250–1000, release summary ≤80, release notes ≤1000, 2 categories, 4 keywords, hero 960×600, highlights 1840×900).
- Docs build must pass (`onBrokenLinks: 'throw'`, `onBrokenMarkdownLinks: 'throw'`); every image has descriptive alt text; page meta descriptions for tuned pages remain 150–160 rendered chars; new public pages are lowercase kebab-case and added to `sidebars.ts`.

## 5. Evidence (1 January 2027)

### 5.1 Marketplace listing

- Live name: `Testream – Release Evidence & Test Management for Jira` (54 chars); tagline 99 chars; summary 213 chars; 3 highlights; 8 media items; **5 installs**, **no reviews**, version **7.0.0** (Jan 1, 2027), payment model **Free**, **no category listed**, tag `atlassian-rovo` only, release notes **"Minor version update"**.
- **Zero** occurrences of `MCP`, `AI`, `Claude`, `Cursor`, `Copilot` anywhere on the listing.
- Marketplace search (Relevance, no filters):
  - `MCP`: 619 matches. BesTest is #5, AssertThat ATM #138, Zephyr #219, Appsvio #273; **Testream is absent from all 35 result pages**. Every top-10 result has `MCP` in the app name.
  - `test management MCP`: **Testream #83 (page 5)**. Top 10 are dominated by "Test Management for Jira" titles; BesTest is #5.
  - `test management`: Testream is not in the top 18 shown.
- Competitor evidence: BesTest uses the name `BesTest - Requirements & Test Management for Jira with MCP` and the highlight `Manual, automated and agentic testing with MCP`; AssertThat uses `AI Test Management for Jira & Rovo` and names Claude/Cursor/Codex; Appsvio names Claude/Claude Code/Codex/Cursor; Zephyr lists SmartBear MCP.

### 5.2 testream.app (product repo `apps/web`)

- Visible copy: 0 mentions of MCP in `feature-pages.ts`, `seo-pages.ts`, `home-page-content.ts`, `feature-atlas-content.ts`, `jira-native-showcase.tsx`, header/footer. MCP appears only in `apps/web/public/llms.txt` and in `apps/web/src/lib/seo-jsonld.ts` (`featureList` entries include `External AI client access with Testream MCP`, `Jira-permission-aware MCP tools for Claude Code, OpenCode, Cursor, and VS Code`, `Admin-controlled MCP read, issue-write, and run-write capability groups`, `MCP run writes for Jira bug creation, result links, and release links`).
- `FEATURE_PAGE_LAST_MODIFIED = "2026-08-26"` (`apps/web/src/lib/feature-pages.ts:5`); `SEO_PAGE_LAST_MODIFIED = "2026-08-26"` (`apps/web/src/lib/seo-pages.ts:6`). 15 feature pages, 36 SEO landing pages, none about MCP.
- `apps/web/public/llms.txt` still says "Review the 15 read, 4 issue-write, and 3 run-write tools" (line 34) and names the Marketplace listing "Testream – Automated Test Management for Jira" (lines 1, 93).
- `apps/web/src/components/seo/seo-landing-page.tsx:35` also says `Testream – Automated Test Management for Jira`.
- Screenshot audit (all 25 files under `apps/web/public/screenshots/`, all committed 2026-07-12 to 2026-08-26, before the Custom UI merge `82c3dce2` on 2026-12-31):
  - **0 show the new Custom UI**.
  - **10 are old UI Kit project-page screens**: `overview/overview.webp` (also homepage OG image), `features/automated-test-reporting.webp`, `features/release-visibility.webp`, `features/release-intelligence.webp` (orphan media key), `features/bdd-library.webp`, `features/test-cycles.webp`, `features/failure-inspection.webp`, `features/issue-creation.webp`, `features/trends-analytics.webp`, `features/rovo-setup-agent.webp` (old "API Key Management" page).
  - **3 are marketing artwork containing old UI**: `marketing/hero-release.webp`, `marketing/highlight-trends.webp`, `marketing/support-test-cycles.webp`.
  - **3 leak personal/internal data**: `features/test-suite-changes.webp` shows `/Users/hasanturan/Desktop/Projects/jira-test-manager/...`; `features/bdd-specs.webp` shows `Hasan TURAN` + `KAN-77`; `features/bdd-rovo-agent.webp` shows `Hasan TURAN`, `HT`, `KAN-77`.
  - **2 more show `HT` initials + internal keys** (recommended recapture for internal keys; the `HT` initials themselves are acceptable to the owner per the 2027-01-01 decision): `features/test-run-summaries.webp`, `marketing/highlight-jira.webp`.
  - Keep (not the project page / no UI): `features/artifact-storage.webp`, `features/pdf-reports.webp`, `features/integrations.webp`, `marketing/highlight-bdd.webp`, `marketing/support-suite-changes.webp`, `marketing/support-failure-to-jira.webp`, `marketing/support-integrations.webp`.
- User decision (2027-01-01): all old-UI visuals are definitely being updated; initials "HT" in screenshots are acceptable; full personal names, API keys, internal URLs/keys, and local paths are still masked.

### 5.3 docs.testream.app

- Base is `main` at `f50ad8f`. The abandoned branch `docs/kan-176-mcp-capabilities` is disregarded and will be deleted by the owner; nothing depends on it.
- `main` and the live site both serve the pre-50-tool MCP docs: **four capability groups** with **15 read, 4 issue writes, 3 run writes, and 2 manual testing writes**; no `save-behavior`, `delete-issue-spec`, `request-evidence-upload`, `create-test-cycle`, `request-evidence-report`, `validate-gherkin`, or Browser Tool Setup page; no KAN-253 acting-user attribution.
- Deployment is manual (`workflow_dispatch` in `.github/workflows/deploy.yml`), triggered after `main` changes.
- `npm run build` on `main` was checked on 2027-01-01 and succeeds.
- Screenshot audit of the 40 images referenced by public docs (performed on the branch's files; on `main` the 13 MCP images from the branch are reverted to old UI Kit versions, so the stale set is larger):
  - **All project-page captures on `main` are old UI Kit**, including `testream-dashboard-overview.png` (intro, dashboard, quick-start, docs homepage), `testream-test-runs.png`, `testream-trends-overview.png`, `testream-release-list.png`, `testream-run-details-overview.png`, `testream-failure-inspection.png`, `testream-test-suite-diff.png`, `testream-create-issue-from-failure.png`, `testream-rovo-setup-*.png`, `testream-bdd-library.png`, `testream-test-cycles-list.png`, `testream-test-cycle-details.png`, `testream-test-cycle-behavior.png`, `testream-release-visibility.png`, `testream-release-coverage*.png`, `testream-pdf-report.png`, `testream-mcp-connect-card.png`, `testream-mcp-connect-expanded.png`, `testream-mcp-failed-run.png`, `testream-mcp-run-summary.png`, `testream-mcp-issue-write.png`, and `/img/jira/Add-Api-Key.png`, `Releases-Create-Issue-Screenshot.png`, `Test-Run-Details-Linked-BDD-Test-Cycle.png`, `Test-Suite-Changes-Details.png`, `Trends-Screenshot-2.png`, `Trends-Screenshot-3.png`, `testream-bdd-coverage-agent.jpeg`.
  - **Misrepresented**: `testream-mcp-issue-write.png` is byte-identical to `testream-bdd-specs.png` and shows Rovo attribution ("Created by Jira user via rovo"), not an MCP write. `testream-release-coverage-details.png` is near-identical to `testream-release-coverage.png` and its alt text overclaims.
  - **Redaction problems**: `Hasan`/`Hasan TURAN` in `testream-artifact-storage-*.png` and `testream-bdd-coverage-agent.jpeg`; internal Jira URLs and API key prefixes in `Artifact-Storage-Projects.png`; key prefix `tm_DBXEPS4pE` in `Add-Api-Key.png`; `KAN-77` in `testream-bdd-rovo-dialog.png`.
  - **Jira-native/app-panel images that stay valid as surfaces** (still check and mask as needed): `Example-Jira-Navigation-Bar.png`, `BDD-Gherkin-Add-Jira-Issue.png`, `testream-bdd-specs.png`, `testream-bdd-rovo-dialog.png`, `testream-issue-test-summary.png`, `testream-artifact-storage-*.png`.
  - **Fresh capture set required**: all project-page screens from the current Custom UI (Overview, Releases list/detail, Runs list, Run detail, BDD Library Behaviors/Test cycles/Cycle detail Execute & Review, Insights, Settings Projects & API keys, Settings AI agents (MCP), Rovo setup callout/modal) from the PROD tab, plus current Jira issue-panel and Rovo captures where needed.
- Content audit (all 41 public pages) key outdated references:
  - `docs/features/dashboard.md` describes the retired Dashboard (project selector, View Latest Run, View Diff Details, All Runs/Trends/Releases buttons); the product now has **Overview** with goal tabs `All`, `Ship release`, `Triage failures`, `Verify & review`, `Check coverage`, `Track trends`, a release selector, a **Needs attention** rail, `Customize`, and widgets such as `Release readiness`, `Review queue`, `Latest run`, `Manual cycles`, `Flaky tests`, `Behavior coverage`, `Quality trend`, `Sources and setup`.
  - `docs/features/trends-analytics.md` describes the retired **Trends & Analytics** page; the product now has **Insights** with filters `Test project` and `Time range` (Last 7/14/30/90 days) and cards `Pass rate`, `Result mix`, `Suite size`, `Average test duration`, `Top flaky tests`; over-limit ranges show `This time range is not available on your plan` and `Show last N days`.
  - `docs/getting-started/quick-start.md:38-42` says to create a project and copy an API key on testream.app Dashboard → Projects; current Jira API-key flow is **Testream → Settings → Projects & API keys → Add API key**. Line 87 says "Test Runs" (now **Runs**); line 105 says "Testream → Settings → Get Started with Rovo" (should be project page → **Settings → Projects & API keys → Get started with Rovo** in the **Set up Testream with Rovo** callout).
  - `docs/getting-started/ai-assisted-setup.md:44-47` says **Apps → Testream → Settings → Get Started with Rovo**; current path is the **Testream** project page from Jira project navigation → **Settings → Projects & API keys** → **Get started with Rovo**. Line 86 uses old API Key Management screenshot.
  - `docs/getting-started/installation.md:30` searches for old listing name `Testream – Automated Test Management for Jira`; line 40 says **Apps → Testream**; line 44 says "dashboard"; line 55 says old Rovo path.
  - `docs/jira-integration/usage.md:20-21` says click **Apps → Testream for Jira**; line 28 references **Dashboard**; line 55 references **Trends & Analytics**.
  - `docs/features/issue-creation.md:20-30` documents a **Create Issue** button and a Project selector on the modal; current Custom UI has row action **Create issue**, modal **Create Issue from Failed Test** with Issue Type/Summary/Description and **Create Issue** button, no Project selector (current Jira project is used).
  - `docs/features/test-run-details.md` describes a separate **Build and App Info** panel and **"Manage"** action; current run detail has **Runs → run**, a **Run results** card (Branch, Commit, Build, Reporter, Started, Duration, Environment, Tool, Test type, App), **Release and report → Evidence actions** with **Manage link** / **Link release** / **Open release**, **Test suite changes** with **View diff**, page action **Explore changes**, and **Create issue** on failed tests.
  - `docs/features/release-management.md:22-61` describes the old Releases page with a release filter and BDD release visibility; current **Releases** page is a readiness table across connected projects with status filters and **Open release →**; the release filter appears on **Runs** as a chip. Run linking is **Release and report → Evidence actions → Linked release → Manage link / Link release**.
  - `docs/features/rovo-setup-agent.md:30` old path; line 52 "Testream dashboard or Test Runs".
  - `docs/features/test-suite-changes.md:37` says **View Details**; current label is **View diff** (and **Explore changes** on the run detail page). Line 55 links to **Trends & Analytics**.
  - `docs/features/bdd-gherkin-specs.md:93` says **Link evidence by Test Run ID**; current action is **Link test evidence**, modal field **Test run reference**, submit **Link evidence**.
  - `docs/features/bdd-library.md` omits the hybrid Gherkin editor (**Write** / **Preview**, templates, step composer, validation) and the **New Folder** action.
  - `docs/reporters/cli.md:19` says API key is from `testream.app → Settings → API Keys`; the web app dashboard nav is Projects / Artifact Storage / Billing, and API keys are added in Jira **Settings → Projects & API keys → Add API key**.
  - `docs/features/artifact-storage.md:40` only mentions the web app Projects page; add the Jira entry point **Settings → Projects & API keys → Private artifact storage → Manage storage ↗** (opens testream.app/storage).
  - `docs/mcp/connect-ai-client.md:164` says "Create a new API key in Testream settings"; should name **Settings → Projects & API keys → Add API key**. `docs/mcp/use-cases.md:224` still says **Trends & Analytics**.
  - `docs/intro.md:20,83,94,100`, `sidebars.ts:53,59`, `docusaurus.config.ts:96,179,194,227`, `src/pages/index.tsx:8,30,118,119`, `static/llms.txt:5,21` all use old Dashboard/Trends/Marketplace name/slug.
  - `docs/AGENTS.md:21` states the old Marketplace listing name and line 59 says "all five `docs/mcp/*.md` pages" (there are six).
- Docs navigation: `sidebars.ts` still exposes **Dashboard** and **Trends & Analytics**; social/proof images on the docs homepage use the old Dashboard screenshot.
- Live docs homepage already has an MCP capability card and MCP links in `llms.txt`, but the page proof image and Marketplace links are stale.

### 5.4 External MCP distribution

Full details in the companion distribution guide. Summary:

- Testream MCP is **not listed** in the Official MCP Registry, GitHub MCP Registry, Claude Connectors Directory, Glama, PulseMCP, mcpservers.org, mcp.so, MCP Market, LobeHub, or the awesome lists checked on 2027-01-01.
- Endpoint verified live: `https://mcp.atlassian.com/forge/3cc40cdd-3d74-4f88-b362-89846378b033` returns `401` with `WWW-Authenticate: Bearer resource_metadata="https://mcp.atlassian.com/.well-known/oauth-protected-resource/forge/3cc40cdd-3d74-4f88-b362-89846378b033"` and `{"error":"invalid_token"}` for an anonymous `initialize`. Atlassian's auth server advertises DCR, CIMD, and PKCE S256.
- ChatGPT/Codex Plugin Directory and Google Connected Apps require a verification token hosted at the MCP host domain (`mcp.atlassian.com`), so they are blocked unless Testream fronts the MCP server on its own domain.
- `app.rovo` metadata already exists in `apps/forge/manifest.yml` (`tag: testream`, description, keywords `testream, testing, bdd, qa, releases`), satisfying Atlassian's 5 January 2027 deadline. Adding `mcp` to the keywords is optional and needs a Forge deploy.
- GitHub org `testream` has 13 public repos (framework reporter samples + docs); there is no `testream-mcp` repo yet.

## 6. Approaches considered

### Approach 1 — Marketplace listing relaunch only

Rewrite the Marketplace listing around MCP and AI agents and refresh its media.

- **Wins:** fastest direct effect; Marketplace search is where Jira admins install.
- **Loses:** the listing's destination still shows old UI and outdated MCP docs; no external discovery; capped by 5 installs/0 reviews.

### Approach 2 — Owned discovery surfaces (Marketplace + testream.app + docs.testream.app)

Everything in Approach 1, plus a real MCP product surface on testream.app, an MCP SEO landing page, fresh Custom UI screenshots, and a fully current docs site including a holistic old-UI audit.

- **Wins:** every surface a stranger or AI assistant can reach is accurate, current, and consistent; fixes active misinformation (old tool counts, old UI screenshots, old product names); fully in the user's control.
- **Loses:** manual site/docs deploys; SEO compounding takes time; doesn't yet put Testream in registries where agent users look.

### Approach 3 — Owned surfaces plus external agent-discovery distribution

Everything in Approach 2, plus the Official MCP Registry, Claude Connectors Directory, Glama + awesome-remote-mcp-servers, GitHub MCP Registry, PulseMCP, mcpservers.org, and a prepareable `testream-mcp` public repo.

- **Wins:** meets AI-agent users where they discover tools; first-mover among Forge test-management MCP apps; backlinks/citations; positions Testream as the reference Jira test-management MCP.
- **Loses:** external accounts/forms are manual; some channels are paid or blocked; requires maintaining directory entries.

**Chosen: Approach 3 (user confirmed on 2027-01-01).** Order of execution chosen by the user: docs.testream.app first, then testream.app, then the Jira Marketplace listing. Approach 3 only works after the owned destinations are truthful and current.

## 7. Design

### 7.0 Cross-cutting build decisions (settled by the builder)

- **Marketplace link target:** public links in docs, website, `llms.txt`, JSON-LD, and the copy pack use the ID-only URL `https://marketplace.atlassian.com/apps/3048460704`. It currently 301s to the canonical slug and stays valid if the app name (and therefore slug) changes again. Do not hard-code `testream-automated-test-management-for-jira` or another slug in new/edited public copy.
- **Screenshot source and safety:** all new captures come read-only from the provided PROD Testream Jira session (`testream.atlassian.net`, project KAN). The implementer does not create, edit, transition, or delete Jira data for screenshots. Modals may be opened and captured without submitting. Mask personal full names, emails, API keys/prefixes, internal Jira keys, internal URLs, local file paths, and unrelated Jira chrome; the owner's `HT` initials are acceptable per the 2027-01-01 decision. If a needed state cannot be reached read-only, keep the existing best capture for that state, note the gap, and do not stage data.
- **Website current-UI pass:** the website's non-MCP pages also keep the current product names. The `trends-analytics` feature page is updated in place to call the surface **Insights** (current Custom UI name) while keeping its indexed URL `/features/trends-analytics`, and its `docsHref` points to the docs Insights page. All old-UI references found by the website audit are corrected.
- **New docs image names:** `static/img/product/testream-projects-api-keys.png` (Settings → Projects & API keys callout and Add API key entry), `static/img/product/testream-add-api-key.png` (Add API key modal), `static/img/product/testream-mcp-connect-section.png` (Connect an AI client section), `static/img/product/testream-bdd-new-behavior-modal.png`, `static/img/product/testream-bdd-new-behavior-templates.png`, `static/img/product/testream-bdd-new-folder-modal.png`, `static/img/product/testream-test-cycle-new-modal.png`, `static/img/product/testream-test-cycle-execute-item.png`, and refreshed `testream-bdd-specs.png` / `testream-mcp-issue-write.png` from KAN-253. Old leaking/unreferenced images are deleted.
- **MCP endpoint visibility in screenshots:** the owner asked for the real Connect an AI Client UI like their screenshot, so the endpoint `https://mcp.atlassian.com/forge/3cc40cdd-3d74-4f88-b362-89846378b033` is shown in the Connect an AI Client screenshots and in the registry `server.json`. Personal full names, `KAN-*` ticket keys, API key prefixes, internal URLs, and local paths stay masked. Owner initials (`HT`) are allowed.
- **Marketplace version handling:** no Forge deployment or product version bump is part of this project. App details, highlights, media, categories/keywords are listing-level edits. Release notes use the copy pack text on the 7.0.0 entry if the publisher portal allows editing it; otherwise they become the notes for the next Marketplace version.
- **AI discovery files on testream.app:** add `/.well-known/ai-catalog.json` and the referenced MCP server card as a small static/Next.js route so PulseMCP submission can proceed. The Glama backlink is added only after the Glama connector exists (its URL is not known yet); DNS auth on `testream.app` is the preferred Official MCP Registry authentication method, so `/.well-known/mcp-registry-auth` is not part of the build.

### 7.1 Marketplace listing (manual publisher portal; exact copy in the copy pack)

File: `/Users/hasanturan/Desktop/Projects/jira-test-manager/docs/marketing/2027-01-01-testream-marketplace-mcp-copy-pack.md`

- **App name (recommended):** `Testream – Test Management for Jira with MCP & Rovo` (51/60). Alternatives and tradeoffs are in the copy pack.
- **Tagline:** 128/130 chars, no final punctuation, includes remote MCP, Rovo, BDD coverage, Test Cycles, and Playwright/Cypress/Jest/CI.
- **Summary:** 250/250 chars, includes 50 MCP tools, Rovo agents, BDD coverage, Test Cycles, Release Visibility, native reporters, and "Rovo explains; reviewers decide."
- **3 highlights:** (1) "Test management for Jira with remote MCP" with 50 tools / 5 groups / OAuth / Jira permissions / site-admin controls; (2) "Turn CI test runs into Jira release evidence" with all 12 reporter/CLI names; (3) "Review BDD coverage with Rovo; reviewers decide" with Rovo Setup Agent, BDD Coverage Agent, BDD Library, Test Cycles, Release Visibility.
- **More details:** 993/1000 visible chars with the MCP bullet first, reporter list, Rovo agents, Test Cycles/Release Visibility, failed tests to Jira; link table in the copy pack.
- **Categories/keywords:** add `Testing & QA` (currently none); keywords `CI/CD`, `Release Management`, `Testing & QA`, `Artificial Intelligence`; keep `atlassian-rovo` tag.
- **Media:** new 960×600 hero derivative; three 1840×900 highlight images; gallery ordered MCP first; every caption in the copy pack; replace all old UI Kit screenshots; no personal names/keys.
- **Release notes:** replace "Minor version update" with the MCP launch notes (674/1000 chars) and release summary `MCP for Jira test management, plus the new Testream project UI` (62/80).
- **Claim boundaries:** no AI test-case generation, no migration claims, no "best/#1", no pricing in tagline/More details, no "Runs on Atlassian"/"Cloud Fortified"/"Enterprise Certified" unless verified.
- **Verification:** run the character-count script in the copy pack; confirm every linked URL returns 200; re-check Marketplace search `MCP` after publishing.

### 7.2 testream.app (main repo `apps/web`)

#### 7.2.1 New MCP feature page

Files and changes:

1. `apps/web/src/lib/media-assets.ts`
   - Add `"mcp"` to `MEDIA_KEYS` (17 → 18).
   - Add `featureAltText.mcp = "Testream MCP settings with AI client connection in Jira"` (or similar exact alt).
2. `apps/web/public/screenshots/features/mcp.webp` — new 1600×900 capture from PROD **Settings → AI agents (MCP)** showing the five capability groups and Connect an AI client card (crop to the app, no personal data; the MCP URL may be masked).
3. `apps/web/src/lib/feature-pages.ts`
   - Change `FEATURE_PAGE_LAST_MODIFIED` from `"2026-08-26"` to `"2027-01-01"` and remove/update the per-entry `lastModified: "2026-08-26"` overrides so every page reports the new date (all website screenshots are refreshed).
   - Add a 16th entry:
     - `slug: "mcp"`, `category: "Platform"`, `shortLabel: "MCP & AI agents"`
     - `title: "Testream MCP and AI Agents for Jira | Testream"`
     - `description`: 150–160 chars, includes "Testream MCP", "50 tools", "Claude Code", "Cursor", "OAuth", "Jira permissions"
     - `keywords`: `["jira mcp server", "testream mcp", "ai agents for jira", "mcp test management", "claude code jira mcp"]`
     - `answerSummary`: remote MCP via Atlassian's hosted gateway, 50 tools / 5 groups, Jira permissions, admin switches, reviewer boundaries
     - `outcomes`: read runs/failures/trends/BDD/cycles/releases; draft/assess BDD and create issues from failures when write groups are on; let agents execute manual cycle items with proof for reviewer confirmation
     - `workflow`: Connect an AI client → Ask about test evidence → Review or confirm in Jira
     - `proofPoints`: 50 tools in 5 capability groups; OAuth and Jira permissions; admin-controlled groups; every write attributed to the connected user and client
     - `faq`: 4 questions (which clients, what agents can read/write, do Jira permissions apply, can agents approve results)
     - `docsHref: "https://docs.testream.app/mcp/overview"`, `relatedSlugs: ["bdd-rovo-agent", "rovo-setup-agent", "integrations"]`
   - No routing or nav edits are needed for the feature page itself: `/features` listing, header mega-menu, sitemap, robots, and IndexNow derive from `FEATURE_PAGES`.

#### 7.2.2 New MCP SEO landing page

File: `apps/web/src/lib/seo-pages.ts`

- Change `SEO_PAGE_LAST_MODIFIED` from `"2026-08-26"` to `"2027-01-01"` and update every existing entry's `lastModified: "2026-08-26"` to `"2027-01-01"` (all pages are being reviewed/updated for MCP references/screenshot context).
- Add a new seed with `slug: "jira-mcp"` (does not collide with any top-level route; the catch-all `(marketing)/[slug]` serves `/<slug>`):
  - `mediaKey: "mcp"`
  - `searchLabel: "Jira MCP"`
  - `title: "Jira MCP for Test Management | Testream"` (keep short like existing titles)
  - `description`: 150–160 chars, "Connect Claude Code, Cursor, VS Code, or OpenCode to Testream MCP for Jira test runs, failures, BDD coverage, Test Cycles, and release readiness."
  - `keywords`: `["jira mcp", "jira mcp server", "mcp test management", "claude code jira", "ai agent test management"]`
  - `heroTitle`: "Bring your Jira test evidence into your AI client"
  - `heroSubtitle`: remote HTTP MCP through Atlassian's hosted gateway; 50 tools; Jira permissions; site-admin controls.
  - `introParagraphs`: explain MCP, what Testream MCP is, setup prerequisites (Testream for Jira, connected Testream project, Jira site admin for exposure), and link to docs.
  - `problemTitle`/`problemPoints`: AI agents can't answer "is this release ready?" without the evidence; raw CI logs are not in the agent's context; Jira permissions and reviewer control matter.
  - `workflowTitle`/`workflowSteps`: 1. Install Testream for Jira and connect a project; 2. Open Settings → AI agents (MCP) and copy the server URL from **Setup guide**; 3. Add the client (`claude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>`), finish OAuth, verify with `list-runs`; 4. Optional: site admin exposes tools in Admin Hub and enables write groups.
  - `proofTitle`/`proofParagraphs` + `featureBullets`: 50 tools in 5 groups (table of group + count + what it does); Jira permissions; admin switches; reviewer boundaries.
  - `faq`: "What is the Testream MCP server?", "Which AI clients can connect to Testream MCP?", "What can an AI agent read from Testream?", "What can an AI agent change?", "Does Testream MCP bypass Jira permissions?", "Can an AI agent approve its own manual test results or BDD coverage?"
  - `relatedSlugs`: `["jira-test-management", "testream-vs-xray", "testream-vs-zephyr"]` (or similar).
  - `lastModified: "2027-01-01"`.
- Extend `getFeatureSlugsForPage` in `apps/web/src/components/seo/seo-landing-page.tsx` so slugs containing `mcp` return `["mcp", "bdd-rovo-agent", "integrations"]` (currently falls into the default triple).
- Update existing SEO pages:
  - `jira-test-management`, `jira-test-reporting`, `ci-test-results-jira`, `jira-release-test-management`, `bdd-jira-integration`, `jira-bdd-library`, `jira-test-cycles`, `jira-release-visibility`: add one accurate sentence about Testream MCP where it fits; keep existing claims.
  - All 6 comparison pages (`testream-vs-xray`, `-zephyr`, `-testrail`, `-testmo`, `-testomat`, `-qase`): add a short, fair MCP/AI comparison line (Testream exposes 50 tools over remote MCP; Xray/Zephyr/Qase also have AI/MCP offerings; do not disparage). Check the competitor claims are still true (Xray MCP is closed beta per 2027-01-01 research; Zephyr has SmartBear MCP; Qase has an official MCP server).
- `apps/web/public/llms.txt` must include a line for every SEO slug (the existing test enforces this); update the MCP section, the header name, and the Key facts.

#### 7.2.3 Homepage, navigation, footer, FAQ

- `apps/web/src/app/_components/feature-atlas-content.ts`: add `AtlasTab` `"MCP & AI"` with `mediaKey: "mcp"` and 4 capabilities linking `/features/mcp`, docs `/mcp/overview`, `/mcp/connect-ai-client`, `/mcp/tools`, `/mcp/browser-tool-setup` or `/mcp/use-cases`.
- `apps/web/src/app/_components/home-page-content.ts`:
  - Add a 5th `HOME_PAGE_CHAPTERS` entry: `eyebrow: "MCP & AI agents"`, `title: "Bring your AI agent into the evidence loop."`, description, points (50 tools / 5 groups; Jira permissions; reviewer control), `href: "/features/mcp"`, `mediaKey: "mcp"`, `label: "Testream MCP settings"`.
  - Add an FAQ item: "Can AI agents like Claude Code or Cursor use Testream?" with the answer linking to `/features/mcp` and docs.
- `apps/web/src/app/_components/marketing-home-page.tsx`: add the MCP chapter automatically via `HOME_PAGE_CHAPTERS`; optionally add a 5th trust bullet in the hero ("MCP access for AI agents") and a short MCP CTA band with `claude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>` pointing to `/features/mcp`. Keep the existing section order tests updated if a marker is added.
- `apps/web/src/components/marketing/marketing-header.tsx`: add a top-level `MCP & AI` link to `/features/mcp` (desktop nav and mobile menu).
- `apps/web/src/components/marketing/marketing-shell.tsx`: add `MCP & AI agents` to the footer Product column.
- `apps/web/src/app/page.tsx`: update homepage metadata title/description/keywords to include MCP and AI agents (examples: title `Testream Release Evidence for Jira | CI, BDD, Test Cycles & MCP`; description mentions connecting AI agents with Testream MCP). Keep OG image = `getSocialAsset('overview')` after the new Overview screenshot is in place.
- `apps/web/src/components/seo/seo-landing-page.tsx:35`: change the footer/author byline from `Testream – Automated Test Management for Jira` to `Testream – Release Evidence & Test Management for Jira`.
- `apps/web/src/lib/seo-jsonld.ts`: update `buildHomePageJsonLd` `SoftwareApplication.featureList` to: 50 MCP tools in 5 capability groups (26 read, 7 issue writes, 4 run writes, 9 manual testing writes, 4 library writes); agent-executed manual tests with reviewer confirmation; keep the other true entries. Update `tests/lib/seo-jsonld.test.ts` accordingly.

#### 7.2.6 Website current-UI naming and AI discovery files

- `apps/web/src/lib/feature-pages.ts` `trends-analytics` entry: `shortLabel: "Insights"`, title/description/answerSummary name **Insights** (the current Custom UI page) while keeping slug `/features/trends-analytics`, and `docsHref: "${DOCS_URL}/features/insights"`.
- `apps/web/src/lib/seo-pages.ts` (`jira-test-reporting` `implementationGuide`): update `href` to `https://docs.testream.app/features/insights`, label/ctaLabel to **Insights**.
- Keep `apps/web/public/llms.txt` line for the `/features/trends-analytics` URL but name it **Insights**.
- Add AI discovery files for external MCP distribution:
  - `apps/web/src/app/.well-known/ai-catalog.json/route.ts` (or `apps/web/public/.well-known/ai-catalog.json`) returning AI Catalog 1.0 JSON with an `application/mcp-server-card+json` entry pointing to the Testream server card.
  - `apps/web/src/app/.well-known/mcp-server-card.json/route.ts` (or static JSON) with `name: "app.testream/testream-mcp"`, the remote URL `https://mcp.atlassian.com/forge/3cc40cdd-3d74-4f88-b362-89846378b033`, OAuth metadata, docs/privacy/support URLs, and `_meta["com.pulsemcp/remotes"]` authentication/cost hints.
  - Verify both URLs return 200 and valid JSON after build. Check the current PulseMCP AI Catalog/server-card schema before submission; the exact schema version is confirmed in the distribution guide's submission step.

#### 7.2.4 Screenshots on testream.app

Replace with captures from the live PROD Testream Jira space (lent tab) and keep exact dimensions:

- **Old UI to replace (10):** `screenshots/overview/overview.webp` (new Overview; also homepage OG), `features/automated-test-reporting.webp`, `features/release-visibility.webp` (new Release detail or Releases list), `features/release-intelligence.webp` (new Release detail; currently orphan), `features/bdd-library.webp`, `features/test-cycles.webp`, `features/failure-inspection.webp`, `features/issue-creation.webp`, `features/trends-analytics.webp` (new Insights), `features/rovo-setup-agent.webp` (new Settings → "Set up Testream with Rovo" plus Rovo, or a real Rovo setup dialog if available).
- **New:** `features/mcp.webp` (1600×900).
- **PII/leak fixes (3):** `features/test-suite-changes.webp` (remove local `/Users/...` path; capture current Run detail → Test suite changes / View diff), `features/bdd-specs.webp` (remove `Hasan TURAN`/`KAN-77`; capture current Jira BDD Specs panel with neutral data), `features/bdd-rovo-agent.webp` (remove `Hasan TURAN`/`HT`/`KAN-77`; capture current Jira BDD Coverage Agent panel).
- **Recommended sanitize (2):** `features/test-run-summaries.webp` and `marketing/highlight-jira.webp` (remove `HT` avatar / internal keys).
- **Marketing artwork with old UI (3):** `marketing/hero-release.webp`, `marketing/highlight-trends.webp`, `marketing/support-test-cycles.webp` — rebuild with the same gradient/title treatment using new Custom UI captures. If composing the artwork is not practical, replace with full-bleed new Custom UI captures at 1840×900 and update the copy lines to match what is visibly shown.
- **Keep:** `features/artifact-storage.webp`, `features/pdf-reports.webp`, `features/integrations.webp`, `marketing/highlight-bdd.webp` (consider masking KAN-77), `marketing/support-suite-changes.webp`, `marketing/support-failure-to-jira.webp`, `marketing/support-integrations.webp`. Note `highlight-bdd.webp` contains an internal key.

Capture method verified on 2027-01-01 against the PROD tab:
- Use the provided Jira tab (Chrome via browse). Set the tab's viewport with `browse.emulate` so the Forge iframe renders about 1300 CSS px wide, then `browse.screenshot` with `scale: "device"` on the iframe ref, and resize to exactly 1600×900 (features/overview) or 1840×900 (marketing) with `sips`/ImageMagick. Cropping to the app content (not Jira chrome) matches the existing image style.
- The app routes on PROD are `/` (Overview), `/releases`, `/runs`, `/runs/:runId`, `/bdd-library`, `/bdd-library/cycles/:cycleId`, `/insights`, `/settings?tab=mcp`. Use the `Testream` tab in `testream.atlassian.net` project KAN (`https://testream.atlassian.net/jira/software/projects/KAN/apps/3cc40cdd-3d74-4f88-b362-89846378b033/c44d0100-60bd-42e5-b4f0-9232e41ecf4c`).
- Crop out Jira chrome, unrelated navigation, personal names/emails, avatar initials, API keys, internal ticket keys, and local paths. Keep real sample project/run names only where the docs already allow them (`FORGE-APP`, `BACKEND-API`); prefer demo/neutral data otherwise.

#### 7.2.5 Tests and verification for website

- Update hard-coded counts:
  - `apps/web/tests/app/features/[slug]/page.test.tsx`: feature count 15 → 16; add `mcp` assertions (mediaKey, lastModified, docsHref, JSON-LD count with FAQ = 4).
  - `apps/web/tests/lib/media-assets.test.ts`: `MEDIA_KEYS` 17 → 18; new mcp file exists at 1600×900.
  - `apps/web/tests/lib/public-page-publication.test.ts`: `paths[22]` shifts to `paths[23]` if the new feature is inserted before the SEO pages; keep order stable.
  - `apps/web/tests/lib/seo-pages.test.ts`: update lastModified expectation to `"2027-01-01"`; add assertions for `jira-mcp` (mediaKey, title/description length, relatedSlugs, FAQ) and that `llms.txt` contains every SEO URL including `/jira-mcp`.
  - `apps/web/tests/lib/seo-jsonld.test.ts`: update featureList assertions.
  - `apps/web/tests/app/page.test.tsx`: update homepage title/description/OG after metadata change.
  - `apps/web/tests/app/_components/feature-atlas.test.tsx`: add the new tab; keep `Integrations` last.
  - `apps/web/tests/app/_components/marketing-home-page.test.tsx`: update ordered story markers if a new section is added.
  - `apps/web/tests/components/marketing/marketing-shell.test.tsx`: footer link if added.
- Commands:
  - `cd /Users/hasanturan/Desktop/Projects/jira-test-manager/apps/web && npm test`
  - `cd /Users/hasanturan/Desktop/Projects/jira-test-manager/apps/web && npm run build` (runs shared-types prebuild + `next build`)
  - Optionally from repo root: `npm run build:web`
- Deploy (only after user approval, separate supervised step): from monorepo root `fly deploy --config apps/web/fly.toml --dockerfile apps/web/Dockerfile --ignorefile apps/web/.dockerignore --ha=false`, then `curl -X POST https://testream.app/api/indexnow -H "Authorization: Bearer $INDEXNOW_SUBMISSION_TOKEN"`.

### 7.3 docs.testream.app (docs repo)

#### 7.3.1 Rebuild the MCP docs on `main` from product source (no branch dependency)

The abandoned `docs/kan-176-mcp-capabilities` branch is not used. Rebuild the six `docs/mcp/*.md` pages on `main` from the product source at `/Users/hasanturan/Desktop/Projects/jira-test-manager` (`apps/forge/manifest.yml`, `apps/forge/src/mcp/capabilities.js`, `apps/forge/src/mcp/*.js`, `apps/forge/src/project-page/app/**`, `skills/testream-execute-manual-cycle-item/SKILL.md`):

- `docs/mcp/overview.md`: 50 tools in 5 groups (Read 26, Issue writes 7, Run writes 4, Manual testing writes 9, Library writes 4), defaults (read on; all writes off), OAuth + Jira permissions + Admin Hub exposure + site-admin switches, agent-executed manual tests and reviewer confirmation, KAN-253 acting Jira user attribution (`<client> as <name>`), what it does not do, and a new Custom UI screenshot.
- `docs/mcp/connect-ai-client.md`: **Settings → AI agents (MCP)**, **Connect an AI client → Setup guide**, client snippets identical to `McpConnectCard.tsx` (Claude Code, OpenCode v2, Cursor, VS Code, generic remote HTTP), OAuth consent, Admin Hub exposure path, verify with `list-runs` and confirm production exposes 50 unsuffixed tool names, browser-tool summary, portable skill, troubleshooting (including API key creation at **Settings → Projects & API keys → Add API key**), limitations. New Custom UI screenshots.
- `docs/mcp/browser-tool-setup.md` (new page, after connect in the sidebar): browse recommended (`curl -fsSL https://opencode.ai/browse/install | bash` or `npx @opencode/browse install`, `browse status`), Playwright MCP, Chrome DevTools MCP, guided-tester fallback, portable skill paths, safety/privacy, verification. No internal deployment details.
- `docs/mcp/tools.md`: complete reference for all 50 exact production tool names by group, group defaults, key inputs, permissions and review boundaries, evidence-upload flow (`X-Upload-Token`, multipart `file`), report status behavior (never signed URLs), admin controls, attribution fields. Tool names come from `apps/forge/manifest.yml` and group assignment from `TOOL_GROUPS` in `capabilities.js`.
- `docs/mcp/use-cases.md` and `docs/mcp/workflows.md`: update to the current 50-tool surface and current UI; include setup/workflow tool examples (`get-setup-guide`, `verify-setup`, `get-manual-execution-guide`), run/issue/cycle/library write loops, agent-executed manual item execution with proof upload and reviewer confirmation, release readiness, issue quality/BDD, reports; use placeholders for keys; real run names only where allowed.
- Update `static/llms.txt` MCP section and tool counts, and keep MCP page meta descriptions in the 150–160 character target where tuned.
- Verify after deploy:
  - `https://docs.testream.app/mcp/tools` contains `50 tools`, `26`, `7`, `4`, `9`, `4`, `save-behavior`, `delete-issue-spec`.
  - `https://docs.testream.app/mcp/browser-tool-setup` returns 200.
  - `https://docs.testream.app/llms.txt` contains "Browser Tool Setup" and "26 read tools".

#### 7.3.1a Extend getting-started docs with MCP-powered setup

The product's MCP read tools include setup/workflow guidance, so getting-started must offer both the manual and the AI-client paths:

- `docs/getting-started/installation.md`: add a **Set up with an AI client (MCP)** path: connect an AI client (link to `/mcp/connect-ai-client`), ask it to call `get-setup-guide` for the framework (returns reporter, install, CI, checklist guidance from the backend setup catalog), apply the steps, run the tests, then call `verify-setup` to confirm a run arrived for the Testream project. State clearly that the AI client does not hold the CI secret and does not replace repository-specific docs; verify recommendations.
- `docs/getting-started/quick-start.md`: add a short MCP-powered quick path near the top (install app → connect an AI client → ask for setup guidance via `get-setup-guide`, run tests, `verify-setup`), alongside the manual reporter steps. Keep manual steps complete.
- `docs/getting-started/ai-assisted-setup.md`: keep the Rovo Setup Agent path, and add a section for external AI clients over MCP using `get-setup-guide`, `verify-setup`, and `get-manual-execution-guide`; explain the difference (Rovo agent in Jira vs external MCP client) and what each can/cannot do.
- Link the setup guide tools in `docs/mcp/use-cases.md` and `docs/mcp/workflows.md` as well.
- Do not claim MCP creates Jira projects, creates API keys, or edits CI secrets; it only returns guidance and verification status. Confirm exact tool inputs/outputs in `apps/forge/src/mcp/setup-tools.js`, `health-tools.js`, and `manual-guide-tools.js` before writing.

#### 7.3.2 Rename obsolete page concepts (keep URLs via redirects)

Recommended: rename the visible concepts to the current Custom UI and preserve old URLs with redirects.

- Rename `docs/features/dashboard.md` → `docs/features/overview.md` (title **Overview**, H1 **Overview**) and `docs/features/trends-analytics.md` → `docs/features/insights.md` (title **Insights**, H1 **Insights**).
- Add `@docusaurus/plugin-client-redirects` (official Docusaurus plugin, pinned to 3.10.2 to match the existing packages) with redirects:
  - `/features/dashboard` → `/features/overview`
  - `/features/trends-analytics` → `/features/insights`
- Update every inbound link: `sidebars.ts`, `docusaurus.config.ts` footer, `docs/intro.md`, `docs/features/dashboard.md` links, `docs/features/test-suite-changes.md`, `docs/jira-integration/overview.md`, `docs/jira-integration/usage.md`, `docs/mcp/use-cases.md`, `static/llms.txt`, and any others from the audit.
- Update sitemap priorities in `docusaurus.config.ts` for the new paths and keep old paths redirecting.
- `docs/features/overview.md` content: describe **Overview** — goal tabs `All`, `Ship release`, `Triage failures`, `Verify & review`, `Check coverage`, `Track trends`; release selector; `Customize`; **Needs attention** rail; widgets `Release readiness`, `Review queue`, `Latest run`, `Manual cycles`, `Flaky tests`, `Behavior coverage`, `Quality trend`, `Sources and setup`. Remove all old Dashboard references (`View Latest Run`, `View Diff Details`, `All Runs`, `Trends`, `Releases` action buttons, project selector).
- `docs/features/insights.md` content: describe **Insights** — nav item `Insights`; filters `Test project` and `Time range` (`Last 7 days`, `Last 14 days`, `Last 30 days`, `Last 90 days`); cards `Pass rate`, `Result mix`, `Suite size`, `Average test duration`, `Top flaky tests`; plan limit state `This time range is not available on your plan`, `Your plan includes up to N days of trend history.`, `Show last N days`. Remove "Trends & Analytics", `(Pro required)` disabled options, and old chart descriptions.

#### 7.3.3 Page-by-page content fixes

| Page | Fix |
|---|---|
| `docs/features/dashboard.md` → `overview.md` | Rewrite for new Overview; replace screenshot with new Custom UI Overview capture. |
| `docs/features/trends-analytics.md` → `insights.md` | Rewrite for Insights; replace 3 old screenshots with new Insights capture(s). |
| `docs/getting-started/quickstart.md` | API key step → project page **Settings → Projects & API keys → Add API key** (keep testream.app project creation if accurate); "Test Runs" → **Runs**; Rovo path → **Settings → Projects & API keys → Get started with Rovo**; fix mislabeled alt text; replace Overview/Runs screenshots. |
| `docs/getting-started/ai-assisted-setup.md` | Open the **Testream** project page from Jira project navigation (not Apps menu); **Settings → Projects & API keys**; callout **Set up Testream with Rovo** and button **Get started with Rovo**; replace `Add-Api-Key.png`, `testream-rovo-setup-*`, `testream-test-runs.png`; "dashboard" → **Overview**. |
| `docs/getting-started/installation.md` | Marketplace name → **Testream – Release Evidence & Test Management for Jira**; open **Testream** from project navigation; nav is Overview/Releases/Runs/BDD Library/Insights/Settings; Rovo path; replace old Jira nav image if it shows the old Apps menu. |
| `docs/features/rovo-setup-agent.md` | Fix entry path; "dashboard or Test Runs" → **Overview** / **Runs**; replace 3 old Settings/Rovo screenshots. |
| `docs/features/test-run-details.md` | Rewrite for **Runs → run**: `Run results` card, `Release and report` → `Evidence actions` (`Manage link` / `Link release` / `Open release`), `Test suite changes` + `View diff`, `Explore changes`, `Create issue`; replace 2 old screenshots. |
| `docs/features/release-management.md` | Rewrite for **Releases** list/detail and `Open release →`; run link path is Run detail → Release and report → Evidence actions; release chip on Runs; replace 2 old screenshots. |
| `docs/features/release-visibility.md` | Path is **Releases → Open release →** (no top-level Release Visibility nav); replace old screenshots if any; fix alt text for coverage images. |
| `docs/features/test-suite-changes.md` | **View diff** (not View Details), **Explore changes** on run detail; Trends link → Insights; replace 2 old screenshots (one with local path). |
| `docs/features/issue-creation.md` | **Create issue** row action, modal **Create Issue from Failed Test** with Issue Type/Summary/Description, no Project selector; replace old screenshot. |
| `docs/features/failure-inspection.md` | Replace old run-detail crop screenshot; align labels with new Run detail. |
| `docs/features/bdd-gherkin-specs.md` | **Link test evidence**, field **Test run reference**, button **Link evidence**; replace old Jira screenshot with a clean capture (no KAN-77/Hasan TURAN). |
| `docs/features/bdd-coverage-agent.md` | Replace `testream-bdd-coverage-agent.jpeg` (old panel + personal name/KAN-77); keep verdict/reviewer content. |
| `docs/features/bdd-library.md` | Add hybrid Gherkin editor (**Write**/**Preview**, templates, step composer, validation) and **New Folder**; replace screenshot with new Custom UI (current new one is acceptable; verify it matches). |
| `docs/features/artifact-storage.md` | Add Jira entry **Settings → Projects & API keys → Private artifact storage → Manage storage ↗**; replace/redact web console screenshots (remove "Hasan", internal Jira URLs, API key prefixes, old nav). |
| `docs/features/pdf-reports.md` | Remove `Not generated` row if not visible; fix alt text ("report status" claim) and replace screenshot if it doesn't match. |
| `docs/features/test-run-summaries-in-jira-issues.md` | Verify image matches current panel; replace if old; optional empty-state note. |
| `docs/features/ci-context.md`, `dashboard.md` related pages | Update links to renamed pages. |
| `docs/jira-integration/overview.md` | Dashboard → Overview, Trends → Insights, Marketplace name/URL update. |
| `docs/jira-integration/usage.md` | Opening Testream from Jira project navigation; Overview/Insights names; new nav/tabs. |
| `docs/reporters/cli.md` | API key source → Jira project page **Settings → Projects & API keys → Add API key** (web dashboard nav is Projects / Artifact Storage / Billing). |
| `docs/intro.md` | Replace old Overview screenshot; update Marketplace listing name; "Trends & analytics" → **Insights**; add Overview/Insights/Settings tabs to "What is Testream?". |
| `docs/mcp/connect-ai-client.md` | Line 164 API key location → **Settings → Projects & API keys → Add API key**. |
| `docs/mcp/use-cases.md` | Line 224 Trends & Analytics → **Insights**. |
| `sidebars.ts` | Replace `features/dashboard` → `features/overview`, `features/trends-analytics` → `features/insights`; keep order. |
| `src/pages/index.tsx` | `MARKETPLACE_URL` → canonical `https://marketplace.atlassian.com/apps/3048460704/testream-release-evidence-test-management-for-jira`; ProofSection link `/features/dashboard` → `/features/overview` and new Overview screenshot; add an explicit **Connect an AI client** CTA/quick section near the hero (copyable `claude mcp add --transport http testream <MCP_URL_FROM_SETTINGS>` and link to `/mcp/connect-ai-client` / `/mcp/overview`); keep Marketplace `Install Testream for Jira` CTA. |
| `docusaurus.config.ts` | Marketplace URLs → canonical slug; footer `features/dashboard` → `features/overview`; sitemap priorities for `features/overview` and `features/insights`. |
| `static/llms.txt` | Marketplace listing name/URL update; Dashboard → Overview; add Insights, Settings tabs and API-key-in-Jira note; MCP section already has 50 tools / 5 groups (keep). |
| `AGENTS.md` | Update Marketplace listing name and "all five `docs/mcp/*.md` pages" → six; keep rules current for future work. |
| `docs/superpowers/plans/2026-12-21-mcp-docs-section.md` | Leave historical (internal) unless AGENTS requires accuracy; no public impact. |

#### 7.3.4 Docs screenshots

Use the live PROD Testream Jira space (lent tab) for all new captures; crop to the relevant product surface, exclude Jira chrome when the existing image style excludes it, and mask personal names, emails, avatar initials, API key prefixes, internal Jira keys, internal URLs, and local paths.

Priority order:

1. **P0 leaking/incorrect:** `testream-bdd-coverage-agent.jpeg` (Hasan TURAN, KAN-77), `/img/jira/Artifact-Storage-Projects.png` (Jira URLs, API key prefixes), `Add-Api-Key.png` (key prefix), website `test-suite-changes.webp` (`/Users/...`), `testream-mcp-connect-card.png` / `testream-mcp-connect-expanded.png` (mask Forge MCP URL installation ID if kept).
2. **P0 old UI on main paths:** `testream-dashboard-overview.png` (intro, overview, quick-start, docs homepage), `testream-test-runs.png`, `testream-trends-overview.png`, `testream-release-list.png`, `testream-run-details-overview.png`, `testream-failure-inspection.png`, `testream-test-suite-diff.png`, `testream-create-issue-from-failure.png`, `testream-rovo-setup-dialog.png`, `testream-rovo-setup-agent.png`, `testream-rovo-setup-selection.png`, `/img/jira/Add-Api-Key.png`, `/img/jira/Releases-Create-Issue-Screenshot.png`, `/img/jira/Test-Run-Details-Linked-BDD-Test-Cycle.png`, `/img/jira/Test-Suite-Changes-Details.png`, `/img/jira/Trends-Screenshot-2.png`, `/img/jira/Trends-Screenshot-3.png`.
3. **Misrepresented:** replace `testream-mcp-issue-write.png` with a real MCP-written spec/assessment showing the MCP client label and acting Jira user (or remove it from MCP pages and caption it as Rovo only). Fix `testream-release-coverage*.png` alt text.
4. **Keep new Custom UI images:** `testream-bdd-library.png`, `testream-test-cycles-list.png`, `testream-test-cycle-details.png`, `testream-test-cycle-behavior.png`, `testream-release-visibility.png`, `testream-mcp-connect-card.png`, `testream-mcp-connect-expanded.png`, `testream-mcp-failed-run.png`, `testream-pdf-report.png` (after verifying they show current UI).
5. **Keep Jira-native/parity images:** `Example-Jira-Navigation-Bar.png`, `BDD-Gherkin-Add-Jira-Issue.png`, `testream-bdd-specs.png`, `testream-bdd-rovo-dialog.png` (mask KAN-77), `testream-issue-test-summary.png`, `testream-artifact-storage-*.png` (redact "Hasan" and old web nav).

Also update alt text/captions where they describe something the image does not show (`testream-release-coverage.png`, `testream-release-coverage-details.png`, `testream-pdf-report.png`, `testream-test-suite-diff.png`, `Trends-Screenshot-3.png`, `quick-start.md:40`, etc.).

#### 7.3.5 Docs verification

- `cd /Users/hasanturan/Desktop/Projects/docs && npm run build` (must pass; `onBrokenLinks: 'throw'`)
- `cd /Users/hasanturan/Desktop/Projects/docs && npm run typecheck`
- `cd /Users/hasanturan/Desktop/Projects/docs && npm run test:indexnow`
- Grep for stale strings across public docs, homepage, config, and llms.txt:
  - `Testream – Automated Test Management for Jira` (0 public hits)
  - `/features/dashboard` links to old page (only redirect config if kept)
  - `Trends & Analytics` (0 public hits)
  - `API Key Management`, `Back to Dashboard`, `View Latest Run`, `View Diff Details`, `Releases-Create-Issue-Screenshot`, `Trends-Screenshot`, `BDD-Gherkin-Add-Jira-Issue` where removed
  - `Hasan TURAN`, `hturandev.atlassian.net`, `tm_DBXEPS4pE` (0 hits)
  - For every image reference, check the file exists and the alt text matches the image.
- Render check: `npm run serve` and inspect the changed pages (Overview, Insights, quick-start, ai-assisted-setup, installation, run details, BDD library, MCP tools).
- After deploy: check live URLs, `llms.txt`, sitemap, and IndexNow submission (workflow does it).

### 7.4 External MCP distribution

Deliverable document already drafted at:
`/Users/hasanturan/Desktop/Projects/jira-test-manager/docs/mcp/2027-01-01-testream-mcp-distribution-guide.md`

It covers:

- Verified MCP endpoint and OAuth behavior (401 + protected-resource metadata; DCR/CIMD/PKCE S256).
- P0: Official MCP Registry (`app.testream/testream-mcp` with `remotes[].type = streamable-http`, `server.json` example, DNS or HTTP auth on `testream.app`), Claude Connectors Directory (submission packet, tool annotations check, test account), Glama connector + `awesome-remote-mcp-servers` PR (Glama badge + backlink on testream.app/docs).
- P1: GitHub MCP Registry onboarding request, PulseMCP via `https://testream.app/.well-known/ai-catalog.json` + server card, mcpservers.org, and a public `github.com/testream/testream-mcp` docs/config repo (README, `server.json`, server card, topics).
- P2: Grok/Cursor form, MCP Market (free queue / $29), mcp.so ($69+, paid only), LobeHub, Gemini CLI extension, Kiro; skip Docker/Cline/Microsoft/Postman for now.
- Blocked: ChatGPT/Codex Plugin Directory and Google Connected Apps (domain verification on `mcp.atlassian.com` impossible without a Testream-controlled proxy).
- Smithery is no longer a submission target (shut down external publishing 2026-10-31).
- Competitor status: Qase and SmartBear/Zephyr are in official registries/Claude/Glama; BesTest, AssertThat, Appsvio Forge MCPs are not in registries/directories yet, so Testream has first-mover room.
- Concrete `app.rovo` metadata note (already present; optional keyword update needs Forge deploy).
- Verification commands:
  - `curl "https://registry.modelcontextprotocol.io/v0/servers?search=testream"`
  - `curl "https://api.mcp.github.com/v0.1/servers?search=testream"`
  - `curl -i -X POST "https://mcp.atlassian.com/forge/3cc40cdd-3d74-4f88-b362-89846378b033" ...` expected HTTP 401 + `WWW-Authenticate`.

**Agent boundary:** the agent prepares the files and exact submission steps; the user submits through their own accounts (Claude paid plan, GitHub org, DNS, etc.). No external submission is made by the agent.

### 7.5 Sequencing

1. **Design approval** (this document) and answers to the remaining questions in §9.
2. **Docs phase (first, per the user's order):** rebuild MCP docs on `main` from product source, add getting-started MCP-powered setup, rewrite Overview/Insights, apply the holistic old-UI content and screenshot pass, update llms.txt/homepage/config/AGENTS, build and verify.
3. **Website phase (second):** MCP feature page, MCP SEO page, homepage/nav/footer/atlas/FAQ/JSON-LD/llms.txt, current-UI naming, new Custom UI screenshots, tests and build.
4. **Marketplace phase (last, manual by the user):** final check of exact strings and images; user pastes into the Marketplace publisher portal when they enable it.
5. **External MCP distribution:** user creates/uses public repo, publishes Official Registry entry, submits directories; agent prepares server.json/server card/README as needed.
6. **Deployments** (docs GitHub Pages workflow; testream.app Fly deploy + IndexNow) only with explicit user authorization.
7. **Post-change verification** and recording of baselines/results (Marketplace search positions, live pages, registry API results).

## 8. Verification and measurement

Pre-change baseline (2027-01-01):

| Signal | Baseline |
|---|---|
| Marketplace installs / rating | 5 / no reviews |
| Marketplace listing `MCP` occurrences | 0 |
| Marketplace search `MCP` | Testream absent (619 matches, 35 pages) |
| Marketplace search `test management MCP` | Testream #83 (page 5) |
| docs.testream.app `/mcp/tools` | "four capability groups"; no `save-behavior`, no `delete-issue-spec`, no Browser Tool Setup |
| docs.testream.app `/llms.txt` | old 22/23-tool wording; no Browser Tool Setup |
| testream.app `features.tsx` / `seo-pages.ts` | 0 MCP pages; 0 visible MCP mentions |
| testream.app `llms.txt` | "15 read, 4 issue-write, and 3 run-write tools"; old Marketplace name |
| Website screenshots | 0 / 25 show new Custom UI; 13 show old UI; 3 leak personal/internal data |
| Docs images | All project-page captures on `main` are old UI Kit; 2 misrepresented; several redaction issues |
| MCP registries/directories | Not listed anywhere checked |

Post-change verification:

- Marketplace copy pack: character script all `OK`; every link 200; re-run Marketplace search `MCP` after publishing.
- Website: `apps/web` tests and build pass; new `/features/mcp` and `/jira-mcp` return 200 in preview/production; `llms.txt` includes new pages; no stale "15 read" string.
- Docs: build/typecheck/indexnow tests pass; live `/mcp/tools` shows 50 tools / 5 groups; browser-tool page 200; old `/features/dashboard` and `/features/trends-analytics` redirect (if renamed); no old UI screenshot on any public page.
- External: registry API search returns Testream; each submitted directory marked in the distribution guide with date/status.
- Ongoing success signals (user checks): Marketplace installs, Marketplace search position for `MCP` and `test management MCP`, Clarity and GSC/Bing query growth, referral traffic from MCP directories and AI chats.

## 9. Open questions for the human

Sorted by how much the answer changes the plan. Items already decided on 2027-01-01 (Approach 3; Marketplace name `Testream – Test Management for Jira with MCP & Rovo`; docs first, then website, then Marketplace; all old visuals replaced; initials and the real MCP URL in Connect screenshots acceptable; docs pages renamed to Overview/Insights with redirects) are not repeated.

1. **Deploy authority:** after implementation, should I open PRs and deploy (docs GitHub Pages workflow, testream.app `fly deploy`, IndexNow submission), or leave PRs and deployments for you to run?
2. **Marketplace media/artwork:** are plain new Custom UI screenshots acceptable for the hero/highlights/gallery, or do you want the branded gradient artwork (like `hero-release.webp`) rebuilt with new UI captures? (Recommended: branded artwork for hero/highlights if feasible, raw captures for the gallery.)
3. **Public MCP repo:** do you want me to prepare a `testream-mcp` public repo README/`server.json`/server-card pack for you to publish under `github.com/testream`, or will you handle external repository creation yourself?
4. **`app.rovo` keyword update:** optional change of the manifest keywords to include `mcp` (for Rovo Studio discovery) requires a Forge deploy. Include it or skip?

## 10. Calls made by the builder while reading the design

- Public Marketplace links use the ID-only URL (`https://marketplace.atlassian.com/apps/3048460704`) so the listing rename cannot stale them.
- Docs page renames are accepted with `@docusaurus/plugin-client-redirects` so `/features/dashboard` → `/features/overview` and `/features/trends-analytics` → `/features/insights` preserve old URLs (the owner asked not to be limited by existing constraints).
- Screenshots are captured read-only from the provided PROD session; no Jira data is created or modified for captures; owner initials are acceptable; full names/keys/URLs/paths are masked.
- Website non-MCP naming: `trends-analytics` page renamed in visible copy to **Insights** while keeping its URL; its docs link points to the docs Insights page.
- Marketplace release notes: no Forge version bump; edit the listing now, use the notes on 7.0.0 if editable or on the next version.
- MCP endpoint: allowed in the Official MCP Registry `server.json` and shown in the Connect an AI Client screenshots (owner's 2027-01-01 feedback); personal full names, `KAN-*` keys, API key prefixes, internal URLs, and local paths stay masked.
- Website adds `/.well-known/ai-catalog.json` and the MCP server card for PulseMCP; the Glama backlink waits until a Glama listing exists; DNS auth is preferred over `/.well-known/mcp-registry-auth`.
- Docs getting-started is split: `ai-assisted-setup.md` stays Rovo-only and a new `getting-started/mcp-assisted-setup.md` covers external AI-client setup with visible copyable prompts.
- Test Cycles docs are split into a hub (`test-cycles.md`), execution/evidence (`test-cycle-execution.md`), and review/confirmation (`test-cycle-review.md`), with BDD Library authoring expanded with the Templates/Format/step composer/folders details.
