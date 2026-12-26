import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "QRcrafto · QR Code & Barcode Studio",
    short_name: "QRcrafto",
    description:
      "Create custom QR codes and barcodes, scan images and export PNG, SVG or PDF files in your browser.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "en",
    background_color: "#140b30",
    theme_color: "#140b30",
    categories: ["design", "productivity", "utilities"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Create a QR code", url: "/qr-generator/" },
      { name: "Scan a code", url: "/qr-scanner/" },
      { name: "Create a barcode", url: "/barcode-generator/" },
    ],
  };
}
