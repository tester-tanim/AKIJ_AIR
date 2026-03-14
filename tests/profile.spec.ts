import { test, expect } from '@playwright/test';

test('Search for Dhaka to Coxs Bazar flight ticket', async ({ page }) => {

  const viewportSize = page.viewportSize();
  await page.setViewportSize({ width: 1280, height: 720 });

  // Navigate to the website
  await page.goto('https://air.ibos.io/');
  
  // Click on Sign in button
  //await page.getByRole('button', { name: 'Sign in' }).click();
  
  try {
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  await page.getByRole('button', { name: 'Sign in' }).click();
} catch (error) {
  // console.error("button not found");
  throw new Error('Sign in button not visible');
}
  
  // Wait for the iframe to load and click Google sign in button
  await page.waitForTimeout(1000);
  
  // Fill in email
  // await page.locator("//input[@type='email']").press('Enter');
  // await page.locator("//input[@type='email']").fill('ishtiaque@ibos.io');
  ////////////////////////////////////////////////////////////1
  try {
  await expect(page.locator("//input[@type='email']")).toBeVisible();
  await expect(page.locator("//input[@type='email']")).toBeEditable();

  await page.locator("//input[@type='email']").press('Enter');
  await page.locator("//input[@type='email']").fill('ishtiaque@ibos.io');

  console.log("Email field interaction successful");

} catch (error) {
  throw new Error("Email input field is not visible or not editable");
}
////////////////////////////////////////////////////////////////////////////1
////////////////////////////////////////////////////////////////////////////2
  // Fill in password
  // await page.locator("//input[@type='password']").press('Enter');
  // await page.locator("//input[@type='password']").fill('Test123456@');

  try{
  await expect(page.locator("//input[@type='password']")).toBeVisible();
  await expect(page.locator("//input[@type='password']")).toBeEditable();
  await page.locator("//input[@type='password']").press('Enter');
  await page.locator("//input[@type='password']").fill('Test123456@');

  console.log("Password field interaction successful");
  }
  catch(error){
    throw new Error("Password input field is not visible or not editable");
  }
/////////////////////////////////////////////////////////////////////////////2

/////////////////////////////////////////////////////////////////////////////3
  // await page.locator("//button[text()='Sign In']").click();
  try{
  await expect(page.locator("//button[text()='Sign In']")).toBeVisible();
  await page.locator("//button[text()='Sign In']").click();
  console.log("Sign In button interaction successful"); 
  }
  catch(error){
    throw new Error("Sign In button is not visible");
  }
/////////////////////////////////////////////////////////////////////////////3
  // Wait for redirection or consent page
  await page.waitForTimeout(2000);
  
  //profile button click
  await page.locator("//button[@data-slot='dropdown-menu-trigger'][@aria-haspopup='menu']").click();

  await page.waitForTimeout(2000);
  
  //Manage Profile click
  //await page.locator("//div[text()=' Manage Profile']").click();
  try{
  await expect(page.locator("//div[text()=' Manage Profile']")).toBeVisible();
  await page.locator("//div[text()=' Manage Profile']").click();
  console.log("Manage Profile option is visible in dropdown");
  }
  catch(error){
    throw new Error("Manage Profile option is not visible in dropdown");
  }
  await page.waitForTimeout(2000);
  await page.locator("//button[text()=' Update Profile']").scrollIntoViewIfNeeded();
  
  //My Booking
  await page.locator("(//span[text()='My Bookings'])[1]").click();
  await page.waitForTimeout(10000);

  // Scroll until last "View Details" button
  await page.locator("//a[text()='View Details']").last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);

  // Click 2nd pagination button
  await page.locator("//a[text()='2']").click();
  await page.waitForTimeout(10000);

  // flights section
  await page.locator("//button[text()='Holiday']").click();

  //Manual Payment
  await page.locator("(//span[text()='Manual Payments'])[1]").click();
  
  //Oneline Payment
  await page.locator("(//span[text()='Online Payments'])[1]").click();
  await page.waitForTimeout(5000);
  await page.locator("//span[text()='Captured']").last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator("//li//a[text()='2']").click();
  await page.waitForTimeout(5000);
  await page.locator("//span[text()='Captured']").first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(5000);

  //My Co-travellers
  await page.locator("(//span[text()='My Co-Travelers'])[1]").click();
  await page.waitForTimeout(5000);

  // //Add new traveller button click
  // await page.locator("//span[text()='Add New Traveler']").click();
  // await page.waitForTimeout(3000);

  // //Title
  // await page.locator("//button[text()='Mr']").click();

  // //first name
  // await page.locator("//input[@placeholder='First Name']").click();
  // await page.locator("//input[@placeholder='First Name']").fill('Ishtiaque');

  // //last name
  // await page.locator("//input[@placeholder='Last Name']").click();
  // await page.locator("//input[@placeholder='Last Name']").fill('Ahmed');

  //Support Tickets
  await page.locator("(//span[text()='Support Tickets'])[1]").click();
  await page.waitForTimeout(5000);

  //Create new ticket button click
  await page.locator("//button[text()='Create New Ticket']").click();
  await page.waitForTimeout(500);

  //Category
  await page.locator("//input[@placeholder='Select category']").click();
  await page.waitForTimeout(500);
  await page.locator("(//div[@role='option'])[3]").click();
  await page.waitForTimeout(500);

  //Reference Number
  const randomRef = Math.floor(Math.random() * 100000000).toString();
  await page.locator("//input[@placeholder='Reference Number']").click();
  await page.locator("//input[@placeholder='Reference Number']").fill(randomRef);

  //priority
  await page.locator("(//div[@data-state='closed'])[2]").click();
  await page.waitForTimeout(500);
  await page.locator("(//div[@role='option'])[2]").click();
  await page.waitForTimeout(500);

  //Subject
  const randomSubject = `Test Subject ${Math.random().toString(36).substring(7)}`;
  await page.locator("//input[@placeholder='Enter Subject']").click();
  await page.locator("//input[@placeholder='Enter Subject']").fill(randomSubject);

  //Message
  const randomMessage = `Test Message with random ID: ${Math.random().toString(36).substring(7)}`;
  await page.locator("//textarea[@placeholder='Enter your message']").click();
  await page.locator("//textarea[@placeholder='Enter your message']").fill(randomMessage);

  //file upload
  await page.locator("#file-upload").setInputFiles('C:/Users/Tanim-564499/Desktop/autodraw-11_2_2022.png');
  await page.waitForTimeout(1000);

  //Create button click
  await page.locator("//button[text()='Create Ticket']").click();
  await page.waitForTimeout(500);

  //Status open button click
  await page.locator("(//td[@data-slot='table-cell']//select)[1]").first().click();
  await page.waitForTimeout(500);
  await page.locator("(//option[@value='CLOSED'])[1]").click();
  await page.waitForTimeout(500);

  //Confirm button click
  await page.locator("//button[text()='Confirm']").click();
  await page.waitForTimeout(1000);

  //logout button click
  await page.locator("//span[text()=' Logout']").click();

});