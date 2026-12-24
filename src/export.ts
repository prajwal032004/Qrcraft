import { uri } from "./qr";
export function download(data: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(data);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
export async function raster(svg: string, width: number, white = false) {
  const img = new Image();
  img.src = uri(svg);
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.round((width * img.height) / img.width);
  if (
    !canvas.height ||
    canvas.height > 10000 ||
    canvas.width * canvas.height > 36000000
  )
    throw Error("Reduce output dimensions");
  const ctx = canvas.getContext("2d")!;
  if (white) {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, width, canvas.height);
  }
  ctx.drawImage(img, 0, 0, width, canvas.height);
  return canvas;
}
export async function output(
  svg: string,
  width: number,
  ext: string,
  mm?: number,
  hh?: number,
) {
  if (!Number.isInteger(width) || width < 128 || width > 6000 || !svg)
    throw Error("Choose 128–6000 pixels");
  if (ext === "svg") return new Blob([svg], { type: "image/svg+xml" });
  const canvas = await raster(svg, width, ext === "jpeg" || ext === "pdf");
  if (ext === "pdf") {
    const { jsPDF } = await import("jspdf");
    const w = mm || (width * 25.4) / 300,
      h = hh || (w * canvas.height) / width,
      doc = new jsPDF({
        orientation: w > h ? "landscape" : "portrait",
        unit: "mm",
        format: [w, h],
      });
    const scale = Math.min(w / canvas.width, h / canvas.height),
      ow = scale * canvas.width,
      oh = scale * canvas.height;
    doc.addImage(canvas, "PNG", (w - ow) / 2, (h - oh) / 2, ow, oh);
    return doc.output("blob");
  }
  return new Promise<Blob>((res, rej) =>
    canvas.toBlob(
      (blob) =>
        blob?.type === "image/" + ext
          ? res(blob)
          : rej(Error("Unsupported image format")),
      "image/" + ext,
      0.98,
    ),
  );
}
