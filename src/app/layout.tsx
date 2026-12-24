import "@fontsource-variable/inter";
import "./globals.css";

import { GitHubLink } from "../github";
import { Header, Mark } from "../ui";
import localFont from "next/font/local";
const studio = localFont({
  src: "./StudioGeometric.ttf",
  variable: "--font-studio",
  display: "swap",
  weight: "400",
  adjustFontFallback: false,
});
export const metadata = {
  title: "QRCraft — QR Code & Barcode Studio",
  description:
    "Design custom QR codes and barcodes, create UPI payment codes and scan images locally.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={studio.variable} lang="en" suppressHydrationWarning>
      <body>
        <Header />

        {children}
        <footer>
          <div className="wrap row">
            <a href="/" className="brand">
              <Mark /> QRCraft
            </a>
            <span className="hand footerNote">
              Create. Customize. Scan. Export.
            </span>
            <div className="flex flex-wrap gap-5">
              <GitHubLink compact />
              <a href="/guides/">Guides</a>
              <a href="/about/">About QRCraft</a>
              <a href="/privacy/">Privacy</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
