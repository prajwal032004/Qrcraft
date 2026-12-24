// Render the share artwork with the same type, logo and encoded QR as the homepage.
const fs = require("node:fs");
const { chromium } = require("playwright");
const bwip = require("bwip-js");
require("./previews.cjs");
const { repositoryUrl } = require("../src/repository.ts");
const data = (mime, file) =>
  "data:" + mime + ";base64," + fs.readFileSync(file).toString("base64");
const inter = data(
  "font/woff2",
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
);
const hand = data("font/ttf", "src/app/StudioGeometric.ttf");
const icon = data("image/svg+xml", "src/app/icon.svg");
const qr = data("image/svg+xml", "public/samples/hero.svg");
const barcode =
  "data:image/svg+xml;base64," +
  Buffer.from(
    bwip.toSVG({
      bcid: "code128",
      text: "QRcrafto",
      scale: 2,
      height: 11,
      barcolor: "211446",
    }),
  ).toString("base64");

function artwork(dark) {
  return `<!DOCTYPE html><html><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(${inter});font-weight:100 900}
@font-face{font-family:Studio;src:url(${hand})}
*{box-sizing:border-box}
body{margin:0;overflow:hidden;font-family:Inter;--accent:#6738ed;--ink:#18162d;--orbit:#7c57e53b;--grid:#7855dc18;color:var(--ink);
background:radial-gradient(ellipse 42% 80% at 79% 48%,#c6acff 0,#e7ddff 49%,transparent 100%),linear-gradient(110deg,#fff 0,#f7f5ff 54%,#ede5ff);height:100vh}
.dark{--ink:white;--accent:#b398ff;--orbit:#cbbaff47;--grid:#c6b1ff1b;background:radial-gradient(ellipse 43% 125% at 80% 54%,#8653f1 0,#432697 52%,transparent 97%),linear-gradient(110deg,#100e24,#201449 75%,#341f76)}
.grid{position:absolute;inset:0;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(95deg,transparent 12%,#000 75%)}
.copy{position:absolute;left:76px;top:50%;transform:translateY(-50%)}
.brand{display:flex;align-items:center;font-weight:795;letter-spacing:-.055em;font-size:96px;line-height:1.12}
.brand img{width:.93em;margin-right:.18em;filter:drop-shadow(0 9px 12px #4921b322)}
.brand span{color:var(--accent)}
h1{font-size:39px;letter-spacing:-.052em;font-weight:625;margin:27px 0 0}
.signature{color:var(--accent);font:36px Studio;display:inline-block;position:relative;margin-top:30px;transform:rotate(-2.5deg)}
.signature svg{position:absolute;bottom:-13px;right:1%;width:46%;height:20px}
.dark .copy{left:105px}
.dark .brand{font-size:122px}
.dark h1{font-size:48px;margin-top:20px}
.dark .signature{font-size:41px;margin-top:25px}
.art{position:absolute;width:600px;height:600px;right:18px;top:50%;transform:translateY(-50%) scale(.93)}
.dark .art{right:86px;transform:translateY(-50%) scale(.92)}
.ring{position:absolute;inset:20px;border-radius:50%;border:2px dashed var(--orbit)}
.ring.inner{inset:65px;border:1px solid var(--orbit)}
.ring.outer{inset:-50px;border:1px solid var(--orbit)}
.card{position:absolute;left:133px;top:92px;width:334px;height:416px;border-radius:36px;box-shadow:0 28px 45px -14px #2e156e55, 0 5px 7px #32187127}
.back{background:linear-gradient(140deg,#c4b1ff,#ab8cf5);transform:rotate(-16deg) translate(-22px,2px);border:2px solid #dbccff}
.mid{background:linear-gradient(140deg,#935dff,#5824df);transform:rotate(-5deg);border:2px solid #ab8bff}
.front{background:white;padding:22px;transform:rotate(9deg) translate(17px,-7px);box-shadow:0 5px #ded6f5,0 27px 38px -6px #24105950,inset 0 -4px 12px #55439015}
.code{position:relative;width:290px;height:290px}
.code img{width:100%;display:block}
.code .stamp{position:absolute;width:22%;left:39%;top:39%;background:white;padding:4px;border-radius:18px}
.scan{font:32px Studio;color:#5932d9;text-align:center;margin-top:16px;position:relative}
.scan svg{position:absolute;width:49px;right:12px;top:-19px}
.tag{position:absolute;background:white;box-shadow:0 15px 25px #2d146f24,0 4px 4px #26134e15,inset 0 -3px 6px #391c850d;border-radius:20px;display:grid;place-items:center}
.bar{width:134px;height:82px;right:0;bottom:102px;transform:rotate(-11deg);padding:16px}
.bar img{width:100%;height:100%;object-fit:contain}
.inks{width:109px;height:70px;left:0;top:110px;transform:rotate(-12deg);display:flex;justify-content:center;align-items:center;padding-left:9px}
.inks i{display:block;margin-left:-10px;width:35px;height:35px;border-radius:50%;background:#743efa;border:2px solid white}
.inks i:nth-child(2){background:#ea58ae}.inks i:last-child{background:#ffb652}
.spark{position:absolute;width:36px;aspect-ratio:1;background:var(--accent);clip-path:polygon(50% 0,63% 36%,100% 50%,63% 63%,50% 100%,37% 63%,0 50%,37% 36%)}
.a{right:30px;top:118px}.b{left:44px;bottom:148px;width:27px}.c{right:4px;top:99px;width:18px}
</style><body class="${dark ? "dark" : ""}"><div class="grid"></div>
<div class="copy"><div class="brand"><img src="${icon}"/>QR<span>crafto</span></div>
<h1>QR Code &amp; Barcode Studio</h1>
<div class="signature">Your code, your style.<svg viewBox="0 0 215 20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 13Q90 0 210 7Q159 8 112 16"/></svg></div></div>
<div class="art">
<div class="ring outer"></div><div class="ring"></div><div class="ring inner"></div>
<div class="card back"></div><div class="card mid"></div><div class="card front"><div class="code"><img src="${qr}"><img class="stamp" src="${icon}"></div>
<div class="scan">Scan me<svg viewBox="0 0 52 50" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 39Q43 44 39 7M27 21L39 5L48 21"/></svg></div></div>
<div class="tag bar"><img src="${barcode}"></div><div class="tag inks"><i></i><i></i><i></i></div><div class="spark a"></div><div class="spark b"></div><div class="spark c"></div>
</div></body></html>`;
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    fs.mkdirSync("docs", { recursive: true });
    for (const [path, width, height, dark] of [
      ["public/og.png", 1200, 630, false],
      ["docs/banner.png", 1600, 520, true],
    ]) {
      const page = await browser.newPage({ viewport: { width, height } });
      await page.setContent(artwork(dark));
      await page.evaluate(() => document.fonts.ready);
      const png = await page.screenshot();
      await page.addScriptTag({ path: require.resolve("jsqr") });
      const result = await page.evaluate(async (encoded) => {
        const img = new Image();
        img.src = "data:image/png;base64," + encoded;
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
      }, png.toString("base64"));
      fs.writeFileSync(path, png);
      console.log(path, width, height, png.length, result);
      if (result !== repositoryUrl) process.exitCode = 1;
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
