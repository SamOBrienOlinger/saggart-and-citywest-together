import { test, expect } from '@playwright/test';
import { expectTextReflow } from './text-reflow.mjs';

const reelURL = 'https://www.instagram.com/reel/DgikzgUNnkd/';
const embedURL = `${reelURL}embed/`;
const cover = 'assets/images/community/world-of-rhythm-reel-cover.jpg';

async function activate(locator, touch) {
  if (touch) await locator.tap();
  else await locator.click();
}

function watchInstagramRequests(page) {
  const requests = [];
  page.on('request', request => {
    const host = new URL(request.url()).hostname;
    if (/(^|\.)(instagram\.com|cdninstagram\.com|fbcdn\.net)$/.test(host)) requests.push(request.url());
  });
  return requests;
}

async function openHomepageWithReel(page) {
  await page.goto('/');
  await expect(page.locator('.carousel-controls')).toBeVisible();
  await expect(page.locator('[data-current]')).toHaveText('1');
  await expect(page.locator('.community-slide').first()).toHaveClass('community-slide community-reel');
  await expect(page.locator('.carousel-thumb').first()).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('.community-reel')).toHaveAttribute('aria-hidden', 'false');
}

test('Instagram loads only after explicit consent and stops when the reel dialog closes', async ({ page, hasTouch }) => {
  const requests = watchInstagramRequests(page);
  // Verify our integration without depending on Instagram availability or sign-in.
  await page.route('https://www.instagram.com/**', route => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><html><body><main>Instagram embed stub</main></body></html>',
  }));
  await openHomepageWithReel(page);
  const opener = page.locator('[data-open-reel]');
  const dialog = page.locator('.reel-dialog');
  const load = dialog.locator('.reel-load');
  const iframe = dialog.locator('#reel-player iframe');
  expect(requests).toEqual([]);
  await expect(page.locator('iframe')).toHaveCount(0);

  await activate(opener, hasTouch);
  await expect(dialog).toBeVisible();
  await expect(load).toBeVisible();
  await expect(iframe).toHaveCount(0);
  expect(requests).toEqual([]);

  await activate(load, hasTouch);
  await expect(iframe).toHaveAttribute('src', embedURL);
  await expect(iframe).toHaveAttribute('title', 'A World of Rhythm — Instagram reel');
  await expect(dialog.frameLocator('iframe').getByText('Instagram embed stub')).toBeVisible();
  await expect.poll(() => requests).toEqual([embedURL]);
  await expect(load).toBeHidden();
  await activate(dialog.locator('.reel-close'), hasTouch);
  await expect(dialog).toBeHidden();
  await expect(iframe).toHaveCount(0);
  await expect(opener).toBeFocused();

  // Reopening never silently grants permission for another third-party load.
  await activate(opener, hasTouch);
  await expect(load).toBeVisible();
  await expect(iframe).toHaveCount(0);
  expect(requests).toEqual([embedURL]);
  await activate(load, hasTouch);
  await expect.poll(() => requests).toEqual([embedURL, embedURL]);
  await expect(iframe).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(iframe).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test('the first reel card and dialog fit the viewport without the removed labels', async ({ page, hasTouch }) => {
  const requests = watchInstagramRequests(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openHomepageWithReel(page);
  const card = page.locator('.community-reel');
  await expect(card).toHaveAttribute('aria-label', '1 of 32');
  await expect(card).toContainText('A World of Rhythm');
  const image = card.locator(`img[src="${cover}"]`);
  await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
  await expect(page.locator('.carousel-thumb--reel img')).toHaveAttribute('src', cover);
  await expect(card.locator('.reel-eyebrow')).toHaveCount(0);
  await expect(card.locator(`a[href="${reelURL}"]`)).toHaveCount(0);
  await expect(page.getByText('Open on Instagram', { exact: true })).toHaveCount(0);
  await expectTextReflow(page, expect, 'reel card');
  await activate(card.locator('[data-open-reel]'), hasTouch);
  const dialog = page.locator('.reel-dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(`a[href="${reelURL}"]`)).toHaveCount(0);
  await expectTextReflow(page, expect, 'reel dialog');
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(requests).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, storageState: { cookies: [], origins: [] } });
  test('the reel remains reachable through the native carousel and direct link', async ({ page }) => {
    const requests = watchInstagramRequests(page);
    await page.goto('/');
    const card = page.locator('.community-reel');
    await card.evaluate(element => element.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }));
    await expect(card).toBeInViewport();
    await expect(card.locator('[data-open-reel]')).toBeHidden();
    const fallback = card.locator(`a[href="${reelURL}"]`);
    await expect(fallback).toBeVisible();
    await expect(fallback).toContainText('Watch reel');
    await expect(fallback).toHaveAttribute('target', '_blank');
    await expect(fallback).toHaveAttribute('rel', /noopener/);
    await expect(fallback).toHaveAttribute('rel', /noreferrer/);
    await expect(card.locator(`a[href="${reelURL}"]`)).toBeInViewport();
    await expect(page.locator('iframe')).toHaveCount(0);
    await expectTextReflow(page, expect, 'reel without JavaScript');
    expect(requests).toEqual([]);
  });
});
