const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://air.ibos.io/');
  
  // Click on Sign in button
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForTimeout(1000);
  
  // Fill in email
  await page.locator("//input[@type='email']").press('Enter');
  await page.locator("//input[@type='email']").fill('ishtiaque@ibos.io');
  
  // Fill in password
  await page.locator("//input[@type='password']").press('Enter');
  await page.locator("//input[@type='password']").fill('@@@Tanim2482@@@');

  await page.locator("//button[text()='Sign In']").click();
  await page.waitForTimeout(2000);
  
  // Select origin - Dhaka
  await page.getByText('Dhaka', { exact: true }).click();
  
  // Select destination
  await page.getByRole('searchbox', { name: 'Airport code, city, name or' }).nth(0).press('CapsLock');
  await page.getByRole('textbox', { name: 'Select' }).nth(1).click();
  await page.getByRole('searchbox', { name: 'Airport code, city, name or' }).nth(1).fill('CXB');
  await page.getByText('CXB').nth(1).click();
  
  // Select departure date
  await page.locator('div').filter({ hasText: /^\d{1,2} [a-zA-Z]{3}, \d{2}$/ }).click();
  await page.getByRole('button', { name: '10' }).first().click();
  
  // Click Search button
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  console.log('waiting for results');
  await page.locator("//button[text()='Select Flight']").first().waitFor({ timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.locator("//button[text()='Select Flight']").first().click();
  console.log('clicked select flight');

  await page.locator("//button[text()='Mr']").click();
  await page.locator("//button[text()='Save and Continue']").click();
  console.log('clicked save and continue');

  await page.locator("//button[@id='confirm']").click();
  await page.locator("//button[text()='Pay Now']").click();
  console.log('clicked pay now');
  
  await page.waitForTimeout(8000);
  
  // Let's dump the entire body HTML text to see the exact structure
  const html = await page.evaluate(() => document.body.innerHTML);
  const fs = require('fs');
  fs.writeFileSync('page_dump.html', html);
  console.log('Dumped html to page_dump.html');
  await browser.close();
})();
