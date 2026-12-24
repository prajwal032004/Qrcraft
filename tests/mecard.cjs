const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.goto(
      (process.env.PREVIEW_URL || "http://127.0.0.1:4188/") +
        "qr-generator/mecard/",
    );
    page.setDefaultTimeout(7000);
    await page.addScriptTag({ path: require.resolve("jsqr") });
    await page.getByLabel("Name", { exact: true }).fill("Sam");
    await page.getByLabel("Phone", { exact: true }).fill("1234567890");
    const summary = page.locator(".contactExtras summary");
    await summary.click();
    for (const [field, value] of Object.entries({
      Company: "Craft",
      "Job title": "Designer",
      Birthday: "2000-02-29",
      "Second phone": "0123456789",
      "Second email": "me@example.org",
      "Website URL": "https://example.org",
      "Profile URL": "https://example.org/me",
      Pronunciation: "Sam",
      "Postal address": "Delhi",
      Note: "Hello",
    }))
      await page.getByLabel(field + " (optional)", { exact: true }).fill(value);
    assert.match(await summary.innerText(), /10 added/i);
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
    }
    await summary.click();
    await page.waitForFunction(
      () => {
        const img = document.querySelector(".preview img");
        if (!img?.naturalWidth) return false;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1024;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 1024, 1024);
        const text = jsQR(
          ctx.getImageData(0, 0, 1024, 1024).data,
          1024,
          1024,
        )?.data;
        return text?.includes("BDAY:20000229;NOTE:Designer — Hello;;");
      },
      null,
      { polling: 350 },
    );
    console.log("Expanded MeCard preview decoded and layout checked");
  } finally {
    await browser.close();
  }
})();
