const fs = require("fs"),
  z = require("zlib");
for (const p of ["out/index.html", "out/qr-generator/upi/index.html"]) {
  const html = fs.readFileSync(p, "utf8"),
    js = [...html.matchAll(/<script src="(.*?\.js)"/g)].map((m) =>
      fs.readFileSync("out" + decodeURIComponent(m[1])),
    );
  console.log(
    p,
    html.length,
    "HTML bytes",
    js.reduce((s, b) => s + b.length, 0),
    "initial JS bytes",
    js.reduce((s, b) => s + z.gzipSync(b).length, 0),
    "initial JS gzip bytes",
    html.match(/codecraft|tiktok|Toggle theme/i)?.[0] || "OK",
  );
}
