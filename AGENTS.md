# AGENTS.md

## Scope

Applies to the whole `testream/docs` repository.

## Meta descriptions and Bing SEO fixes

- Bing Webmaster Tools reports `Meta Description too long or too short` without saying which direction applies.
- When updating a page description for Bing, target **150–160 characters inclusive**, measured on the rendered HTML `meta[name="description"]` value (do not count YAML quotes).
- Do not shorten a flagged description below 150 characters just to avoid "too long"; check the exact character count before committing.
- Docs pages set descriptions in Markdown frontmatter (`description:`). `src/pages/index.tsx` sets its description through the `Layout` `description` prop.
- Run `npm run build` and check the compiled HTML meta tags before opening a PR.

## Deployment

- Production docs deploys are manual via the **Deploy to GitHub Pages** workflow (`workflow_dispatch`); merging a PR does not auto-deploy.
