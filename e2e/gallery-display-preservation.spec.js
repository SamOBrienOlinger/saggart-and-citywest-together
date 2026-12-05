import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const originals = JSON.parse(readFileSync(new URL('../tests/fixtures/community-gallery.json', import.meta.url), 'utf8')).images;

test('gallery preserves the approved 31-image order and framing before the reel', async ({ page }) => {
  await page.goto('/');
  const slides = page.locator('.community-slide:not(.community-reel)');
  const thumbnails = page.locator('.carousel-thumb:not(.carousel-thumb--reel) img');
  await expect(page.locator('.community-slide')).toHaveCount(originals.length + 1);
  await expect(page.locator('.carousel-thumb')).toHaveCount(originals.length + 1);
  await expect(slides).toHaveCount(originals.length);
  await expect(thumbnails).toHaveCount(originals.length);
  await expect(page.locator('.event-archive')).toHaveCount(0);
  expect(await slides.locator('img').evaluateAll(images => images.map(image => image.getAttribute('src'))))
    .toEqual(originals.map(image => image.src));
  expect(await thumbnails.evaluateAll(images => images.map(image => image.getAttribute('src'))))
    .toEqual(originals.map(image => image.src));
  // Preserve the original 28 thumbnails: slides 1–25 use cover and 26–28 contain.
  // The three appended council photographs also retain their full thumbnail framing.
  // File hashes alone cannot detect an unintended change to visible framing.
  const originalFraming = originals.map((_, index) => index < 25 ? 'cover' : 'contain');
  await expect.poll(() => thumbnails.evaluateAll(images => images.map(image => getComputedStyle(image).objectFit)))
    .toEqual(originalFraming);
  expect(await slides.locator('img').evaluateAll(images => images.map(image => getComputedStyle(image).objectFit)))
    .toEqual(originals.map(() => 'contain'));
  expect(originals.slice(13, 16).map(image => image.src.split('/').pop()))
    .toEqual(['potluck-poster.jpg', 'human-library-poster.jpg', 'village-clean-up-poster.jpg']);
});
