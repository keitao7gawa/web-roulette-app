import { expect, test, type Page } from '@playwright/test';

const spinButton = (page: Page) => page.locator('button.w-24.h-24.rounded-full');
const excludeButton = (page: Page) =>
  page.getByRole('button', { name: 'この選択肢を抽選対象から除外' });

async function spinAndExclude(page: Page) {
  await spinButton(page).click();
  await expect(excludeButton(page)).toBeVisible({ timeout: 10_000 });
  await excludeButton(page).click();
  await expect(page.getByRole('button', { name: 'Revive this option' })).toBeVisible();
}

test('excluding the last option stops draws until it is revived', async ({ page }) => {
  await page.goto('/en');
  await page.getByPlaceholder('Option 1', { exact: true }).fill('Only choice');
  await spinAndExclude(page);
  await expect(spinButton(page)).toBeDisabled();
  await page.getByRole('button', { name: 'Revive this option' }).click();
  await expect(spinButton(page)).toBeEnabled();
});

test('reviving one of two options restores an equal share to both', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('button', { name: 'Batch Input', exact: true }).click();
  await page.locator('textarea').fill('First choice\nSecond choice');
  await page.getByRole('button', { name: /^Replace/ }).click();
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await spinAndExclude(page);
  const weights = page.getByRole('button', { name: '割合を編集' });
  await expect(weights).toHaveText(['100.0%']);
  await page.getByRole('button', { name: 'Revive this option' }).click();
  await expect(weights).toHaveText(['50.0%', '50.0%']);
});

test('edited shares match the geometry of three wheel segments', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('button', { name: 'Batch Input', exact: true }).click();
  await page.locator('textarea').fill('A\nB\nC');
  await page.getByRole('button', { name: /^Replace/ }).click();
  await page.getByRole('button', { name: 'Apply', exact: true }).click();

  const weights = page.getByRole('button', { name: '割合を編集' });
  await weights.first().click();
  const editor = page.getByRole('spinbutton');
  await editor.fill('70');
  await editor.press('Enter');
  await expect(weights).toHaveText(['70.0%', '15.0%', '15.0%']);

  const paths = page.locator('svg.drop-shadow-xl g > path');
  await expect(paths).toHaveCount(3);
  for (const [i, fraction] of [0.70, 0.85, 1].entries()) {
    const end = (await paths.nth(i).getAttribute('d'))!.trim().split(/\s+/).slice(-3, -1).map(Number);
    const radians = (360 * fraction - 90) * Math.PI / 180;
    expect(end[0]).toBeCloseTo(50 + 45 * Math.cos(radians), 3);
    expect(end[1]).toBeCloseTo(50 + 45 * Math.sin(radians), 3);
  }
});
