---
title: Docs Footer and Navigation Link Improvements Implementation Plan
description: Implementation plan for updating the Testream docs footer columns and adding a Marketplace install CTA.
unlisted: true
---

# Docs Footer and Navigation Link Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the outdated docs footer with four task-based link columns and add a persistent Marketplace install CTA to the navbar.

**Architecture:** All link changes live in `docusaurus.config.ts` (`themeConfig.footer.links` and `themeConfig.navbar.items`). Navbar button styling is added in `src/css/custom.css` using existing theme tokens. Only verified links already present in the repo are used.

**Tech Stack:** Docusaurus v3, TypeScript config, CSS (Infima variables).

**Spec:** `docs/superpowers/specs/2026-12-24-site-footer-navigation-design.md`

## Global Constraints

- Repository: `/Users/hasanturan/Desktop/Projects/docs`; work on a branch and open a PR against `main`.
- `onBrokenLinks` and `onBrokenMarkdownLinks` are `throw`; `npm run build` must pass.
- Marketplace URL: `https://marketplace.atlassian.com/apps/3048460704/testream-automated-test-management-for-jira`.
- Footer columns and order: **Get started**, **Documentation**, **Popular guides**, **Resources**.
- Footer labels/links exact:
  - Get started: Install on Jira Marketplace (href Marketplace), Quick Start (`/getting-started/quick-start`), Installation (`/getting-started/installation`), Rovo Setup Agent (`/features/rovo-setup-agent`).
  - Documentation: Introduction (`/intro`), MCP & AI Agents (`/mcp/overview`), Reporters (`/reporters/playwright`), Automated Evidence (`/features/dashboard`), BDD, Manual QA & Releases (`/features/bdd-gherkin-specs`), Jira Integration (`/jira-integration/overview`).
  - Popular guides: BDD Coverage Agent (`/features/bdd-coverage-agent`), Release Visibility (`/features/release-visibility`), Test Cycles (`/features/test-cycles`), Failure Inspection (`/features/failure-inspection`).
  - Resources: Testream website (`https://testream.app`), GitHub (`https://github.com/testream`), npm packages (`https://www.npmjs.com/org/testream`), llms.txt (`href: 'https://docs.testream.app/llms.txt'`), Contact support (`mailto:contact@testream.app`).
- Navbar addition: `Install for Jira` CTA on the right after GitHub, linking to the Marketplace URL, class `navbar__install-cta`.
- Keep the existing copyright line unchanged.
- No content, sidebar, homepage, or docs page changes.
- No merge or deploy without explicit approval.

## Review Focus

- **Marketplace link absent or wrong URL** — footer and navbar both resolve to the Marketplace listing; verify in built HTML.
- **Footer column labels or ordering drift** — headings and link order match the spec and the sketch approved by the owner.
- **Broken or misplaced docs route** — every `to` route resolves in `npm run build` and appears in built HTML.
- **`/llms.txt` link treated as unknown route** — build passes and anchor targets `/llms.txt`; file exists at `build/llms.txt`.
- **Navbar CTA illegible in light/dark themes or unstyled in mobile drawer** — uses theme tokens with sufficient contrast, desktop-only button selector does not break drawer links.

---

### Task 1: Update footer columns and navbar CTA

**Files:**
- Modify: `docusaurus.config.ts` (navbar items and footer links)
- Modify: `src/css/custom.css` (navbar CTA styling)

**Interfaces:**
- Produces: footer link columns and navbar CTA class `.navbar__install-cta` used by verification only; no downstream code depends on them.

- [x] **Step 1: Update `themeConfig.navbar.items` in `docusaurus.config.ts`**

Keep Documentation (left), Website, and GitHub (right). Append:

```ts
{
  href: 'https://marketplace.atlassian.com/apps/3048460704/testream-automated-test-management-for-jira',
  label: 'Install for Jira',
  position: 'right',
  className: 'navbar__install-cta',
},
```

- [x] **Step 2: Replace `themeConfig.footer.links` in `docusaurus.config.ts`**

Use the four columns and exact labels/links from Global Constraints. Keep `style: 'dark'` and the existing `copyright` value.

- [x] **Step 3: Add navbar CTA styling in `src/css/custom.css`**

Style `.navbar__item.navbar__install-cta` as a compact primary button using `--ifm-color-primary`, `--ifm-color-primary-dark`, `--testream-on-accent`, and `--ifm-button-border-radius`; include hover/focus states. Do not target `.menu__link` so mobile drawer links keep default styling.

- [x] **Step 4: Verify typecheck and build**

Run: `npm run typecheck && npm run build`
Expected: both pass with no broken-link errors.

- [x] **Step 5: Verify generated HTML and assets**

Run a grep/assertion against `build/index.html` confirming:
- Footer contains the four headings and all expected hrefs including the Marketplace URL, `https://docs.testream.app/llms.txt`, and `mailto:contact@testream.app`.
- Navbar includes the `Install for Jira` CTA with `navbar__install-cta` and the Marketplace URL.
- `build/llms.txt` exists.

- [x] **Step 6: Commit**

```bash
git add docusaurus.config.ts src/css/custom.css docs/superpowers/specs/2026-12-24-site-footer-navigation-design.md docs/superpowers/plans/2026-12-24-site-footer-navigation.md
git commit -m "docs: refresh footer links and add Marketplace install CTA"
```

- [x] **Step 7: Push branch and open PR**

Push the branch and open a PR against `main` following existing conventional style, including validation performed. Do not merge or deploy.
