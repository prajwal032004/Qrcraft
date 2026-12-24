const fs = require("node:fs"),
  assert = require("node:assert/strict");
const pages = fs
  .readdirSync("out", { recursive: true })
  .filter((f) => f.endsWith("index.html") && !f.includes("_not-found"));
const broken = new Set();
for (const page of pages) {
  const html = fs.readFileSync("out/" + page, "utf8");
  assert(!/tiktok|codecraft|adsbygoogle/i.test(html), page);
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const path = decodeURIComponent(link.split(/[?#]/)[0]);
    if (!fs.existsSync("out" + path + (path.endsWith("/") ? "index.html" : "")))
      broken.add(page + " -> " + path);
  }
}
assert.deepEqual([...broken], []);
console.log("Checked links and asset paths in", pages.length, "pages");
