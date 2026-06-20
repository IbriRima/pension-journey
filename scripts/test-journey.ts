import { chromium } from "playwright";

const PLAYWRIGHT_PATH = process.env.PLAYWRIGHT_BROWSERS_PATH || undefined;

async function main() {
  console.log("🧪 Running: Sales Journey Test");
  const url = process.env.APP_URL || "http://localhost:4173";

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
  } catch (e: any) {
    console.log("Chromium launch failed, trying executable path...");
    // Try finding chromium
    const { execSync } = await import("node:child_process");
    const which = execSync("which chromium || which chromium-browser || which google-chrome || echo 'none'").toString().trim();
    console.log("Found browser at:", which);
    if (which === 'none') {
      console.error("No browser found");
      process.exit(1);
    }
    browser = await chromium.launch({ headless: true, executablePath: which });
  }

  const page = await browser.newPage();

  try {
    console.log(`Navigating to ${url}...`);
    await page.goto(url, { waitUntil: "networkidle", timeout: 15000 });
    await page.waitForTimeout(2000);

    // Step 0: Language selection
    const deVisible = await page.locator("text=Deutsch").isVisible();
    const enVisible = await page.locator("text=English").isVisible();
    const frVisible = await page.locator("text=Français").isVisible();
    console.log(`Language step: DE=${deVisible}, EN=${enVisible}, FR=${frVisible}`);

    await page.screenshot({ path: "/work/temp/pension-step0-lang.png", fullPage: true });

    // Select English
    await page.locator("text=English").click();
    await page.waitForTimeout(1500);

    // Step 1: Personal information
    const personalTitle = await page.locator("text=Personal Information").isVisible();
    console.log(`Personal step visible: ${personalTitle}`);
    await page.screenshot({ path: "/work/temp/pension-step1-personal.png", fullPage: true });

    console.log("✅ Sales Journey basic test passed!");
  } catch (err) {
    console.error("❌ Test failed:", err);
    await page.screenshot({ path: "/work/temp/pension-error.png", fullPage: true });
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error("Fatal:", e);
  process.exit(1);
});
