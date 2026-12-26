import type { Metadata } from "next";
import { types } from "./data";
import { guides } from "./guides";
import { repositoryUrl } from "./repository";
import { studio } from "./credits";
import { faq } from "./faq";

export const origin = "https://qrcrafto.vercel.app";
// Guides went live on the first date. Bump the second when page content changes.
const published = "2026-12-24";
export const updated = "2026-12-26";
export const pages: Record<string, [string, string]> = {
  "/": [
    "Free QR Code Generator & Barcode Studio",
    "Create custom QR codes and barcodes for free. Add logos, design UPI payment codes, scan images and download PNG, SVG or PDF files without signing up.",
  ],
  "/qr-generator/": [
    "Free QR Code Generator with Logos & Templates",
    "Design a QR code for a link, contact, Wi-Fi network or payment. Choose from 108 templates, add a logo, test your code and export it in five formats.",
  ],
  "/barcode-generator/": [
    "Free Barcode Generator for Product & Inventory Labels",
    "Create Code 128, EAN, UPC, Data Matrix and other barcodes. Set label dimensions, customize colors and export SVG, PNG or print-ready PDF files.",
  ],
  "/qr-scanner/": [
    "QR Code Scanner from Camera or Image",
    "Scan a QR code with your camera or upload a screenshot. Read the decoded text, check links before opening them and copy or download the result.",
  ],
  "/barcode-scanner/": [
    "Online Barcode & QR Scanner",
    "Read 1D and 2D barcodes with your camera or an image file. Copy the decoded value and manage your scan history locally in your browser.",
  ],
  "/bulk/": [
    "Bulk QR Code & Barcode Generator from CSV",
    "Create up to 200 QR codes or barcodes in a batch. Import a CSV or paste values, apply a shared design and download individual SVGs or a ZIP file.",
  ],
  "/templates/": [
    "108 Customizable QR Code Templates",
    "Browse QR code designs for UPI payments, restaurant menus, Wi-Fi, events and business cards. Choose a template and personalize its colors, logo and frame.",
  ],
  "/guides/": [
    "QR Code & Barcode Guides",
    "Learn how to size a printed QR code, add a logo, set a UPI amount, share guest Wi-Fi, choose barcode labels and fix scanning problems.",
  ],
  "/about/": [
    "About QRcrafto",
    "Explore QRcrafto’s browser-based QR and barcode tools, how static codes work and what to check before sharing a design or printing labels.",
  ],
  "/privacy/": [
    "Privacy & Local Storage",
    "Learn how QRcrafto handles imported files, camera access, QR content and saved designs. Find out how to clear your scan history and remove local projects.",
  ],
};
const details: Record<string, string> = {
  website:
    "Turn a website URL into a QR code for menus, posters or business cards. Add a branded frame and logo, test the link and download your design.",
  upi: "Create a UPI payment QR code with your UPI ID, payee name, optional INR amount and transaction note. Choose a payment template and test it before sharing.",
  wifi: "Share guest Wi-Fi with a QR code for your network name, password and security type. Design a printable sign and generate it locally in your browser.",
  vcard:
    "Create a free vCard QR code with multiple phone numbers, emails, social links and work details. Download a VCF contact file or print a custom QR code.",
  whatsapp:
    "Create a WhatsApp QR code that opens a chat with your number and an optional prefilled message for bookings, orders or customer support.",
  text: "Encode a message, equipment ID or short instructions in a plain text QR code. The text can be read without opening a website.",
  email:
    "Make a QR code that opens an email draft with the recipient, subject and message filled in. Personalize it for inquiries, feedback or support.",
  pdf: "Link a QR code to a public PDF menu, brochure or manual. Add a logo or call to action and check the link before printing.",
  sms: "Start a text message with a QR code. Add the recipient’s number and an optional message for pickup requests, inquiries or event replies.",
  phone:
    "Turn a phone number into a scan-to-call QR code for a sign, business card or service label. Add a phone icon and customize the frame.",
  location:
    "Create a Google Maps QR code from latitude, longitude and an optional place name. Help visitors find a venue, shop or meeting point.",
  gps: "Share coordinates with a geo URI QR code. Enter latitude and longitude, add a location name and test the result in your navigation app.",
  event:
    "Make an event QR code with a title, start and end times, location and description. Share a calendar invitation on a poster or printed ticket.",
  meeting:
    "Create a calendar QR code with a meeting link, schedule and agenda. Customize the invitation for an online class, webinar or team session.",
  review:
    "Share your business’s Google review link on a counter card or receipt. Add a review sticker, customize the design and test the destination.",
  mecard:
    "Create a MeCard QR code with phone numbers, emails, company, website, birthday and address. Add a logo and download your contact QR code for free.",
  social:
    "Combine two or three profile URLs in a plain-text QR code. Preview the link list and personalize the design with social icons and custom colors.",
  instagram:
    "Turn your Instagram username into a profile QR code. Add the Instagram icon or a Follow us sticker for packaging, menus and business cards.",
  facebook:
    "Share a public Facebook page, group or event with a custom QR code. Paste the URL, add your branding and download it for print or digital use.",
  youtube:
    "Link a QR code to a YouTube video, playlist or channel. Add the play icon and a custom label for tutorials, product inserts or class handouts.",
  linkedin:
    "Create a QR code for your LinkedIn profile or company page. Add a logo and download it for networking cards, résumés and conference badges.",
  x: "Create a QR code for your X profile from your username. Customize the colors and icon, check the profile link and export your code.",
  appstore:
    "Make an App Store QR code for an iPhone or iPad app. Paste the listing URL, personalize the design and download it for a poster or product insert.",
  googleplay:
    "Turn a Google Play listing into a QR code for your Android app. Add a download label, test the link and export it for print or the web.",
  custom:
    "Encode your own text payload or application URI as a QR code. Inspect the decoded content, adjust error correction and export your design.",
  gs1: "Build a GS1 Digital Link QR code with a GTIN and optional batch and serial values. Check the GTIN checksum and download a product label.",
};
const names: Record<string, string> = {
  upi: "UPI QR Code Generator with Amount",
  website: "Website URL to QR Code Generator",
  review: "Google Review QR Code Generator",
  phone: "Phone Number QR Code Generator",
  social: "Social Links QR Code Generator",
  gps: "GPS Coordinates QR Code Generator",
  pdf: "PDF Link to QR Code Generator",
};
for (const [id, [label]] of Object.entries(types)) {
  if (!details[id]) throw Error("Missing QR description for " + id);
  pages["/qr-generator/" + id + "/"] = [
    names[id] || label + " QR Code Generator",
    details[id],
  ];
}
for (const [slug, guide] of Object.entries(guides))
  pages["/guides/" + slug + "/"] = [guide.title, guide.intro];
export const canonicalPaths = Object.keys(pages);
// Each canonical page has its own share card, rendered by scripts/banners.cjs.
export const cardPath = (path: string) =>
  "/og/" + (path.slice(1, -1).replaceAll("/", "-") || "home") + ".jpg";
const cardAlt = (path: string) =>
  path === "/"
    ? "QRcrafto, the free QR code and barcode studio, shown with a scannable QR code, payment card, Wi-Fi sign and barcode label"
    : pages[path][0] + " on QRcrafto";
export function toolPath(path: string[]) {
  const key = "/" + path.join("/") + "/";
  return key === "/qr-generator/payment/" ? "/qr-generator/upi/" : key;
}
export function pageMeta(path: string): Metadata {
  const [name, description] = pages[path],
    url = origin + path,
    title = name + " | QRcrafto",
    image = origin + cardPath(path),
    alt = cardAlt(path),
    guide = path.startsWith("/guides/")
      ? guides[path.split("/")[2]]
      : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...(guide
        ? {
            type: "article" as const,
            publishedTime: published,
            modifiedTime: updated,
            section: guide.topic,
          }
        : { type: "website" as const }),
      url,
      title,
      description,
      siteName: "QRcrafto",
      locale: "en_US",
      images: [
        {
          url: image,
          secureUrl: image,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt }],
    },
  };
}

export function Schema({ path }: { path: string }) {
  const [name, description] = pages[path],
    url = origin + path,
    image = origin + cardPath(path),
    webId = origin + "/#website",
    appId = origin + "/#app",
    orgId = origin + "/#organization";
  const graph: Record<string, unknown>[] = [];
  const guide = path.startsWith("/guides/")
    ? guides[path.split("/")[2]]
    : undefined;
  if (path === "/") {
    graph.push(
      {
        "@type": "Organization",
        "@id": orgId,
        name: "QRcrafto",
        url,
        logo: {
          "@type": "ImageObject",
          url: origin + "/icons/icon-512.png",
          width: 512,
          height: 512,
        },
        sameAs: [repositoryUrl],
      },
      {
        "@type": "WebSite",
        "@id": webId,
        name: "QRcrafto",
        url,
        description,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebApplication",
        "@id": appId,
        name: "QRcrafto",
        url,
        description,
        image,
        applicationCategory: "DesignApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        sameAs: repositoryUrl,
        publisher: { "@id": orgId },
        creator: { "@type": "Organization", ...studio },
        featureList: [
          "Custom QR codes",
          "UPI payment QR codes",
          "Barcode labels",
          "Camera and image scanning",
          "Bulk SVG export",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: faq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    );
  } else {
    const parent = guide
      ? "/guides/"
      : path.startsWith("/qr-generator/") && path !== "/qr-generator/"
        ? "/qr-generator/"
        : null;
    const trail = parent ? ["/", parent, path] : ["/", path];
    graph.push({
      "@type": path === "/guides/" ? "CollectionPage" : "WebPage",
      "@id": url,
      url,
      name,
      description,
      inLanguage: "en",
      dateModified: updated,
      isPartOf: {
        "@type": "WebSite",
        "@id": webId,
        name: "QRcrafto",
        url: origin + "/",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: image,
        width: 1200,
        height: 630,
      },
      breadcrumb: { "@id": url + "#breadcrumb" },
    });
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: trail.map((part, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: part === "/" ? "QRcrafto" : pages[part][0],
        item: origin + part,
      })),
    });
    if (guide)
      graph.push({
        "@type": "Article",
        headline: name,
        description,
        url,
        mainEntityOfPage: url,
        image,
        inLanguage: "en",
        articleSection: guide.topic,
        datePublished: published,
        dateModified: updated,
        author: {
          "@type": "Organization",
          name: "QRcrafto",
          url: origin + "/about/",
        },
        publisher: { "@type": "Organization", "@id": orgId, name: "QRcrafto" },
      });
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
