import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const directory = read('services.html');
const main = directory.match(/<main\b[\s\S]*?<\/main>/)[0];

test('the shared menu and homepage routes lead to the services directory', () => {
  for (const page of readdirSync('.').filter(path => path.endsWith('.html'))) {
    const menu = read(page).match(/<ul id="site-menu"[\s\S]*?<\/ul>/)[0];
    assert.match(menu, /href="services\.html" data-nav="services"[^>]*>Services and organisations<\/a>/, page);
  }
  const home = read('index.html');
  assert.match(home, /<section id="local-services"[\s\S]*?href="services\.html">View all services and organisations/);
  assert.match(home, /href="services\.html">Find local services<\/a>/);
  assert.match(read('citywest-supports.html'), /href="services\.html#citywest-supports"/);
});

test('static directory topics, provider contacts and destination fragments are complete', () => {
  const sections = [...main.matchAll(/<section class="service-group" id="([^"]+)"/g)].map(match => match[1]);
  const jumps = [...main.matchAll(/<a href="#(?!directory")([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(sections).size, 6);
  assert.deepEqual(jumps, sections);
  const items = [...main.matchAll(/<li data-terms="[^"]+">[\s\S]*?<\/li>/g)];
  assert.ok(items.length >= 18);
  for (const [item] of items) {
    assert.match(item, /<h3><a href="[^"]+"/);
    assert.match(item, /<p>[^<]+<\/p>/);
  }
  for (const [_, file, target] of main.matchAll(/href="([^"#]*\.html)?#([^"]+)"/g)) {
    assert.ok(read(file || 'services.html').includes('id="' + target + '"'), target);
  }
  for (const [_, number, label] of main.matchAll(/href="tel:([^"]+)">Call <bdi dir="ltr">([^<]+)<\/bdi>/g)) {
    assert.equal(number, '+353' + label.replace(/\s/g, '').slice(1));
  }
  for (const [link] of main.matchAll(/<a href="https:[\s\S]*?<\/a>/g)) {
    assert.match(link, /target="_blank" rel="noopener noreferrer"/);
    assert.match(link, /opens in a new tab/);
  }
});
