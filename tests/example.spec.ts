import { test, expect } from '@playwright/test';

test('login to Rahul Shetty Academy', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');
  await page.click('#signInBtn');

  await expect(page).toHaveURL(/.*shop.*/);
  await expect(page.locator('text=Checkout')).toBeVisible();
});
