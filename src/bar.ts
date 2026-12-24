export const formats: Record<string, string> = {
  code128: "Code 128",
  code39: "Code 39",
  ean13: "EAN-13",
  ean8: "EAN-8",
  upca: "UPC-A",
  upce: "UPC-E",
  itf14: "ITF-14",
  rationalizedCodabar: "Codabar",
  isbn: "ISBN",
  issn: "ISSN",
  gs1_128: "GS1-128",
  msi: "MSI",
  pharmacode: "Pharmacode",
  qrcode: "QR Code",
  datamatrix: "Data Matrix",
  pdf417: "PDF417",
  azteccode: "Aztec",
};
export const barBase = {
  bcid: "code128",
  scale: 3,
  height: 16,
  barcolor: "#161626",
  backgroundcolor: "#ffffff",
  includetext: true,
  textxalign: "center" as "center" | "left" | "right",
  textsize: 12,
  padding: 10,
  transparent: false,
  width: 60,
  labelHeight: 32,
};
export type Bars = typeof barBase;
export async function barcode(text: string, b: Bars) {
  if (!text.trim() || text.length > 3000)
    throw Error("Enter a value up to 3000 characters");
  const { default: bw } = await import("bwip-js/browser");
  const { transparent, width, labelHeight, height, backgroundcolor, ...opts } =
    b;
  const twoD = ["qrcode", "datamatrix", "pdf417", "azteccode"].includes(b.bcid);
  const svg = bw.toSVG({
    ...opts,
    ...(twoD ? { includetext: false } : { height }),
    text,
    barcolor: b.barcolor.slice(1),
    ...(transparent ? {} : { backgroundcolor: backgroundcolor.slice(1) }),
  });
  return svg.replace(
    /viewBox="0 0 ([\d.]+) ([\d.]+)"/,
    'width="$1" height="$2" viewBox="0 0 $1 $2"',
  );
}
