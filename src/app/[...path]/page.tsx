import { types } from "../../data";
import { ToolTip } from "../../reading";
import Studio from "../../studio";
export function generateStaticParams() {
  return [
    ...[
      "qr-generator",
      "barcode-generator",
      "qr-scanner",
      "barcode-scanner",
      "bulk",
      "templates",
    ].map((x) => ({ path: [x] })),
    ...[...Object.keys(types), "payment"].map((x) => ({
      path: ["qr-generator", x],
    })),
  ];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const {
    path: [mode, slug],
  } = await params;
  const id = slug === "payment" ? "upi" : slug;
  const titles: Record<string, string> = {
    "qr-generator": "QR Code Generator",
    "barcode-generator": "Barcode Generator",
    "qr-scanner": "QR Scanner",
    "barcode-scanner": "Barcode and QR Scanner",
    templates: "108 QR Code Design Templates",
    bulk: "Bulk QR Code and Barcode Generator",
  };
  const title =
    id === "upi"
      ? "UPI QR Code Generator with Amount"
      : (id ? types[id][0] + " " : "") + titles[mode];
  return {
    title: title + " | QRCraft",
    description:
      id === "upi"
        ? "Create a UPI payment QR code with an ID, payee name, optional INR amount and note. Customize the design, test it and download it locally."
        : title +
          " by QRCraft. " +
          (mode.includes("scanner")
            ? "Read an image or use your camera, review decoded content and copy results locally."
            : "Choose a format, personalize your design and download your files in the browser."),
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  return (
    <>
      <Studio
        key={path.join("/")}
        mode={path[0]}
        initial={path[1] === "payment" ? "upi" : path[1] || "website"}
      />
      <ToolTip mode={path[0]} id={path[1]} />
    </>
  );
}
