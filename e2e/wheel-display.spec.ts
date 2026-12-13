import { expect, test } from '@playwright/test';

test('200 options render on the wheel and the mini wheel follows scroll', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('button', { name: 'Batch Input', exact: true }).click();
  await page.locator('textarea').fill(Array.from({ length: 200 }, (_, i) => 'Choice ' + (i + 1)).join('\n'));
  await page.getByRole('button', { name: /^Replace/ }).click();
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  const mainWheel = page.locator('svg.drop-shadow-xl[viewBox="0 0 100 100"]');
  const miniWheel = page.getByLabel('Mini roulette window');
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(mainWheel).toBeInViewport();
  await expect(mainWheel.locator('g > path')).toHaveCount(200);
  await expect(miniWheel).toHaveCount(0);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(miniWheel).toBeInViewport();
  await expect(miniWheel.locator('g > path')).toHaveCount(200);
});
