![QRcrafto — QR Code & Barcode Studio. Your code, your style.](docs/banner.png)

# QRcrafto

Design, scan and export QR codes and barcodes in the browser. QRcrafto includes 108 templates, custom lettering, UPI payment requests, a barcode editor and CSV batch creation.

[Open QRcrafto](https://qrcrafto.vercel.app/) · [Star QRcrafto on GitHub](https://github.com/prajwal032004/Qrcraft) · [Report an issue](https://github.com/prajwal032004/Qrcraft/issues)

Use Node 22 and npm.

## Run locally

```sh
npm ci
npm run dev
```

The dev and build commands generate the sample images and licensed font assets automatically. The homepage QR code opens the GitHub repository. Its destination and the project links share one setting in `src/repository.ts`.

For the production build, run `npm run build` and then `npm run preview`. Deploy the resulting `out` directory as a static site. Use HTTPS or localhost for camera and clipboard access.

## Social previews

Each canonical page has its own 1200 × 630 card in [public/og](public/og), named after its path. The QR code on a card opens that page. The canonical site is [qrcrafto.vercel.app](https://qrcrafto.vercel.app/). The site origin in `src/seo.tsx` controls canonical links, structured data, social cards, [robots.txt](https://qrcrafto.vercel.app/robots.txt) and the [sitemap](https://qrcrafto.vercel.app/sitemap.xml). Update it if the public domain changes.

Run `node scripts/banners.cjs` with Chrome installed to regenerate the cards, the README banner and the app icons. The script decodes every QR code it draws and rejects cards over 300 KB. Pass part of a file name, such as `node scripts/banners.cjs home`, to render only matching cards. Run it again after changing a page title in `src/seo.tsx`, then check the build with `node tests/static.cjs`.

## Payment QR codes

Open `/qr-generator/upi/`, enter the recipient's UPI ID and payee name, then set an optional amount in INR and a note. The encoder writes the amount to the am parameter with two decimal places. Without an amount it omits am. The code requests payment. It cannot verify the ID, control whether a payer's app allows changes, or confirm receipt.

Check the recipient and amount using the intended payment app before sharing a code. Test the actual printed or displayed design, especially after adding a logo, changing contrast or drawing a pattern.

## Editing

- Templates change the appearance and keep the destination fields. The UPI filter includes 36 purpose-built payment styles.
- Under Shapes, tap edge pixels to design a repeating module. Fixed QR features and the middle of each module are protected.
- Under Logo, choose artwork, upload a local file or make a badge using up to three letters or symbols. Uploads are rasterized for safe embedding. QR paths and frames remain vectors.
- Use Ctrl/Command K for search and Ctrl/Command Z or Shift Z to undo or redo design changes outside text fields.
- Bulk mode accepts a single CSV column without a header or one raw payload per line. It exports SVG files. Enter complete payment URIs when creating multiple UPI codes.

## Verification

To verify the hero QR at six browser widths, run the production preview and set `PREVIEW_URL` to its address before running `node tests/github.cjs` with Chrome installed.

Run `node tests/payloads.cjs` for encoding and validation checks. Run `node tests/styles.cjs` with local Chrome installed to rasterize 195 QR samples at 512 px and compare jsQR results to a test UPI URI.

QR generation uses the qrcode module's bit matrix and a custom SVG renderer. Barcode generation uses bwip-js. The scanner uses browser detection when available, ZXing and jsQR. Multiple-code image recognition depends on native browser support. Camera scanning stops on the first result.

Saved designs use IndexedDB and can include plaintext passwords or other sensitive fields. Scan history stays in local storage on this browser. Delete designs from My designs and clear scans on the scanner page. Static codes do not update after export.


## Sticker and badge fonts

Choose Sticker or Logo → Custom badge, then open All fonts to see the current text in each family. The built-in selection includes Studio Geometric and 25 local Fontsource families. Their license files travel with the static export. System font choices require the corresponding installed fonts.

To create your own, open [Font Studio](https://fontstudio-website.vercel.app/) and export a TTF, OTF, WOFF or WOFF2 outline font up to 5 MB. Import the file in the editor. It stays in memory during the session. Saving a project stores its selected font files locally. For built-in and imported fonts, the renderer converts the used glyphs to SVG paths. A font must contain the characters you use.

Run `node tests/lettering.cjs` after building to verify vector lettering on each bundled face.

## Credits

Designed and built by the [Tevanza Team](https://tevanza-portfolio.vercel.app/).
The product cards on the homepage and the footer row are listed in `src/credits.ts`; their logos are in `public/brands/`.
