import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Expected footer markup, including the verified PPN membership added on 3 November 2026.
// Includes the approved Social Fabric Software branding applied on 2 December 2026;
// reversing that text change reproduces every preceding footer hash exactly.
// Intentional future content changes must explicitly update this fixture.
const originals = {
  '404.html': '8f3f32e55433403df7897ada403a04b41b18e6b72080456923dd8261e351843b',
  'about.html': 'e00ab14faeea239ec1b0967dcee35b8f2b2a1df8b1e0be6b3a12d38bfe5fdbb2',
  'accessibility.html': '49580f299a8066b4c8bd55089fb7dd9b525435990426dbf760c805104458679c',
  'citywest-supports.html': 'd200e93ddaa48f89bc518388f771cd752269ccc39efc168ce1ac102548f718b0',
  'contact.html': '019d4f63f9dee14f24d13dc9f6b57b688d23b0b9453ee8bcad7ebdf0bc49f1d6',
  'facts.html': 'be58ae38e60729541cc4eef395ad5eab3ef048bd7106220d423e14fe6daf01d4',
  'gallery.html': 'ca4a8f9e5425393a73f6b107dea7d02ffb81b55f78a6ff9d164be841da5fa626',
  'index.html': 'b09bbeffc6a9428b8cc0908b87e482df721a82c1bdaf11e8805391be00ae38b8',
  'learn.html': '064d2cd5561d659b916879a0208190bf8a1039d4e2bab27a34c5d467db92057b',
  'privacy.html': '568c55420bc24876998036f87de3009e38d433b6f237104266a8fe5d4b9df996',
  'quiz.html': '3b47d3d2b8bb2d0d15171718373273fbf956cb555bc490241c73b44f1b0016a3',
  'services.html': '00996930631a6bac635c1ff17db97c772f20524eef1f6e744b0589c7cac2fe0b',
};

test('footer retains the verified PPN membership, Quiz label, links, images and no-script routes', () => {
  for (const [path, expected] of Object.entries(originals)) {
    const html = readFileSync(new URL('../' + path, import.meta.url), 'utf8');
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer, path);
    assert.ok(!footer.includes('Take the quiz'), path);
    if (footer.includes('href="quiz.html"')) assert.ok(footer.includes('<a href="quiz.html">Quiz</a>'), path);
    assert.equal(createHash('sha256').update(footer).digest('hex'), expected, path);
  }
});
