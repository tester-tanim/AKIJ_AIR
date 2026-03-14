import { test, expect } from '@playwright/test';

test('Search for Dhaka to Coxs Bazar flight ticket', async ({ page }) => {
  // Navigate to the website
  await page.goto('https://air.ibos.io/');
  
  // Click on Sign in button
  await page.getByRole('button', { name: 'Sign in' }).click();
  
  // Wait for the iframe to load and click Google sign in button
  await page.waitForTimeout(1000);
  
  // Fill in email
  await page.locator("//input[@type='email']").press('Enter');
  await page.locator("//input[@type='email']").fill('ishtiaque@ibos.io');
  
  // Fill in password
  await page.locator("//input[@type='password']").press('Enter');
  await page.locator("//input[@type='password']").fill('Test123456@');

  await page.locator("//button[text()='Sign In']").click();

  // Wait for redirection or consent page
  await page.waitForTimeout(2000);

  //multicity button click
  await page.locator("(//label[@data-slot='label'])[3]").click();
  
  // Select origin - Dhaka
  await page.getByText('Dhaka', { exact: true }).click();
  
  // Select destination - Istanbul
  await page.getByRole('searchbox', { name: 'Airport code, city, name or' }).nth(0).press('CapsLock');
  await page.getByRole('textbox', { name: 'Select' }).nth(1).click();
  await page.getByRole('searchbox', { name: 'Airport code, city, name or' }).nth(1).fill('CXB');
  await page.getByText('CXB').nth(1).click();

  await page.locator("(//div[@class='sb-input-container group '])[5]").click();
  
  ////////////////////////Multi city booking start here////////////////////////JISHAN
  await page.locator("div[class='sb-input-container group active'] input[placeholder='Airport code, city, name or country']").fill('CGP');
  await page.locator('p').filter({ hasText: 'Shah Amanat International Airport' }).first().click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator("//section//div[1]//div[2]//div[1]//div[1]//div[2]//button[1]").click();
  await page.locator('div.flex.gap-2').locator('button').nth(0).click();
  await page.getByRole('button', { name: 'Save and Continue' }).click();
  await page.locator("//button[@id='confirm']").click();
  await page.getByRole('button', { name: 'Pay Now' }).click();
  await page.waitForTimeout(10000);
  await page.getByText('Brac (Visa/Master)').click();
  await page.getByRole('button', { name: 'Proceed to Pay' }).click();
  await page.waitForTimeout(10000);
  await page.getByRole('textbox', { name: 'Card Number *' }).fill("4111111111111111");
  await page.getByRole('combobox', { name: /Expiration Month \*/i }).click();
  // Press ArrowDown to select the month
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
// Press Enter to select
  await page.keyboard.press('Enter');

  await page.getByRole('combobox', { name: /Expiration Year \*/i }).click();
   // Press ArrowDown to select the year
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  // Press Enter to select
  await page.keyboard.press('Enter');
  
  await page.getByRole('textbox', { name: 'CVN *' }).fill("123");
  await page.locator('input.right.complete.pay_button').click();

  ///////////////////////////////////////// **Multi city successfully booked** ///////////////////JISHAN



  // await page.locator('div').filter({ hasText: /^4 Mar, 26$/ }).click();
  // await page.getByRole('button', { name: '4' }).first().click();

  // await page.getByRole('textbox', { name: 'Select a date' }).click();
  // await page.getByRole('button', { name: '15' }).first().click();
  
  // // Click Search button
  // await page.getByRole('button', { name: 'Search', exact: true }).click();
  
  // // Wait for search results page to load completely
  // console.log('⏳ Waiting for search results to load...');
  
  // // Wait for the page URL to change or search results to appear
  // await page.waitForURL(/.*search.*|.*flight.*/i, { timeout: 30000 }).catch(() => {
  //   console.log('URL did not change, checking for results...');
  // });
  
  // // Wait for "Select Flight" button to be visible (this appears when results load)
  // await page.locator("//button[text()='Select Flight']").first().waitFor({ timeout: 30000 });
  // console.log('✅ Search results loaded!');
  
  // // Additional wait to ensure all results are rendered
  // await page.waitForTimeout(2000);
  
  // // Additional wait to ensure results are fully rendered
  
  // await page.locator("//button[text()='Select Flight']").first().click();

  // await page.locator("//button[text()='Mr']").click();

  // //Save button click
  // await page.locator("//button[text()='Save and Continue']").click();

  // //Review checkbox click
  // await page.locator("//button[@id='confirm']").click();

  // //Pay Now button click
  // await page.locator("//button[text()='Pay Now']").click();

  // //Select Amex/MFS/Internet Banking & button - wait for payment options to load first
  // const amexButton = page.locator('button').filter({ hasText: 'Amex/MFS/Internet' });
  // await amexButton.waitFor({ state: 'visible', timeout: 30000 });
  // await amexButton.click();

  // //paynow button click
  // await page.locator("//button[text()='Proceed to Pay']").click();

  // await page.waitForTimeout(10000);

  // //card Number
  // await page.locator("//input[@placeholder='Enter Card Number']").type("4111111111111111");

  // //month
  // await page.locator("//input[@placeholder='MM/YY']").type("12/25");

  // //cvv
  // await page.locator("//input[@placeholder='CVC/CVV']").type("123");

  // //name on card
  // await page.locator("//input[@placeholder='Card Holder Name']").type("Tanim");

  // //pay now button
  // await page.locator("//button[@type='button']").click();

  // //otp
  // await page.locator("(//table[@class='dates']//input)[1]").fill("123")

  // //success button click
  // await page.locator("//input[@value='Success']").click();
  // // Wait 1.5 minutes for ticket to process
  // await page.waitForTimeout(100000);

  // //profile button click
  // await page.locator("//button[@data-slot='dropdown-menu-trigger'][@aria-haspopup='menu']").click();

  // //logout button click
  // await page.locator("//span[text()=' Logout']").click();

});