import "@fontsource-variable/inter";
import "./globals.css";

import { GitHubLink } from "../github";
import { Header, Mark } from "../ui";
import localFont from "next/font/local";
import { origin } from "../seo";
import type { Metadata } from "next";
const studio = localFont({
  src: "./StudioGeometric.ttf",
  variable: "--font-studio",
  display: "swap",
  weight: "400",
  adjustFontFallback: false,
});
export const viewport = { themeColor: "#6539ee", colorScheme: "light" };
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  applicationName: "QRcrafto",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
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
              <Mark /> QRcrafto
            </a>
            <span className="hand footerNote">
              Create. Customize. Scan. Export.
            </span>
            <div className="flex flex-wrap gap-5">
              <GitHubLink compact />
              <a href="/guides/">Guides</a>
              <a href="/about/">About QRcrafto</a>
              <a href="/privacy/">Privacy</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
