'use strict';

const swcHtml = require('@swc/html');

// Mirrors the options Docusaurus uses for its native SWC HTML minifier so
// React hydration and social-card head tags stay intact.
const SWC_OPTIONS = {
  removeComments: false,
  preserveComments: [],
  tagOmission: 'keep-head-and-body',
  sortSpaceSeparatedAttributeValues: false,
  sortAttributes: false,
  normalizeAttributes: false,
  removeEmptyAttributes: false,
  removeRedundantAttributes: 'none',
  minifyJs: true,
  minifyJson: true,
  minifyCss: true,
};

function formatError(error) {
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object' && 'message' in error) {
    return String(error.message);
  }
  return JSON.stringify(error);
}

module.exports = {
  async minify(html) {
    const source = String(html);
    const input = Buffer.from(source, 'utf8');
    const result = /^\s*<!doctype/i.test(source)
      ? await swcHtml.minify(input, SWC_OPTIONS)
      : await swcHtml.minifyFragment(input, SWC_OPTIONS);
    const errors = Array.isArray(result.errors) ? result.errors : [];
    if (errors.length > 0) {
      throw new Error(
        `HTML minification failed: ${errors.map(formatError).join('; ')}`,
      );
    }
    return result.code;
  },
};
