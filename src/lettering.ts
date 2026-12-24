import type { Font } from "fontkit";
import { qr, Design, escapeXML } from "./qr";
import { faces, systemFaces, displayName } from "./typefaces";

const cache = new Map<string, Promise<Font>>();
export function openFont(id: string, file?: File) {
  const existing = cache.get(id);
  if (existing) return existing;
  const request = (async () => {
    const url = faces.find((face) => face.id === id)?.url;
    if (!url && !file)
      throw Error("Import this font again or choose another typeface.");
    const [{ create }, data] = await Promise.all([
      import("fontkit"),
      file
        ? file.arrayBuffer()
        : fetch(url!).then((res) => {
            if (!res.ok) throw Error("Could not load the selected font.");
            return res.arrayBuffer();
          }),
    ]);
    const font = create(new Uint8Array(data));
    if (!("layout" in font) || !font.unitsPerEm || !font.numGlyphs)
      throw Error("Choose a single outline font.");
    return font;
  })();
  cache.set(id, request);
  request.catch(() => cache.delete(id));
  return request;
}

// Fit visible outlines around the origin. Exported glyphs do not require an installed font.
async function lettering(
  id: string,
  file: File | undefined,
  text: string,
  color: string,
  em: number,
  w: number,
  h: number,
) {
  const value = text.trim();
  if (!value) return "";
  if (systemFaces.includes(id)) {
    const size = Math.min(em, w / (0.83 * value.length), h * 1.17);
    return `<text fill="${color}" font-family="${id},sans-serif" font-weight="bold" text-anchor="middle" y="${size * 0.34}" font-size="${size}">${escapeXML(value)}</text>`;
  }
  const face = await openFont(id, file);
  const run = face.layout(value),
    { minX, minY, maxX, maxY } = run.bbox;
  if (
    run.glyphs.some((g) => g.id === 0) ||
    ![minX, minY, maxX, maxY].every(Number.isFinite) ||
    maxX <= minX ||
    maxY <= minY
  )
    throw Error(
      displayName(id, file) +
        " cannot draw this text. Try another font or different characters.",
    );
  const scale = Math.min(
    em / face.unitsPerEm,
    w / (maxX - minX),
    h / (maxY - minY),
  );
  let x = 0,
    y = 0;
  const paths = run.glyphs
    .map((g, i) => {
      const pos = run.positions[i],
        path = g.path.toSVG();
      if (!/^[MLHVQCSTAZmlhvqcstaz0-9eE+.,\s-]*$/.test(path))
        throw Error("Invalid outline in font.");
      const piece = path
        ? `<path transform="translate(${x + pos.xOffset} ${y + pos.yOffset})" d="${path}"/>`
        : "";
      x += pos.xAdvance;
      y += pos.yAdvance;
      return piece;
    })
    .join("");
  if (paths.length > 600000)
    throw Error("These outlines are too detailed. Choose a simpler font.");
  return `<g fill="${color}" transform="scale(${scale} ${-scale}) translate(${-(minX + maxX) / 2} ${-(minY + maxY) / 2})">${paths}</g>`;
}
export async function styledQR(value: string, d: Design) {
  const caption =
    d.frame < 0
      ? undefined
      : await lettering(
          d.stickerFont || "Arial",
          d.stickerFile,
          d.uppercase === false ? d.label : d.label.toUpperCase(),
          d.text,
          d.size,
          70,
          8.4,
        );
  let badge = "";
  if (d.logo === "badge") {
    const b = d.badge;
    const inset = b.radius > 36 || Math.abs(b.angle) > 20;
    const glyphs = await lettering(
      b.font,
      b.file,
      b.text,
      b.ink,
      82,
      inset ? 72 : 80,
      inset ? 60 : 65,
    );
    badge = `<rect width="100" height="100" rx="${b.radius}" fill="${b.paper}"/><g transform="translate(50 50) rotate(${b.angle})">${glyphs}</g>`;
  }
  return qr(value, d, { caption, badge });
}
