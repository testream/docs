---
title: Docs Footer and Navigation Link Improvements Design
description: Design for updating the Testream docs footer columns and adding a Marketplace install CTA.
unlisted: true
---

# Docs Footer and Navigation Link Improvements — Design

> Date: 2026-12-24
> Status: Draft
> Repository: `/Users/hasanturan/Desktop/Projects/docs`

## 1. Intent and why

The current `docs.testream.app` footer is outdated: its "Documentation" column lists only two pages, "Resources" is mislabeled and mixes CLI Reporter (also under Reporters) with Jira Integration, and the footer has no link to the Atlassian Marketplace listing where readers install Testream for Jira. It also omits most docs sections (MCP & AI Agents, Automated Evidence, BDD/Manual QA/Releases, Popular guides) and the `/llms.txt` index.

Major docs sites (Docusaurus, Tailwind, Docker, GitHub Docs, Supabase, Stripe, Netlify) use task-based footer columns, lead with install/get-started links, include a support/community group, and surface an `llms.txt` link.

## 2. Goals

- Replace the footer with four task-based columns:
  - **Get started**: Install on Jira Marketplace (external), Quick Start, Installation, Rovo Setup Agent.
  - **Documentation**: Introduction (`/intro`), MCP & AI Agents, Reporters, Automated Evidence, BDD, Manual QA & Releases, Jira Integration.
  - **Popular guides**: BDD Coverage Agent, Release Visibility, Test Cycles, Failure Inspection.
  - **Resources**: Testream website, GitHub, npm packages, llms.txt (`https://docs.testream.app/llms.txt`), Contact support (`mailto:contact@testream.app`).
- Add a persistent **Install for Jira** CTA in the navbar linking to the Marketplace listing, styled as a primary button, visible in light and dark themes.
- Keep the existing copyright line.
- Use only links already verified in the repo: Marketplace URL from `src/pages/index.tsx`, docs routes from `sidebars.ts`, `/llms.txt` from `static/llms.txt`, and support email from `README.md`.

## 3. Non-goals

- No page content edits, sidebar changes, homepage changes, or new docs pages.
- No "Was this helpful?" feedback widget or custom footer swizzle in this change.
- No new social/status/changelog links unless a verified URL is confirmed.
- No merge, deploy, or IndexNow submission without explicit approval.

## 4. Constraints

- Edit `docusaurus.config.ts` `themeConfig.navbar.items` and `themeConfig.footer.links`.
- Navbar button styling goes in `src/css/custom.css`, matching existing tokens and reduced-motion/focus behavior.
- `onBrokenLinks` and `onBrokenMarkdownLinks` are `throw`; `npm run build` must pass.
- External links use absolute `https://` URLs; docs links use `to`/relative routes; `/llms.txt` uses the absolute canonical URL `https://docs.testream.app/llms.txt` so Docusaurus's broken-link checker accepts it; support uses `mailto:`.

## 5. Approaches

- **Chosen — A: task-based 4 columns + navbar install CTA.** Covers all major hubs, includes Marketplace, MCP, BDD/Release guides and `llms.txt`, avoids duplicating CLI Reporter, and matches the pattern used by major docs sites.
- **Rejected — B: full docs sitemap footer.** Mirrors all sidebar categories with many links; every new page requires footer maintenance and the footer becomes tall.
- **Rejected — C: minimal cleanup.** Fixes labels and adds Marketplace but leaves most docs sections unreachable from the footer.

## 6. Files and changes

- `docusaurus.config.ts`
  - Footer columns and links exactly as listed in Goals, in that order.
  - Column titles: `Get started`, `Documentation`, `Popular guides`, `Resources`.
  - Navbar items: keep Documentation (left); add `Install for Jira` CTA to the right (after GitHub) with `href` set to the Marketplace URL, `position: 'right'`, and a dedicated className.
- `src/css/custom.css`
  - Style the navbar CTA with existing primary color tokens; white/on-accent text in both themes; compact padding; visible hover/focus states.

## 7. Verification

- `npm run typecheck` passes.
- `npm run build` passes with broken-link checks.
- Inspect `build/index.html` and a docs page: footer contains all four columns and expected `href`s; navbar CTA appears with Marketplace URL; `build/llms.txt` exists and `/llms.txt` link resolves.
- Spot-check light/dark navbar contrast and mobile footer wrapping via `npm run serve` if feasible.
- Work on a branch and open a PR; do not merge/deploy without explicit approval.

## 8. Decisions left to the builder

- Exact navbar CTA label (`Install for Jira` vs `Install on Jira`) and responsive sizing details.
- Whether the Marketplace footer link label needs an external-link cue such as `↗`.
- Minor CSS spacing to match existing navbar/footer rhythm.
