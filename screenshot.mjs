import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1920, height: 1080 });
  
  try {
    await page.goto('http://localhost:5174/', { waitUntil: 'networkidle0', timeout: 10000 });
  } catch (e) {
    console.log("Navigation error:", e.message);
  }
  
  await page.screenshot({ path: 'screenshot_full.png', fullPage: true });
  await browser.close();
  console.log("Screenshot taken: screenshot_full.png");
})();
