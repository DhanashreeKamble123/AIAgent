/**
 * Selenium WebDriver script for Rahul Shetty Academy shopping flow.
 *
 * Steps performed in this script:
 * 1. Open Chrome browser
 * 2. Navigate to the login page
 * 3. Enter username and password
 * 4. Accept terms and sign in
 * 5. Wait for shop page to load
 * 6. Add iPhone X product to cart
 * 7. Go to checkout/cart page
 * 8. Verify the product is present in the cart
 */
import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome';

const main = async () => {
  // Build a new Chrome driver instance
  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(new chrome.Options())
    .build();

  try {
    // Maximize the browser window for better visibility
    await driver.manage().window().maximize();

    // Use an implicit wait so findElement will retry for up to 10 seconds
    await driver.manage().setTimeouts({ implicit: 10000 });

    // Navigate to the Rahul Shetty Academy login page
    await driver.get('https://rahulshettyacademy.com/loginpagePractise/');

    // Fill in login credentials
    await driver.findElement(By.id('username')).sendKeys('rahulshettyacademy');
    await driver.findElement(By.id('password')).sendKeys('Learning@830$3mK2');

    // Accept the terms and submit the form
    await driver.findElement(By.id('terms')).click();
    await driver.findElement(By.id('signInBtn')).click();

    // Explicit wait until the shop page URL is loaded
    await driver.wait(until.urlContains('shop'), 10000);

    // Locate the iPhone X product card using XPath and wait until it appears
    const iphoneCard = await driver.wait(
      until.elementLocated(
        By.xpath(
          "//div[contains(@class,'card')][.//h4[contains(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'iphone x')]]"
        )
      ),
      10000
    );

    // Click the Add button for the iPhone X product
    await iphoneCard.findElement(By.css('button')).click();

    // Click the Checkout link to go to the cart page
    await driver.findElement(By.linkText('Checkout')).click();

    // Wait until the cart page is displayed
    await driver.wait(until.urlContains('cart'), 10000);

    // Verify that iPhone X appears in the cart table
    await driver.wait(
      until.elementLocated(
        By.xpath(
          "//tbody//td[contains(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'iphone x')]"
        )
      ),
      10000
    );

    console.log('✅ iPhone X added to cart successfully');
  } finally {
    // Always close the browser, even if the test fails
    await driver.quit();
  }
};

main().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
