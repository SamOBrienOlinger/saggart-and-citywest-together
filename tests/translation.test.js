import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildTranslationUrl, translationLanguages } from '../assets/js/translation.js';

test('translation control offers only the requested languages', () => {
  assert.deepEqual(translationLanguages.map(language => language.code), ['ar', 'fr', 'nl', 'de', 'it', 'es', 'pl', 'ro', 'pt', 'zh-CN', 'uk']);
  assert.equal(translationLanguages.find(language => language.code === 'ar').direction, 'rtl');
  assert.ok(translationLanguages.filter(language => language.direction === 'ltr').length === 10);
});

test('translation links preserve the source page and requested target language', () => {
  const url = new URL(buildTranslationUrl('ar', 'https://example.com/learn.html#health'));
  assert.equal(url.origin, 'https://translate.google.com');
  assert.equal(url.searchParams.get('sl'), 'en');
  assert.equal(url.searchParams.get('tl'), 'ar');
  assert.equal(url.searchParams.get('u'), 'https://example.com/learn.html#health');
  assert.throws(() => buildTranslationUrl('xx', 'https://example.com/'));
});

test('translation control is accessible and loads no third-party code until a language is chosen', async () => {
  const source = await readFile(new URL('../assets/js/translation.js', import.meta.url), 'utf8');
  assert.match(source, /aria-expanded/);
  assert.match(source, /aria-controls/);
  assert.match(source, /Escape/);
  assert.match(source, /target = '_blank'/);
  assert.match(source, /noopener noreferrer/);
  assert.doesNotMatch(source, /translate_a\/element\.js/);
  assert.match(source, /document\.documentElement\.dir = language\.direction/);
  assert.match(source, /toggle\.addEventListener\('click',/);
});

test('privacy notice explains the optional translation service', async () => {
  const privacy = await readFile(new URL('../privacy.html', import.meta.url), 'utf8');
  assert.match(privacy, /Google Translate/);
  assert.match(privacy, /only when you choose/);
  assert.match(privacy, /new tab/);
});

test('translation buttons retain visible focus and mobile layout safeguards', async () => {
  const styles = await readFile(new URL('../assets/css/styles.css', import.meta.url), 'utf8');
  assert.match(styles, /\.translate-toggle:focus-visible/);
  assert.match(styles, /\.translation-link:focus-visible/);
  assert.match(styles, /@media\(max-width:760px\)\{\.translate-menu/);
});

test('language switching uses the original page and retains its section', () => {
  const translated = 'https://samobrienolinger-github-io.translate.goog/saggart-and-citywest-together/facts.html?view=full&_x_tr_sl=en&_x_tr_tl=fr&_x_tr_hl=en#local-cso';
  for (const {code} of translationLanguages) {
    const url = new URL(buildTranslationUrl(code, translated));
    assert.equal(url.searchParams.get('u'), 'https://samobrienolinger.github.io/saggart-and-citywest-together/facts.html?view=full#local-cso');
    assert.equal(url.searchParams.get('tl'), code);
  }
  assert.throws(() => buildTranslationUrl('fr', 'javascript:alert(1)'));
});

test('branded subdomain translation returns to the original page and keeps its section', () => {
  for (const [proxy, host] of [
    ['www-saggart--citywest--together-socialfabricsoftware-com.translate.goog', 'www.saggart-citywest-together.socialfabricsoftware.com'],
    ['saggart--citywest--together-socialfabricsoftware-com.translate.goog', 'saggart-citywest-together.socialfabricsoftware.com'],
  ]) {
    const translated = `https://${proxy}/facts.html?view=full&_x_tr_sl=en&_x_tr_tl=fr&_x_tr_hl=en#local-cso`;
    const url = new URL(buildTranslationUrl('pl', translated));
    assert.equal(url.searchParams.get('u'), `https://${host}/facts.html?view=full#local-cso`);
    assert.equal(url.searchParams.get('tl'), 'pl');
  }
});

test('every public page keeps fallback languages in sync with the shared configuration', async () => {
  const { readdir } = await import('node:fs/promises');
  const root = new URL('../', import.meta.url);
  for (const filename of (await readdir(root)).filter(name => name.endsWith('.html'))) {
    const html = await readFile(new URL(filename, root), 'utf8');
    if (!html.includes('translation-fallback')) continue; // redirect/error pages without navigation
    const fallback = html.match(/<nav[^>]*translation-fallback[\s\S]*?<\/nav>/)[0];
    const links = [...fallback.matchAll(/<a href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)"[^>]*>([^<]+)/g)];
    assert.deepEqual(links.map(match => match[2]), translationLanguages.map(language => language.code), filename);
    for (const [, href, lang, hreflang, label] of links) {
      const url = new URL(href.replaceAll('&amp;', '&'));
      assert.equal(url.searchParams.get('tl'), lang, filename);
      assert.equal(hreflang, lang);
      assert.equal(label, translationLanguages.find(language => language.code === lang).nativeLabel);
      assert.equal(url.searchParams.get('u'), `https://samobrienolinger.github.io/saggart-and-citywest-together/${filename}`);
    }
  }
});

test('Polish and Romanian switching preserves each destination page and section', () => {
  for (const current of ['pl', 'ro']) {
    for (const page of ['index.html', 'contact.html', 'quiz.html', 'facts.html']) {
      for (const target of ['pl', 'ro']) {
        const url = new URL(buildTranslationUrl(target, `https://samobrienolinger-github-io.translate.goog/saggart-and-citywest-together/${page}?_x_tr_sl=en&_x_tr_tl=${current}#main`));
        assert.equal(url.searchParams.get('tl'), target);
        assert.equal(url.searchParams.get('u'), `https://samobrienolinger.github.io/saggart-and-citywest-together/${page}#main`);
      }
    }
  }
});
