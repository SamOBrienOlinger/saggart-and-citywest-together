import { test, expect } from '@playwright/test';
import { expectTextReflow } from './text-reflow.mjs';

test('gallery captions and keyboard focus follow the selected item', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const reel = page.locator('[data-open-reel]');
  const caption = page.locator('[data-slide-caption]');
  const selectedPhoto = page.locator('.community-slide[aria-hidden="false"] .photo-open');
  await expect(caption).toHaveText('Instagram reel');
  await reel.scrollIntoViewIfNeeded();
  const next = page.locator('[data-next]');
  const arrowOffset = () => next.evaluate(button =>
    button.getBoundingClientRect().top - button.closest('.community-carousel').getBoundingClientRect().top);
  const startOffset = await arrowOffset();
  await reel.press('ArrowRight');
  await expect(selectedPhoto).toBeFocused();
  await expect(caption).toHaveText('Joining in Samhain activities');
  await expect(selectedPhoto).toBeInViewport();
  await expect.poll(() => selectedPhoto.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.locator('.community-carousel').screenshot({ path: info.outputPath('community-photo.png') });
  expect(Math.abs(await arrowOffset() - startOffset)).toBeLessThan(1);

  await page.keyboard.press('End');
  await expect(selectedPhoto).toBeFocused();
  await expect(caption).toHaveText('Group holding certificates');
  await page.keyboard.press('ArrowRight');
  await expect(reel).toBeFocused();
  await expect(caption).toHaveText('Instagram reel');
  await expect(page.locator('iframe')).toHaveCount(0);

  await page.evaluate(() => { document.documentElement.dir = 'rtl'; });
  await expect(next.locator('img')).toHaveCSS('transform', 'matrix(-1, 0, 0, 1, 0, 0)');
  await reel.press('ArrowLeft');
  await expect(selectedPhoto).toBeFocused();
  await expect(caption).toHaveText('Joining in Samhain activities');
});

test('the quiz invitation reflows and starts the local quiz', async ({ page, hasTouch }, info) => {
  await page.goto('/');
  const strip = page.locator('.quiz-strip');
  const link = strip.getByRole('link', { name: 'Try the 10-question quiz', exact: true });
  await strip.scrollIntoViewIfNeeded();
  await expect.poll(() => strip.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await strip.screenshot({ path: info.outputPath('quiz-invitation.png') });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await expectTextReflow(page, expect, 'homepage at 200% text');
  await expect(link).toBeVisible();
  if (hasTouch) await link.tap();
  else await link.click();
  await expect(page).toHaveURL(/quiz\.html$/);
  await expect(page.locator('#start-quiz')).toBeEnabled();
});
