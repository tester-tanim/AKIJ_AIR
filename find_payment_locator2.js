const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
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
  await page.locator("//button[text()='Select Flight']").first().waitFor({ timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.locator("//button[text()='Select Flight']").first().click();

  await page.locator("//button[text()='Mr']").click();
  await page.locator("//button[text()='Save and Continue']").click();

  await page.locator("//button[@id='confirm']").click();
  await page.locator("//button[text()='Pay Now']").click();
  
  console.log('waiting for payment options to load...');
  // Force wait much longer, and wait for amex/internet text explicitly to exist on page
  try {
     await page.waitForFunction(() => {
        return document.body.innerText.includes('Amex');
     }, { timeout: 30000 });
     console.log('Payment options loaded!');
  } catch (e) {
     console.log('Payment options did not load within 30 seconds');
  }
  
  const paymentOptions = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button'))
      .filter(btn => btn.innerText.includes('Amex') || btn.innerText.includes('Internet') || btn.innerText.includes('MFS'))
      .map(btn => ({ text: btn.innerText, count: btn.childElementCount, outer: btn.outerHTML }));
  });
  console.log('Amex Buttons:', JSON.stringify(paymentOptions, null, 2));
  
  await browser.close();
})();
