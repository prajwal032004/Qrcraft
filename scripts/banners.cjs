// Render the share cards, README banner and app icons in local Chrome.
//   node scripts/banners.cjs              everything
//   node scripts/banners.cjs home upi     only cards whose name contains a word
// Every QR code drawn on a card is decoded again before the file is accepted.
const fs = require("node:fs");
const { chromium } = require("playwright");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const ts = require("typescript");
require("./previews.cjs");
require.extensions[".tsx"] = (m, p) =>
  m._compile(
    ts.transpileModule(fs.readFileSync(p, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    }).outputText,
    p,
  );
const { qr, base } = require("../src/qr.ts");
const { types } = require("../src/data.ts");
const { Artwork } = require("../src/artwork.tsx");
const { pages, cardPath, origin } = require("../src/seo.tsx");

const LIMIT = 300 * 1024; // WhatsApp drops heavy preview images
const uri = (svg) =>
  "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
const file = (mime, path) =>
  "data:" + mime + ";base64," + fs.readFileSync(path).toString("base64");
const inter = file(
  "font/woff2",
  "node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2",
);
const hand = file("font/ttf", "src/app/StudioGeometric.ttf");
const markSvg = fs.readFileSync("src/app/icon.svg", "utf8");
const mark = uri(markSvg);
const sample = (name) =>
  file("image/svg+xml", "public/samples/" + name + ".svg");
const code = (text) =>
  uri(
    qr(text, {
      ...base,
      level: "H",
      margin: 1,
      eye: 2,
      pupil: 1,
      shape: 1,
      fg: "#1d0f52",
      end: "#5b2ee6",
      mode: "Linear",
      eyeColor: "#1d0f52",
      fill: "#5b2ee6",
    }),
  );

const css = `
@font-face{font-family:Inter;src:url(${inter});font-weight:100 900}
@font-face{font-family:Studio;src:url(${hand})}
*{box-sizing:border-box;margin:0}
body{position:relative;overflow:hidden;height:100vh;background:#140b30;color:#fff;
font-family:Inter;font-optical-sizing:auto;-webkit-font-smoothing:antialiased}
.eye{position:absolute;right:-150px;top:50%;width:900px;height:900px;transform:translateY(-50%);
border-radius:250px;border:96px solid #1d1145}
.eye::after{content:"";position:absolute;inset:112px;border-radius:120px;background:#5b2ee6}
.copy{position:absolute;left:72px;top:64px;bottom:60px;width:530px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px;font-size:36px;font-weight:700;letter-spacing:-.045em}
.brand img{width:50px}
.brand span span{color:#b9a3ff}
h1{margin:auto 0;font-weight:680;letter-spacing:-.045em;line-height:1.04;text-wrap:balance;font-size:76px}
.url{font-size:25px;font-weight:520;letter-spacing:-.015em;color:#cfc3f7}
.hand{font-family:Studio;font-weight:400;letter-spacing:0}
.home .brand{font-size:88px;gap:24px;margin-top:auto}
.home .brand img{width:98px}
.home h1{font-size:49px;font-weight:600;letter-spacing:-.035em;margin:34px 0 0}
.home .line{font-size:42px;color:#c4b1ff;margin:22px 0 auto;transform:rotate(-2deg);transform-origin:left}
.art{position:absolute;right:60px;top:50%;width:470px;height:520px;transform:translateY(-50%)}
.card{position:absolute;background:#fff;border-radius:26px;box-shadow:0 30px 50px -12px #0a042099,0 3px 6px #0a042055}
.front{left:78px;top:46px;width:336px;height:426px;padding:24px;color:#2a1570;transform:rotate(5deg);text-align:center}
.front .code{position:relative}
.front .code>img{width:100%;display:block}
.badge{position:absolute;inset:37.5%;background:#fff;border-radius:18px;display:grid;place-items:center}
.badge img{width:84%}
.front p{font:34px Studio;margin-top:24px;color:#4a22c9}
.under{left:52px;top:38px;width:336px;height:426px;transform:rotate(-8deg)}
.home .front{left:104px;top:32px;width:318px;height:402px;padding:22px}
.home .front p{margin-top:21px}
.pay,.wifi{width:196px;padding:13px;border-radius:18px}
.pay img,.wifi img{width:100%;display:block}
.pay{left:-36px;top:36px;transform:rotate(-11deg)}
.wifi{left:-14px;top:292px;transform:rotate(7deg)}
.tag{left:226px;top:404px;width:262px;padding:17px 20px 12px;border-radius:16px;transform:rotate(-5deg)}
.tag img{width:100%;display:block}
.sheet{left:14px;width:432px;padding:28px 30px 24px;color:#160d33;border-radius:24px}
.sheet img{width:100%;height:132px;display:block;object-fit:fill}
.sheet.one{top:26px;transform:rotate(-4deg)}
.sheet.two{top:262px;left:50px;transform:rotate(4deg)}
.wall{position:absolute;right:-56px;top:50%;width:590px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px;transform:translateY(-50%) rotate(-7deg)}
.wall div{background:#fff;border-radius:20px;padding:14px;box-shadow:0 18px 30px -10px #0a042088}
.wall img{width:100%;height:170px;object-fit:contain;display:block}
.banner .copy{left:104px;width:760px;top:0;bottom:0}
.banner .art{right:150px;transform:translateY(-50%) scale(.9)}
.banner .eye{right:-60px}
`;
const front = (text, badge, caption) =>
  `<div class="card front"><div class="code"><img src="${code(text)}"><div class="badge"><img src="${badge}"></div></div><p>${caption}</p></div>`;
const homeArt = (url) => `<div class="art">
<div class="card pay"><img src="${sample(2)}"></div>
<div class="card wifi"><img src="${sample(4)}"></div>
${front(url, mark, "Scan me")}
<div class="card tag"><img src="${sample("label")}"></div></div>`;
function art(path) {
  const url = origin + path,
    [, tool, id] = path.split("/");
  if (path === "/") return homeArt(url);
  if (tool.startsWith("barcode") || id === "barcode-labels")
    return `<div class="art"><div class="card sheet one"><img src="${sample("label")}"></div><div class="card sheet two"><img src="${sample("ean")}"></div></div>`;
  if (tool === "templates" || tool === "bulk")
    return `<div class="wall">${[0, 74, 5, 2, 4, 7, 89, 1, 6]
      .map((n) => `<div><img src="${sample(n)}"></div>`)
      .join("")}</div>`;
  const type = tool === "qr-generator" && types[id];
  const icon = type
    ? uri(renderToStaticMarkup(createElement(Artwork, { id, size: 96 })))
    : mark;
  return `<div class="art"><div class="card under" style="background:${type ? type[2] : "#a78bff"}"></div>${front(url, icon, "Scan to open")}</div>`;
}
const brand = `<div class="brand"><img src="${mark}"><span>QR<span>crafto</span></span></div>`;
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (name, copy, picture) =>
  `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><style>${css}</style><body class="${name}"><div class="eye"></div><div class="copy">${copy}</div>${picture}</body></html>`;
const homeCopy = `${brand}<h1>Free QR Code &amp; Barcode Studio</h1><div class="hand line">Your code, your style.</div>`;

const jobs = Object.entries(pages).map(([path, [title]]) => ({
  out: "public" + cardPath(path),
  width: 1200,
  height: 630,
  html:
    path === "/"
      ? html(
          "home",
          homeCopy + `<div class="url">${origin.slice(8)}</div>`,
          art(path),
        )
      : html(
          "page",
          `${brand}<h1>${escape(title)}</h1><div class="url">${origin.slice(8)}</div>`,
          art(path),
        ),
  expected: art(path).includes('class="code"') ? origin + path : undefined,
}));
jobs.push({
  out: "docs/banner.png",
  width: 1600,
  height: 520,
  html: html("home banner", homeCopy, homeArt(origin + "/")),
  expected: origin + "/",
});

async function render(browser, job) {
  const page = await browser.newPage({
    viewport: { width: job.width, height: job.height },
  });
  try {
    await page.setContent(job.html);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((img) => img.decode()));
      // Long titles step down until they fit beside the art.
      const h1 = document.querySelector(".page h1");
      for (let size = 76; h1 && size > 40; size -= 2) {
        h1.style.fontSize = size + "px";
        if (h1.offsetHeight <= 330 && h1.scrollWidth <= h1.clientWidth) break;
      }
    });
    const jpeg = job.out.endsWith(".jpg");
    const image = await page.screenshot(
      jpeg ? { type: "jpeg", quality: 88 } : { type: "png" },
    );
    if (job.expected) {
      // Read the code back from the finished image, cropped to its own card.
      const box = await page.locator(".front").boundingBox();
      await page.addScriptTag({ path: require.resolve("jsqr") });
      const text = await page.evaluate(
        async ({ src, box }) => {
          const img = new Image();
          img.src = src;
          await img.decode();
          const canvas = document.createElement("canvas");
          canvas.width = box.width;
          canvas.height = box.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, -box.x, -box.y);
          const { data, width, height } = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height,
          );
          return jsQR(data, width, height)?.data;
        },
        {
          src:
            `data:image/${jpeg ? "jpeg" : "png"};base64,` +
            image.toString("base64"),
          box,
        },
      );
      if (text !== job.expected)
        throw Error(job.out + " did not decode, got " + JSON.stringify(text));
    }
    if (jpeg && image.length > LIMIT)
      throw Error(job.out + " is " + image.length + " bytes");
    fs.writeFileSync(job.out, image);
    console.log(
      job.out,
      (image.length / 1024).toFixed(0) + " KB",
      job.expected ? "QR ok" : "",
    );
  } finally {
    await page.close();
  }
}

// ICO files may wrap a PNG directly: a 6 byte header, one 16 byte entry, the PNG.
function ico(png, size) {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(size, 6);
  head.writeUInt8(size, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14);
  head.writeUInt32LE(22, 18);
  return Buffer.concat([head, png]);
}
async function icons(browser) {
  const square = markSvg.replace('rx="13"', 'rx="0"');
  const inset = square.replace('viewBox="0 0 48 48"', 'viewBox="-6 -6 60 60"');
  for (const [out, size, svg, bg] of [
    ["src/app/favicon.ico", 32, markSvg],
    ["src/app/apple-icon.png", 180, square, "#6539ee"],
    ["public/icons/icon-192.png", 192, markSvg],
    ["public/icons/icon-512.png", 512, markSvg],
    ["public/icons/maskable-512.png", 512, inset, "#6539ee"],
  ]) {
    const page = await browser.newPage({
      viewport: { width: size, height: size },
    });
    await page.setContent(
      `<style>*{margin:0}body{background:${bg || "transparent"}}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`,
    );
    const png = await page.screenshot({ omitBackground: !bg });
    fs.writeFileSync(out, out.endsWith(".ico") ? ico(png, size) : png);
    console.log(out, size);
    await page.close();
  }
}

(async () => {
  const words = process.argv.slice(2);
  const queue = jobs.filter(
    (job) => !words.length || words.some((w) => job.out.includes(w)),
  );
  for (const dir of ["docs", "public/og", "public/icons"])
    fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    if (!words.length) await icons(browser);
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        for (let job; (job = queue.shift());) await render(browser, job);
      }),
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
