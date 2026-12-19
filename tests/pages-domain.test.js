import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { configurePageHtml, legacyBase, normalisePagesBase } from '../scripts/configure-pages-domain.mjs';

const canonical = 'https://saggart-citywest-together.socialfabricsoftware.com/';

test('legacy Pages deployment retains the original base and translation URLs', async () => {
  const html = await readFile(new URL('../404.html', import.meta.url), 'utf8');
  assert.equal(configurePageHtml(html, legacyBase.slice(0, -1)), html);
});

test('custom Pages deployment sets 404 base and translation fallback without altering relative links', async () => {
  for (const filename of ['404.html', 'facts.html', 'index.html', 'services.html']) {
    const html = await readFile(new URL('../' + filename, import.meta.url), 'utf8');
    const output = configurePageHtml(html, canonical.slice(0, -1));
    assert.ok(output.includes(encodeURIComponent(canonical) + filename), filename);
    assert.ok(!output.includes(encodeURIComponent(legacyBase)), filename);
    assert.equal(output.includes('href="assets/'), html.includes('href="assets/'), filename);
    if (filename === '404.html') assert.ok(output.includes('<base href="' + canonical + '">'));
  }
});

test('invalid deployment bases are rejected', () => {
  for (const url of ['http://example.com', 'https://example.com?x=1', 'https://example.com/#fragment', 'https://user:pass@example.com/']) {
    assert.throws(() => normalisePagesBase(url));
  }
});

test('canonical metadata follows the published hostname and route', () => {
  const html = '<html><head><title>Site</title></head></html>';
  assert.ok(configurePageHtml(html, canonical, 'index.html').includes('rel="canonical" href="' + canonical + '"'));
  assert.ok(configurePageHtml(html, canonical, 'facts.html').includes('rel="canonical" href="' + canonical + 'facts.html"'));
  assert.ok(configurePageHtml(html, legacyBase, 'index.html').includes('rel="canonical" href="' + legacyBase + '"'));
  assert.equal(configurePageHtml(html, canonical, '404.html'), html);
});

test('Pages metadata reported over HTTP becomes the secure canonical URL', () => {
  assert.equal(normalisePagesBase('http://saggart-citywest-together.socialfabricsoftware.com'), canonical);
  assert.equal(normalisePagesBase('http://samobrienolinger.github.io/saggart-and-citywest-together/'), legacyBase);
  assert.throws(() => normalisePagesBase('http://example.com/'));
  assert.throws(() => normalisePagesBase('http://saggart-citywest-together.socialfabricsoftware.com:8080/'));
});
