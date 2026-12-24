const fs = require("node:fs"),
  assert = require("node:assert/strict");
const pages = fs
  .readdirSync("out", { recursive: true })
  .filter((f) => f.endsWith("index.html") && !/^(404|_not-found)[\\/]/.test(f));
const broken = new Set();
const origin = "https://qrcrafto.vercel.app";
const urls = new Set(),
  titles = new Set(),
  descriptions = new Set();
for (const page of pages) {
  const html = fs.readFileSync("out/" + page, "utf8");
  const social = Object.fromEntries(
    [
      ...html.matchAll(
        /<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]+)"/g,
      ),
    ].map(([, key, value]) => [key, value]),
  );
  const path = "/" + page.replaceAll("\\", "/").replace(/index\.html$/, "");
  const canonical =
    origin + (path === "/qr-generator/payment/" ? "/qr-generator/upi/" : path);
  assert.equal(
    html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    canonical,
    page,
  );
  assert.equal(social["og:url"], canonical, page);
  assert.equal(social["og:image"], origin + "/og.png", page);
  assert.equal(
    social["og:description"],
    html.match(/<meta name="description" content="([^"]+)"/)?.[1],
    page,
  );
  assert.equal(social["twitter:description"], social["og:description"], page);
  assert.equal(social["og:title"], html.match(/<title>([^<]+)/)?.[1], page);
  assert.equal(social["twitter:title"], social["og:title"], page);
  assert.equal(html.match(/<h1\b/g)?.length, 1, page);
  assert(!html.includes("qrcraft-two-eta.vercel.app"), page);
  assert(!html.includes("QRCraft"), page);
  assert.equal(social["og:site_name"], "QRcrafto", page);
  const schema = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1] ||
      "{}",
  );
  assert(schema["@graph"]?.length, page);
  if (path.startsWith("/guides/") && path !== "/guides/")
    assert(
      schema["@graph"].some(
        (x) => x["@type"] === "Article" && x.url === canonical,
      ),
      page,
    );
  urls.add(canonical);
  titles.add(social["og:title"]);
  descriptions.add(social["og:description"]);
  assert.equal(social["og:image:width"], "1200", page);
  assert.equal(social["og:image:height"], "630", page);
  assert.equal(social["twitter:card"], "summary_large_image", page);
  assert.equal(social["twitter:image"], social["og:image"], page);
  assert(social["og:title"] && social["twitter:title"], page);
  assert(!/tiktok|codecraft|adsbygoogle/i.test(html), page);
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const path = decodeURIComponent(link.split(/[?#]/)[0]);
    if (!fs.existsSync("out" + path + (path.endsWith("/") ? "index.html" : "")))
      broken.add(page + " -> " + path);
  }
}
const locs = [
  ...fs
    .readFileSync("out/sitemap.xml", "utf8")
    .matchAll(/<loc>([^<]+)<\/loc>/g),
].map((m) => m[1]);
assert.deepEqual(locs.sort(), [...urls].sort());
assert.equal(titles.size, urls.size);
assert.equal(descriptions.size, urls.size);
assert(
  fs
    .readFileSync("out/robots.txt", "utf8")
    .includes("Sitemap: " + origin + "/sitemap.xml"),
);
console.log("Verified metadata and sitemap for", urls.size, "canonical URLs");
assert.deepEqual([...broken], []);
console.log("Checked links and asset paths in", pages.length, "pages");
