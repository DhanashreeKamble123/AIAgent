import { test, expect } from '@playwright/test';

test('login, add iPhone X to cart, and confirm checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');
  await page.click('#signInBtn');

  await expect(page).toHaveURL(/.*shop.*/);
  await expect(page.locator('text=Checkout')).toBeVisible();

  const productCard = page.locator('.card').filter({ hasText: 'iphone X' });
  await expect(productCard).toBeVisible();
  await productCard.locator('button:has-text("Add")').click();

  await page.locator('a:has-text("Checkout")').click();
  await expect(page).toHaveURL(/.*cart.*/);

  await expect(page.locator('tbody tr')).toContainText('iphone X');
});
