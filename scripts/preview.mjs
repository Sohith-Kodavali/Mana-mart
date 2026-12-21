import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://127.0.0.1:5173/");
await page.locator(".hero-image img").waitFor();
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "screenshots/preview.png" });
await page.goto("http://127.0.0.1:5173/design-directions.html");
await page.screenshot({
  path: "screenshots/design-directions.png",
  fullPage: true,
});
await browser.close();
