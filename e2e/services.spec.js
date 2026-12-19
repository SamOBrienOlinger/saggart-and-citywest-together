import { test, expect } from '@playwright/test';
import { expectTextReflow } from './text-reflow.mjs';

test('services search and topic filter work together without putting the query in the URL', async ({ page }, info) => {
  await page.goto('/services.html');
  const search = page.getByRole('searchbox', { name: 'Search services' });
  const topic = page.getByRole('combobox', { name: 'Topic' });
  const groups = page.locator('.service-group:visible');
  const items = page.locator('.service-group li:visible');
  const status = page.locator('.directory-status');
  await expect(groups).toHaveCount(6);
  const count = await items.count();
  await expect(status).toContainText('Showing ' + count + ' of ' + count);
  await page.screenshot({path: info.outputPath('services.png'), fullPage: true});
  await search.fill('MEDICAL citywest');
  await expect(items).toHaveCount(1);
  await expect(items.first().getByRole('link', {name: /Call/})).toHaveAttribute('href', 'tel:+35314693630');
  await topic.selectOption('english-classes');
  await expect(groups).toHaveCount(0);
  await expect(status).toContainText('No matches');
  await search.fill('schoolhouse');
  await expect(items).toHaveCount(1);
  await expect(items.first()).toContainText('School Road');
  await expect(page).toHaveURL(/\/services\.html$/);
  await page.getByRole('button', {name: 'Clear filters'}).click();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('');
  await expect(topic).toHaveValue('');
  await expect(items).toHaveCount(count);
  await search.fill("st mary's");
  await expect(items).toHaveCount(1);
  await expect(items.first()).toContainText('St Mary’s GAA Club');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
    document.documentElement.dir = 'rtl';
  });
  await expectTextReflow(page, expect, 'filtered directory in enlarged RTL');
});

test('homepage routes and the specialist guide preserve direct links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/index.html#local-services');
  await page.locator('#local-services a[href="services.html#work-and-training"]').click();
  await expect(page.locator('#work-and-training')).toBeInViewport();
  await page.locator('#work-and-training .directory-return').click();
  await expect(page.locator('#directory-search')).toBeInViewport();
  await page.locator('#directory-topic').selectOption('citywest-supports');
  await page.getByRole('link', {name: 'Open the Citywest guide'}).click();
  await page.getByRole('link', {name: 'Back to services and organisations'}).click();
  await expect(page).toHaveURL(/services\.html#citywest-supports$/);
  await expect(page.locator('#citywest-supports')).toBeInViewport();
});

test.describe('services without JavaScript', () => {
  test.use({ javaScriptEnabled: false, storageState: { cookies: [], origins: [] } });
  test('all providers and the native topic shortcuts are usable', async ({page}) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/services.html');
    await expect(page.locator('.directory-tools')).toBeHidden();
    await expect(page.locator('.directory-jumps a')).toHaveCount(6);
    await expect(page.locator('.service-group:visible')).toHaveCount(6);
    await page.locator('.directory-jumps a[href="#english-classes"]').click();
    await expect(page.locator('#english-classes')).toBeInViewport();
    await expect(page.locator('#english-classes a[href="tel:+35315782377"]')).toBeVisible();
  });
});
