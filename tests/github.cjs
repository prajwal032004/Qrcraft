const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const site = process.env.PREVIEW_URL || "http://127.0.0.1:4188/";
const expected = "https://github.com/prajwal032004/Qrcraft";
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.goto(site);
    await page.evaluate(() => document.fonts.ready);
    await page.addScriptTag({ path: require.resolve("jsqr") });
    for (const selector of [".githubStar", ".front", ".githubFooter"])
      assert.equal(await page.locator(selector).getAttribute("href"), expected);
    for (const width of [1440, 1300, 1081, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 960 });
      const bounds = await page.evaluate(() => [
        document.body.scrollWidth,
        document.querySelector("header .wrap").scrollHeight,
        document.querySelector("header .wrap").clientHeight,
      ]);
      assert.equal(bounds[0], width);
      assert.equal(bounds[1], bounds[2]);
      if (width === 1440 || width === 390)
        await page.screenshot({ path: ".testgithub" + width + ".png" });
      const shot = await page.locator(".heroQR").screenshot();
      const text = await page.evaluate(async (data) => {
        const img = new Image();
        img.src = "data:image/png;base64," + data;
        await img.decode();
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        return jsQR(
          ctx.getImageData(0, 0, img.width, img.height).data,
          img.width,
          img.height,
        )?.data;
      }, shot.toString("base64"));
      console.log(width, text);
      assert.equal(text, expected);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
