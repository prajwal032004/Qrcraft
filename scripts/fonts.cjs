const fs = require("node:fs");
const { faces } = require("../src/typefaces.ts");
fs.mkdirSync("public/typefaces", { recursive: true });
for (const { id, weight, url } of faces) {
  if (id === "studio-geometric") {
    fs.copyFileSync("src/app/StudioGeometric.ttf", "public" + url);
    continue;
  }
  const dir = "node_modules/@fontsource/" + id;
  fs.copyFileSync(
    dir + "/files/" + id + "-latin-" + weight + "-normal.woff2",
    "public" + url,
  );
  fs.copyFileSync(dir + "/LICENSE", "public/typefaces/" + id + "-LICENSE.txt");
}
