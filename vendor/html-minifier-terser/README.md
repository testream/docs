# html-minifier-terser compatibility shim

`html-minifier-terser` (all published versions through `8.0.0`) has several open
security advisories with **no patched release**, including XSS through
`processScripts`/`decodeEntities`/`minifyCSS` and `minifyURLs` origin confusion.
Docusaurus (`@docusaurus/bundler`) and `html-webpack-plugin` require this
package by name for build-time HTML minification.

This local package keeps the same CommonJS `minify(html)` API but delegates to
`@swc/html` using the same conservative options Docusaurus uses for its native
SWC HTML minifier. The package version is `9.0.0` so it falls outside the
advisory range for the unmaintained `html-minifier-terser` package.

The override lives in the root `package.json`:

```json
"overrides": {
  "html-minifier-terser": "file:./vendor/html-minifier-terser"
}
```
