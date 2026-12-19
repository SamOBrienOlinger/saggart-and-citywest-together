import { chromium } from '/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Capture the public deployment, never a local development server.
const base = 'https://saggart-citywest-together.socialfabricsoftware.com/';
const out = new URL('./', import.meta.url);
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', headless: true, args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, locale: 'en-IE', reducedMotion: 'reduce' });
const page = await context.newPage();
const records = [];
const homeCommunityOnly = process.argv.includes('--home-community');
async function settle() {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].filter(img => {
      const r = img.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
    }).map(img => img.decode().catch(() => {})));
  });
  await page.waitForTimeout(500);
}
async function open(path = '') {
  await page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
  const reject = page.locator('#site-privacy-banner:not([hidden]) [data-reject]');
  if (await reject.isVisible()) await reject.click();
  await settle();
}
async function align(selector, offset = 110) {
  await page.locator(selector).first().scrollIntoViewIfNeeded();
  await page.evaluate(({ selector, offset }) => {
    const top = document.querySelector(selector).getBoundingClientRect().top + scrollY - offset;
    scrollTo({ top, behavior: 'instant' });
  }, { selector, offset });
  await settle();
}
async function capture(file, subject) {
  await settle();
  await page.screenshot({ path: new URL(file, out).pathname });
  records.push({ file, capturedAt: new Date().toISOString(), requestedBase: base, url: page.url(), viewport: page.viewportSize(), subject });
}
try {
  await mkdir(out, { recursive: true });
  await open();
  await page.setViewportSize({ width: 1264, height: 1322 });
  await page.locator('[data-slide="5"]').click();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await capture('home-community.png', 'Homepage: full welcome and primary actions followed by the community section, with the two Samhain-costumed participants selected');
  if (!homeCommunityOnly) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await open();
    await capture('home-desktop.png', 'Homepage: illustrated welcome and navigation');
    await page.setViewportSize({ width: 390, height: 844 });
    await open();
    await capture('home-mobile.png', 'Mobile homepage: responsive illustration and compact navigation');
    await page.setViewportSize({ width: 1440, height: 1000 });
    await open('learn.html');
    await capture('explore-desktop.png', 'Explore: topic buttons and beginning of local learning cards');
    await page.locator('.explore-topic[href="#heritage"]').click();
    await page.locator('#photo-mill').evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    // Selecting the mill thumbnail is a normal gallery action.
    const millThumb = page.locator('button[data-gallery-id="photo-mill"], button[data-photo="photo-mill"], button[aria-controls="photo-mill"]');
    if (await millThumb.count()) await millThumb.first().click();
    else {
      const labelled = page.getByRole('button', { name: /mill/i });
      if (await labelled.count()) await labelled.first().click();
    }
    await page.locator('#photo-mill [data-gallery-open]').click();
    await page.locator('.history-dialog[open]').waitFor();
    await capture('history-viewer.png', 'History: full-photograph viewer opened from the mill photograph');
    await open('citywest-supports.html');
    await capture('supports-desktop.png', 'Citywest IPAS supports: task links and service directory');
    await open('quiz.html');
    await page.locator('#start-quiz').click();
    await page.locator('#answer-options button').first().click();
    await page.locator('#feedback:not([hidden])').waitFor();
    await align('#quiz-app');
    await capture('quiz-feedback.png', 'Quiz: one answer selected, feedback, source link and next-question action');
    await open('facts.html');
    await align('#migration', 150);
    await capture('facts-desktop.png', 'Facts: evidence-led resource cards and clear reading actions');
    await open();
    await page.locator('[data-slide="29"]').click();
    await align('.community-section');
    await capture('community-desktop.png', 'Community: photograph carousel, thumbnails and Get involved action');
  }
  let previous = null;
  if (homeCommunityOnly) {
    try { previous = JSON.parse(await readFile(new URL('captures.json', out), 'utf8')); } catch {}
  }
  const result = previous ? { ...previous, records: [...previous.records.filter(record => !records.some(fresh => fresh.file === record.file)), ...records] } : { capturedAt: new Date().toISOString(), browser: await browser.version(), records };
  await writeFile(new URL('captures.json', out), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(records, null, 2));
} finally { await browser.close(); }
