import { readFile, readdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Keep source pages working on the existing project URL. The deployment metadata
// determines absolute URLs in the published artifact, including before cutover.
export const legacyBase = 'https://samobrienolinger.github.io/saggart-and-citywest-together/';
export function normalisePagesBase(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('Expected an HTTPS Pages base URL without credentials, query or fragment');
  }
  let path = url.pathname;
  while (path.endsWith('/')) path = path.slice(0, -1);
  url.pathname = path + '/';
  return url.href;
}

export function configurePageHtml(html, baseUrl) {
  const base = normalisePagesBase(baseUrl);
  return html.replaceAll('<base href="' + legacyBase + '">', '<base href="' + base + '">')
    .replaceAll(encodeURIComponent(legacyBase), encodeURIComponent(base));
}

async function main() {
  const base = normalisePagesBase(process.env.PAGES_BASE_URL);
  const root = new URL('../', import.meta.url);
  for (const filename of (await readdir(root)).filter(name => name.endsWith('.html'))) {
    const file = new URL(filename, root);
    const html = await readFile(file, 'utf8');
    const updated = configurePageHtml(html, base);
    if (updated !== html) await writeFile(file, updated, 'utf8');
  }
  console.log('Configured published 404 and translation fallback URLs for ' + base);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await main();
