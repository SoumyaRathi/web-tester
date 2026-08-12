import { test, expect } from '@playwright/test';

test('EPAM services client work navigation', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  await page.getByRole('link', { name: 'Services' }).nth(1).click();
  await expect(page).toHaveURL('https://www.epam.com/services');
  await expect(page.getByRole('heading', { name: 'Services' })).toBeVisible();

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
  await expect(page).toHaveURL('https://www.epam.com/services/client-work');
  await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
});
