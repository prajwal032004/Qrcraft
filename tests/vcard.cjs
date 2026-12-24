const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.goto(
      (process.env.PREVIEW_URL || "http://127.0.0.1:4188/") +
        "qr-generator/vcard/",
    );
    page.setDefaultTimeout(7000);
    await page.addScriptTag({ path: require.resolve("jsqr") });
    const details = page.locator(".vcardGroups summary");
    for (const toggle of await details.all()) await toggle.click();
    for (const [key, value] of Object.entries({
      "First name": "Sam",
      "Mobile phone (optional)": "1234567890",
      "Email (optional)": "sam@example.com",
      "Work phone": "9876543210",
      "Other email": "a@example.org",
      "LinkedIn URL": "https://linkedin.com/in/sam",
      "GitHub URL": "https://github.com/sam",
      Birthday: "2000-02-29",
      Note: "अनु".repeat(10),
    })) {
      await page.getByLabel(key, { exact: true }).fill(value);
    }
    const pending = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download contact (.vcf)" }).click();
    const expected = require("node:fs")
      .readFileSync(await (await pending).path(), "utf8")
      .trimEnd();
    assert(expected.includes("TEL;TYPE=WORK,VOICE:9876543210"));
    assert(expected.includes("URL:https://github.com/sam"));
    assert(expected.includes("BDAY:2000-02-29"));
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
    }
    for (const toggle of await details.all()) await toggle.click();
    await page.waitForFunction(
      (expected) => {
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
        return text === expected;
      },
      expected,
      { polling: 350 },
    );
    console.log("vCard scan matches VCF and layout checked");
  } finally {
    await browser.close();
  }
})();
