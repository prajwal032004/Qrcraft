import "@fontsource-variable/inter/opsz.css";
import "./globals.css";
import "./site.css";

import { Header } from "../ui";
import { Footer } from "../footer";
import { TabBar } from "../tabbar";
import { studio } from "../credits";
import localFont from "next/font/local";
import { origin } from "../seo";
import type { Metadata, Viewport } from "next";
const hand = localFont({
  src: "./StudioGeometric.ttf",
  variable: "--font-studio",
  display: "swap",
  weight: "400",
  adjustFontFallback: false,
});
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  applicationName: "QRcrafto",
  authors: [{ name: "QRcrafto", url: origin + "/about/" }],
  creator: studio.name,
  publisher: "QRcrafto",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  appleWebApp: { title: "QRcrafto", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={hand.variable} lang="en" suppressHydrationWarning>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <TabBar />
      </body>
    </html>
  );
}
