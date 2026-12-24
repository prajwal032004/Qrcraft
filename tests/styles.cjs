const ts = require("typescript"),
  fs = require("fs"),
  { chromium } = require("playwright");
require.extensions[".ts"] = (m, p) =>
  m._compile(
    ts.transpileModule(fs.readFileSync(p, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
    }).outputText,
    p,
  );
const {
    qr,
    uri,
    base,
    templates,
    shapes,
    eyes,
    sticker,
  } = require("../src/qr.ts"),
  { payload } = require("../src/payload.ts");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    await page.addScriptTag({ path: require.resolve("jsqr") });
    const value = payload("upi", {
      "UPI ID": "sample@bank",
      "Payee name": "Demo Store",
      "Amount (₹)": "123.45",
      "Transaction note": "Food & tea",
    });
    console.log(value);
    const designs = [
      ...templates.map((t) => [t.name, t.design]),
      ...shapes.map((s, i) => [s, { ...base, shape: i }]),
      ...eyes.map((s, i) => [s, { ...base, eye: i, pupil: i }]),
      ...Array.from({ length: 60 }, (_, i) => [
        "frame" + i,
        { ...base, ...sticker(i) },
      ]),
    ];
    let count = 0;
    for (const [name, d] of designs) {
      const ok = await page.evaluate(
        async (src) => {
          const img = new Image();
          img.src = src;
          await img.decode();
          const c = document.createElement("canvas");
          c.width = 512;
          c.height = Math.round((512 * img.height) / img.width);
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, c.width, c.height);
          return jsQR(
            ctx.getImageData(0, 0, c.width, c.height).data,
            c.width,
            c.height,
          )?.data;
        },
        uri(qr(value, d)),
      );
      if (ok !== value) console.log("failed", name, d.shape, d.eye, d.frame);
      else count++;
    }
    console.log(count, designs.length);
    if (count !== designs.length) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
