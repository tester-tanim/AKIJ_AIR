const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://air.ibos.io/');
  await page.waitForTimeout(3000);
  
  // Try to locate the search button and print its HTML
  const btn = page.locator('button:has-text("Search")').first();
  const html = await btn.evaluate(el => el.outerHTML).catch(e => "Not found HTML");
  console.log("Button HTML:", html);
  
  await browser.close();
})();
