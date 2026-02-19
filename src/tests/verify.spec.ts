import { test, expect } from '@playwright/test';

test('VOIDRUNNER full flow', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await expect(page).toHaveTitle(/VOIDRUNNER/);

  // Wait for loading
  await page.waitForTimeout(2000);

  // Start Game
  const startButton = page.getByText('ENTER THE VOID');
  await startButton.click();

  // In Safehouse
  await page.waitForTimeout(2000);

  // Accept Mission
  const acceptButton = page.getByText('ACCEPT MISSION').first();
  await acceptButton.click();

  // Gameplay
  await page.waitForTimeout(5000);

  // HUD
  await page.screenshot({ path: 'screenshot_gameplay.png' });
});
