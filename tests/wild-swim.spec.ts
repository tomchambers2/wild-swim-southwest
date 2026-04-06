import { test, expect } from '@playwright/test';

test.describe('Wild Swim SW', () => {
  test('map renders on page load', async ({ page }) => {
    await page.goto('/');

    // Wait for the map container to appear
    const mapContainer = page.getByTestId('map-container');
    await expect(mapContainer).toBeVisible({ timeout: 15000 });

    // Check Leaflet tiles are loading (tile layer elements present)
    await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 15000 });

    // Progress counter is visible
    await expect(page.getByTestId('progress-counter')).toBeVisible();
  });

  test('clicking a spot pin shows detail panel', async ({ page }) => {
    await page.goto('/');

    // Wait for map to fully render
    await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 15000 });

    // Wait for circle markers to appear
    const firstPin = page.locator('path.leaflet-interactive').first();
    await expect(firstPin).toBeVisible({ timeout: 15000 });

    await firstPin.click();

    // Detail panel should appear
    const panel = page.getByTestId('spot-detail-panel');
    await expect(panel).toBeVisible({ timeout: 5000 });

    // Should show a name, description, and buttons
    await expect(panel.locator('h2')).toBeVisible();
    await expect(page.getByTestId('toggle-visited-btn')).toBeVisible();
  });

  test('toggling visited status persists in localStorage', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 15000 });

    const firstPin = page.locator('path.leaflet-interactive').first();
    await expect(firstPin).toBeVisible({ timeout: 15000 });
    await firstPin.click();

    const panel = page.getByTestId('spot-detail-panel');
    await expect(panel).toBeVisible({ timeout: 5000 });

    // Note the spot name
    const spotName = await panel.locator('h2').textContent();

    // Toggle visited
    const visitedBtn = page.getByTestId('toggle-visited-btn');
    await expect(visitedBtn).toContainText('Mark visited');
    await visitedBtn.click();
    await expect(visitedBtn).toContainText('Visited');

    // Progress counter should now show 1
    await expect(page.getByTestId('visited-count')).toHaveText('1');

    // Reload page
    await page.reload();
    await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 15000 });

    // Progress counter should still show 1 after reload
    await expect(page.getByTestId('visited-count')).toHaveText('1', { timeout: 5000 });

    // Click the same pin again to verify visited state persisted
    const pins = page.locator('path.leaflet-interactive');
    await expect(pins.first()).toBeVisible({ timeout: 15000 });
    await pins.first().click();

    const panelAfterReload = page.getByTestId('spot-detail-panel');
    await expect(panelAfterReload).toBeVisible({ timeout: 5000 });
    await expect(panelAfterReload.locator('h2')).toHaveText(spotName!);
    await expect(page.getByTestId('toggle-visited-btn')).toContainText('Visited');
  });
});
