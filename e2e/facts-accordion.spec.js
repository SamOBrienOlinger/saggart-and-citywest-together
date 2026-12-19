import { test, expect } from '@playwright/test';
import { expectTextReflow } from './text-reflow.mjs';

const ids = ['migration', 'local-cso', 'information', 'digital-literacy'];
const trigger = (page, id) => page.locator(`button.explore-topic[aria-controls="${id}"]`);

async function expectOpen(page, id) {
  await expect(trigger(page, id)).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.explore-topic[aria-expanded="true"]')).toHaveCount(1);
  await expect(page.locator('.facts-section:visible')).toHaveCount(1);
  await expect(page.locator('#' + id)).toHaveAttribute('aria-labelledby', 'topic-' + id);
  await expect(page.locator('#' + id)).toBeInViewport();
}

test('Facts topics open one at a time and close on a second activation', async ({ page, hasTouch }, info) => {
  await page.goto('/facts.html');
  await expect(page.locator('button.explore-topic[aria-expanded="false"]')).toHaveCount(ids.length);
  await expect(page.locator('.facts-section:visible')).toHaveCount(0);
  await page.locator('.explore-directory').screenshot({ path: info.outputPath('facts-topics.png') });
  for (const id of ids) {
    const button = trigger(page, id);
    if (hasTouch) await button.tap();
    else await button.click();
    await expectOpen(page, id);
    await expect(button).toBeFocused();
    await expect(page).toHaveURL(new RegExp('facts.html#' + id + '$'));
    if (id === 'migration') await page.screenshot({ path: info.outputPath('facts-expanded.png') });
  }
  await trigger(page, 'digital-literacy').press('Space');
  await expect(page.locator('.facts-section:visible')).toHaveCount(0);
  await expect(page).toHaveURL(/facts\.html$/);
  await expect(page.getByRole('link', { name: 'Suggest a correction' })).toBeVisible();
});

test('saved Facts resources reopen within the correct topic through keyboard navigation and history', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/facts.html?view=saved#resource-esri');
  await expectOpen(page, 'migration');
  await expect(page.locator('#resource-esri')).toBeInViewport();
  await trigger(page, 'information').press('Enter');
  await expectOpen(page, 'information');
  await expect(page).toHaveURL(/facts\.html\?view=saved#information$/);
  await page.goBack();
  await expectOpen(page, 'migration');
  await expect(page.locator('#resource-esri')).toBeInViewport();
  await page.goForward();
  await expectOpen(page, 'information');
  await page.reload();
  await expectOpen(page, 'information');
  await page.locator('#information .facts-back').press('Enter');
  await expect(page.locator('.facts-section:visible')).toHaveCount(0);
  await expect(page.locator('#facts-topic-heading')).toBeInViewport();
});

test('all four Facts panels reflow at 200% in both reading directions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/facts.html');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  for (const direction of ['ltr', 'rtl']) {
    await page.evaluate(dir => { document.documentElement.dir = dir; }, direction);
    for (const id of ids) {
      await trigger(page, id).press('Enter');
      await expect(page.locator('#' + id)).toBeVisible();
      await expectTextReflow(page, expect, id + ' at 200% in ' + direction);
    }
  }
  await page.goto('/facts.html#resource-esri');
  await expect(page.locator('#resource-esri')).toBeInViewport();
  await page.locator('#migration .facts-back').press('Enter');
  await expect(page.locator('#facts-topic-heading')).toBeInViewport();
});

test('print includes every Facts topic even when collapsed', async ({ page }) => {
  await page.goto('/facts.html');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.facts-section:visible')).toHaveCount(ids.length);
  await expect(page.locator('button.explore-topic:visible')).toHaveCount(0);
});

test.describe('Facts without JavaScript', () => {
  test.use({ javaScriptEnabled: false, storageState: { cookies: [], origins: [] } });
  test('topic links and resources remain available', async ({ page }) => {
    await page.goto('/facts.html');
    for (const id of ids) {
      await expect(page.locator(`.facts-jumps a[href="#${id}"]`)).toBeVisible();
      await expect(page.locator('#' + id)).toBeVisible();
    }
    await expect(page.locator('.facts-resource:visible')).toHaveCount(16);
  });
});
