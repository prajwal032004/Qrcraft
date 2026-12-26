const ts = require("typescript"),
  fs = require("fs");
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
const { qr, base, templates, sticker, pattern } = require("../src/qr.ts");
fs.mkdirSync("public/samples", { recursive: true });
const write = (name, data) =>
  fs.writeFileSync("public/samples/" + name + ".svg", data);
write(
  "hero",
  qr(require("../src/repository.ts").repositoryUrl, {
    ...base,
    level: "H",
    margin: 2,
    eye: 2,
    pupil: 1,
    shape: 1,
    fg: "#321384",
    end: "#8841ff",
    mode: "Linear",
    eyeColor: "#4a21bd",
    fill: "#5426cb",
  }),
);
templates.forEach(({ design }, i) => write(i, qr("QRcrafto", design)));
for (let i = 0; i < 60; i++)
  write(
    i + 200,
    qr("QRcrafto", { ...base, ...sticker(i), frameColor: base.fg }),
  );
for (let i = 0; i < 10; i++)
  write("pattern" + i, decodeURIComponent(pattern(i).split(",")[1]));
// Barcode labels for the homepage artwork and share cards.
const bwip = require("bwip-js");
for (const [name, options] of [
  [
    "label",
    {
      bcid: "code128",
      text: "QRCRAFTO-01",
      height: 12,
      textxalign: "center",
      textsize: 9,
      textyoffset: -3,
    },
  ],
  ["ean", { bcid: "ean13", text: "5901234123457", height: 18 }],
])
  write(
    name,
    bwip.toSVG({
      ...options,
      scale: 2,
      includetext: true,
      barcolor: "160d33",
      textcolor: "160d33",
    }),
  );
require("./fonts.cjs");
