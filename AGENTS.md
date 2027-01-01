# AGENTS.md

## Scope

Applies to the whole `testream/docs` repository: the public Docusaurus documentation site at https://docs.testream.app for Testream for Jira.

## Repository map

- `docs/` — public docs in `getting-started/`, `features/`, `reporters/`, `mcp/`, and `jira-integration/`. Internal plans/specs live locally in `docs/superpowers/`, which is git-ignored and excluded from the Docusaurus build so it is not bundled into the docs site.
- `sidebars.ts` — explicit navigation tree and category order. Every public page must be added here (internal/unlisted pages excepted).
- `src/pages/index.tsx` + `index.module.css` — custom homepage and manual `<Head>` metadata/JSON-LD. For frontend design work, see `.github/skills/frontend-design/SKILL.MD`.
- `src/theme/DocItem/index.tsx` — wraps every doc page with `WebPage` JSON-LD built from `title`, `description`, and permalink.
- `src/components/ProductScreenshot.tsx` — homepage screenshot component. Markdown pages use standard `![alt](/img/...)` images instead.
- `static/` — images (`img/product/` for new product screenshots; `img/jira/` for existing Jira UI captures), `llms.txt`, `robots.txt`, `BingSiteAuth.xml`, and the public IndexNow key file.
- `scripts/`, `.github/workflows/deploy.yml`, `docusaurus.config.ts` — postbuild 404 noindex script (run by the `build` command), IndexNow submission, sitemap priorities/exclusions, and site config.

## Content and product accuracy

- Voice: practical, framework-neutral, outcome-first, concise, and written for the whole team. Open with what the reader can do, then give steps or reference material; use second person ("you"/"your team").
- Page structure: frontmatter (`sidebar_position`, `title`, `description`, `keywords`), an H1 matching `title`, short scannable sections, tables for choices/options/statuses, numbered steps with exact Jira UI labels in bold (for example **Testream → Settings → AI agents (MCP)**), sparing `:::info`/`:::tip`/`:::warning` callouts, and a `## Next Steps` or `## What's Next?` section where it fits. Match the tone and layout of nearby pages.
- Use exact product names and casing: **Testream for Jira**, **Testream MCP**, **BDD Specs**, **BDD Library**, **BDD Coverage Agent**, **Testream Setup Agent**, **Test Cycles**, **Release Visibility**, **Test Run Details**, **Test Suite Changes**. The approved Marketplace listing name is **Testream – Test Management for Jira with MCP & Rovo** (use the ID-only Marketplace URL `https://marketplace.atlassian.com/apps/3048460704` in public links so a rename cannot stale them).
- Document only shipped behavior you can verify. Keep capability claims, tool names, counts, and limitations synchronized across all six `docs/mcp/*.md` pages and `static/llms.txt`; grep repeated counts/limitations when changing a capability. Do not document future, reserved, or unavailable tools.
- Keep Rovo and BDD Coverage Agent boundaries explicit: they assist setup, drafting, and evidence review; a person reviews and decides. Do not imply that a passing test automatically proves behavior coverage or that skipping a result counts as evidence.
- Use placeholders such as `TESTREAM_API_KEY` and `<MCP_URL_FROM_SETTINGS>` in examples. Never put real keys, credentials, personal names/emails, private admin URLs, or internal Jira ticket keys (`KAN-…`) in public docs. Ticket keys belong only in branch names, commits, and PR text. Real sample project/run names (`FORGE-APP`, `BACKEND-API`) and counts are allowed only after verifying them against live runs.

## Links, images, and navigation

- Use relative links for docs pages (`./...`, `../...`, anchors) and absolute `https://testream.app/...` links for marketing/evaluation pages. External links are fine for official Marketplace, GitHub, npm, and framework documentation.
- Docs URLs are root-relative (`routeBasePath: '/'`, `trailingSlash: false`). New public pages use lowercase kebab-case filenames and must be added to `sidebars.ts`.
- Every image needs descriptive alt text. Put new product screenshots in `static/img/product/` and reference them as `/img/product/...`; keep existing `/img/jira/` captures where they fit. Follow the existing italic caption style under screenshots. Check captures for secrets, personal details, and unrelated tickets before committing.
- `onBrokenLinks` and `onBrokenMarkdownLinks` are both set to `throw`, so every task must leave `npm run build` passing.

## SEO, GEO, and search-engine operations

- Frontmatter `title` and `description` drive page meta tags and the automatic `WebPage` JSON-LD. Do not add hand-written canonical tags to Markdown pages; `docusaurus.config.ts` owns canonical URLs (`https://docs.testream.app`).
- Bing Webmaster Tools may warn `Meta Description too long or too short` without saying which direction applies. For a page being tuned against Bing, target **150–160 characters inclusive**, measured on the rendered HTML `meta[name="description"]` value (not YAML quotes). Never shorten below 150 just to satisfy the warning; verify the built HTML after `npm run build`.
- The custom homepage in `src/pages/index.tsx` sets its own `Layout` description, `twitter:*` tags, canonical link, and `WebSite` JSON-LD. Keep those values consistent when editing homepage copy or metadata.
- `static/llms.txt` is the hand-maintained GEO/AI index. Update it when adding or renaming key public docs or changing product summaries; use absolute `https://docs.testream.app/...` links and accurate one-line descriptions. Keep `README.md` consistent if IndexNow automation or commands change.
- The sitemap is generated by `docusaurus.config.ts`: it excludes `/search` and all `/superpowers/` routes, computes `lastmod` from Markdown file mtimes, and applies custom priorities. Add priority rules for strategic new sections. Internal plans/specs live in `docs/superpowers/`, which is git-ignored and excluded from the Docusaurus docs plugin; never commit or bundle them into the public site, navigation, sitemap, or `llms.txt`.
- `static/robots.txt` intentionally allows `/llms.txt`; it blocks `/search`, `/404.html`, `/search-index.json`, and `*.LICENSE.txt`, sets `Crawl-Delay` (global 10, Bingbot 5), and points to the sitemap. `scripts/add-noindex-404.mjs` runs at the end of `npm run build` and adds `noindex` to `build/404.html`. Do not weaken or bypass these settings without a clear reason.
- IndexNow: the host is `docs.testream.app`. The manual deploy workflow submits every URL from `build/sitemap.xml` after a successful production deploy (the script skips `/search`). Keep the public key file `static/76e19286e39a4bd8b8ff5f7354936f58.txt`, `scripts/indexnow.mjs` constants, and `README.md` in sync if the key or endpoint changes.
- Monitoring references: Google Search Console property `sc-domain:testream.app` covers this site; Bing Webmaster Tools uses the site `docs.testream.app`. For new public pages, verify the built sitemap/meta, resubmit `https://docs.testream.app/sitemap.xml` in GSC, and use GSC URL Inspection → Request indexing for URLs Google does not know. Google's Indexing API is not for general docs pages. Use authorized browser/tool sessions; never hardcode credentials.

## Commands and verification

- Node 20.19+ (CI uses Node 24), npm, and the committed `package-lock.json`.
- `npm ci` — install dependencies.
- `npm run build` — production build; also runs the 404 noindex postbuild and fails on broken links.
- `npm run test:indexnow` — IndexNow unit tests.
- `npm run build && npm run indexnow:dry-run -- --sitemap build/sitemap.xml` — validate the IndexNow payload. Do not run a real submission during normal PR work unless asked.
- `npm run typecheck` — TypeScript check when editing `src/` or config files.
- `npm run serve` — preview the built site locally.

## Deployment and git

- Production deployment is manual via the GitHub Actions **Deploy to GitHub Pages** workflow (`workflow_dispatch`). Merging a PR does not publish the site. Do not merge, deploy, or submit to live services without explicit approval.
- Work on a branch and open a PR against `main`. Follow the conventional commit/PR style seen in history (`docs: ...`, `docs(mcp): ...`, `fix(seo): ...`, optional `(KAN-xxx)`), and include the validation you ran in the PR body.
- Historical references: `docs/superpowers/plans/2026-07-27-bing-seo-fixes.md` records prior Bing SEO fixes and the 150–160 description target; `README.md` documents IndexNow automation. Keep these useful references accurate when changing the related behavior.
