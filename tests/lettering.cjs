const ts = require("typescript"),
  fs = require("fs"),
  assert = require("node:assert/strict");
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
const { base } = require("../src/qr.ts"),
  { styledQR } = require("../src/lettering.ts"),
  { faces } = require("../src/typefaces.ts");
global.fetch = async (url) => new Response(fs.readFileSync("public" + url));
(async () => {
  for (const f of faces) {
    const svg = await styledQR("https://example.com", {
      ...base,
      frame: 0,
      label: "Scan me",
      uppercase: false,
      stickerFont: f.id,
      logo: "badge",
      badge: { ...base.badge, font: f.id, text: "QR" },
    });
    assert(!/<text|NaN|undefined|Infinity/.test(svg), f.name);
    assert(
      (svg.match(/<path transform="translate/g) || []).length >= 7,
      f.name,
    );
  }
  console.log(
    "Verified outlined captions and badges for",
    faces.length,
    "fonts",
  );
})();
