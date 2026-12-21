import { test, expect } from '@playwright/test';
import { expectTextReflow } from './text-reflow.mjs';

const ids = ['place', 'people', 'heritage', 'connections', 'nature', 'community', 'health', 'resources', 'supports'];
const trigger = (page, id) => page.locator(`button.explore-topic[aria-controls="${id}"]`);

async function expectOpen(page, id) {
  await expect(trigger(page, id)).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.explore-topic[aria-expanded="true"]')).toHaveCount(1);
  await expect(page.locator('.learning-section:visible')).toHaveCount(1);
  await expect(page.locator('#' + id)).toBeInViewport();
  await expect(page.locator('#' + id)).toHaveAttribute('aria-labelledby', 'topic-' + id);
}

test('each topic opens in place, replaces the previous panel and can close', async ({ page, hasTouch }, info) => {
  await page.goto('/learn.html');
  await expect(page.locator('button.explore-topic[aria-expanded="false"]')).toHaveCount(9);
  await expect(page.locator('.learning-section:visible')).toHaveCount(0);
  await page.locator('.explore-directory').screenshot({ path: info.outputPath('topics.png') });
  for (const id of ids) {
    const button = trigger(page, id);
    if (hasTouch) await button.tap();
    else await button.click();
    await expectOpen(page, id);
    await expect(page).toHaveURL(new RegExp('learn.html#' + id + '$'));
    await expect(button).toBeFocused();
  }
  const panel = page.locator('#supports');
  await expect(panel.getByRole('link', { name: 'View Citywest supports' })).toHaveAttribute('href', 'citywest-supports.html');
  const external = panel.getByRole('link', { name: /Visit the IPAS website/ });
  await expect(external).toHaveAttribute('href', 'https://ipas.irishimmigration.ie/');
  await expect(external).toHaveAttribute('target', '_blank');
  await expect(external).toHaveAttribute('rel', /noopener noreferrer/);
  await page.locator('.explore-directory').screenshot({ path: info.outputPath('topics-open.png') });
  await trigger(page, 'supports').press('Space');
  await expect(page.locator('.learning-section:visible')).toHaveCount(0);
  await expect(page).toHaveURL(/learn\.html$/);
});

test('topic links, keyboard controls and browser history keep the correct panel open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/learn.html?view=saved#health');
  await expectOpen(page, 'health');
  await trigger(page, 'people').press('Enter');
  await expectOpen(page, 'people');
  await expect(page).toHaveURL(/learn\.html\?view=saved#people$/);
  await page.goBack();
  await expectOpen(page, 'health');
  await page.goForward();
  await expectOpen(page, 'people');
  await page.reload();
  await expectOpen(page, 'people');
  await trigger(page, 'people').press('Space');
  await expect(page).toHaveURL(/learn\.html\?view=saved$/);
  await expect(page.locator('.learning-section:visible')).toHaveCount(0);
  await page.goto('/learn.html#history-stories');
  await expect(trigger(page, 'heritage')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#history-stories')).toBeInViewport();
});

test('the INAR link opens Community at the guidance and restores it on Back', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/learn.html#responding-to-racism');
  const heading = page.getByRole('heading', { name: 'Responding to racism', exact: true });
  const guide = page.getByRole('link', { name: /Responding to Racism Guide/ });
  await expectOpen(page, 'community');
  await expect(heading).toBeInViewport();
  await expect(heading).toBeFocused();
  await expect(guide).toHaveAttribute('href', 'https://inar.ie/reporting-racism-in-ireland/');
  await trigger(page, 'resources').press('Enter');
  await expectOpen(page, 'resources');
  await page.goBack();
  await expectOpen(page, 'community');
  await expect(heading).toBeInViewport();
  await expect(heading).toBeFocused();
});

test('all topic panels reflow with enlarged text in both directions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/learn.html');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  for (const direction of ['ltr', 'rtl']) {
    await page.evaluate(dir => { document.documentElement.dir = dir; }, direction);
    for (const id of ids) {
      await trigger(page, id).press('Enter');
      await expect(page.locator('#' + id)).toBeVisible();
      await expectTextReflow(page, expect, id + ' at 200% in ' + direction);
    }
  }
});
