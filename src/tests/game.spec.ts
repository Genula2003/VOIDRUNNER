import { test, expect } from '@playwright/test';

test('game loads and starts', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await expect(page).toHaveTitle(/VOIDRUNNER/);

  // Check for Main Menu
  await expect(page.getByText('VOIDRUNNER')).toBeVisible();

  // Start Game
  await page.getByText('START RUN').click();

  // Check for HUD
  await expect(page.getByText('WANTED')).toBeVisible();
});
