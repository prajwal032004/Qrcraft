import type { Metadata } from "next";
import { LayoutGrid, QrCode } from "lucide-react";
export const metadata: Metadata = {
  title: "Page not found | QRcrafto",
  description:
    "This page does not exist. Create a QR code or browse templates.",
  robots: { index: false, follow: true },
};
export default function NotFound() {
  return (
    <main className="wrap lost">
      <img
        src="/samples/9.svg"
        width="190"
        height="215"
        alt=""
        aria-hidden="true"
      />
      <h1>This page doesn’t scan</h1>
      <p>
        The address is mistyped or the page has moved. Everything else is where
        you left it.
      </p>
      <div className="actions">
        <a className="btn primary" href="/qr-generator/">
          <QrCode />
          Create QR Code
        </a>
        <a className="btn" href="/templates/">
          <LayoutGrid />
          Browse templates
        </a>
      </div>
    </main>
  );
}
