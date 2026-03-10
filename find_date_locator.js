const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://air.ibos.io/');
  await page.waitForTimeout(3000);
  
  // Try to locate the date box and print its text
  const loc = page.locator('div').filter({ hasText: /^\d{1,2} [a-zA-Z]{3}, \d{2}$/ }).first();
  const count = await loc.count();
  console.log(`Found ${count} elements matching the date pattern.`);
  if (count > 0) {
      console.log(`First matching element text: "${await loc.innerText()}"`);
  } else {
      console.log('No elements found matching regex /^\d{1,2} [a-zA-Z]{3}, \d{2}$/');
  }

  await browser.close();
})();
