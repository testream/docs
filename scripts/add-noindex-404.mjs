/**
 * Post-build script: Injects a noindex meta tag into build/404.html
 * to prevent search engines from indexing the 404 page.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = resolve(__dirname, '..', 'build', '404.html');

const noindexMeta = '<meta name="robots" content="noindex">';

try {
  let html = readFileSync(filePath, 'utf-8');

  if (html.includes(noindexMeta)) {
    console.log('ℹ️ build/404.html already contains the noindex meta tag.');
  } else {
    // The HTML minifier may omit quotes around the charset value.
    const charsetMeta = /<meta\s+charset=["']?utf-8["']?\s*\/?>/i;
    if (!charsetMeta.test(html)) {
      throw new Error('Could not find the UTF-8 charset meta tag in 404.html');
    }

    // Insert noindex meta tag right after the charset declaration
    html = html.replace(charsetMeta, (match) => `${match}\n${noindexMeta}`);
    if (!html.includes(noindexMeta)) {
      throw new Error('Failed to insert the noindex meta tag into 404.html');
    }

    writeFileSync(filePath, html, 'utf-8');
    console.log('✅ Injected noindex meta tag into build/404.html');
  }
} catch (err) {
  if (err.code === 'ENOENT') {
    console.error('❌ build/404.html not found. Run `npm run build` first.');
  } else {
    console.error('❌ Failed to inject noindex into 404.html:', err.message);
  }
  process.exit(1);
}
