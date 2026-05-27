# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rahulshetty-login-add-to-cart.spec.ts >> login, add iPhone X to cart, and confirm checkout
- Location: tests\rahulshetty-login-add-to-cart.spec.ts:3:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /.*cart.*/
Received string:  "https://rahulshettyacademy.com/angularpractice/shop"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × unexpected value "https://rahulshettyacademy.com/angularpractice/shop"

```

```yaml
- navigation:
  - link "ProtoCommerce":
    - /url: "#"
  - list:
    - listitem:
      - link "Home":
        - /url: /angularpractice
    - listitem:
      - link "Shop":
        - /url: /angularpractice/shop
- navigation:
  - link "ProtoCommerce Home":
    - /url: "#"
  - list:
    - listitem
- table:
  - rowgroup:
    - row "Product Quantity Price Total":
      - columnheader "Product"
      - columnheader "Quantity"
      - columnheader "Price"
      - columnheader "Total"
      - columnheader
  - rowgroup:
    - 'row "iphone X by Sim cart Status: In Stock ₹. 100000 ₹. 100000 Remove"':
      - 'cell "iphone X by Sim cart Status: In Stock"':
        - link:
          - /url: "#"
          - img
        - heading "iphone X" [level=4]:
          - link "iphone X":
            - /url: "#"
        - heading "by Sim cart" [level=5]:
          - text: by
          - link "Sim cart":
            - /url: "#"
        - text: "Status:"
        - strong: In Stock
      - cell:
        - spinbutton: "1"
      - cell "₹. 100000":
        - strong: ₹. 100000
      - cell "₹. 100000":
        - strong: ₹. 100000
      - cell "Remove":
        - button "Remove"
    - row "Total ₹. 100000":
      - cell
      - cell
      - cell
      - cell "Total":
        - heading "Total" [level=3]
      - cell "₹. 100000":
        - heading "₹. 100000" [level=3]:
          - strong: ₹. 100000
    - row "Continue Shopping Checkout":
      - cell
      - cell
      - cell
      - cell "Continue Shopping":
        - button "Continue Shopping"
      - cell "Checkout":
        - button "Checkout"
- contentinfo:
  - paragraph: Copyright © ProtoCommerce 2018
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('login, add iPhone X to cart, and confirm checkout', async ({ page }) => {
  4  |   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  5  | 
  6  |   await page.fill('#username', 'rahulshettyacademy');
  7  |   await page.fill('#password', 'Learning@830$3mK2');
  8  |   await page.check('#terms');
  9  |   await page.click('#signInBtn');
  10 | 
  11 |   await expect(page).toHaveURL(/.*shop.*/);
  12 |   await expect(page.locator('text=Checkout')).toBeVisible();
  13 | 
  14 |   const productCard = page.locator('.card').filter({ hasText: 'iphone X' });
  15 |   await expect(productCard).toBeVisible();
  16 |   await productCard.locator('button:has-text("Add")').click();
  17 | 
  18 |   await page.locator('a:has-text("Checkout")').click();
> 19 |   await expect(page).toHaveURL(/.*cart.*/);
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  20 | 
  21 |   await expect(page.locator('tbody tr')).toContainText('iphone X');
  22 | });
  23 | 
```