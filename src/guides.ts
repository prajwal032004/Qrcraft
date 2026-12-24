export const guides: Record<
  string,
  {
    topic: string;
    title: string;
    intro: string;
    tool: string;
    cta: string;
    sample: number;
    sections: [string, string][];
  }
> = {
  "upi-amount": {
    topic: "Payments",
    title: "One UPI code for the counter or a different code for each order?",
    intro:
      "A café that sells a fixed-price lunch and a shop with changing totals need different payment codes. Here’s how to set up and check both.",
    tool: "/qr-generator/upi/",
    cta: "Create a UPI code",
    sample: 74,
    sections: [
      [
        "For a fixed price, include the amount",
        "Suppose the lunch special costs ₹125.50. Enter the UPI ID and the payee name, then type 125.50 in Amount. Use a short note such as “Lunch special”. QRcrafto encodes the amount as am=125.50 and the currency as cu=INR. Enter numbers without a rupee symbol or thousands separator.",
      ],
      [
        "For a changing total, leave Amount empty",
        "A shop that rings up a different amount at each sale can reuse one QR code. Leave the amount field empty and tell the customer the total. A blank amount omits the amount parameter entirely. Entering zero instead will produce a validation error.",
      ],
      [
        "Check what the customer sees",
        "Run Scan test to compare the decoded content with the original. Next, scan the printed code in the UPI app you expect customers to use. Check the recipient and the amount on the payment screen. You can stop before authorizing a payment. A preset amount may still be editable in the payer’s app.",
      ],
      [
        "Plan for price changes",
        "Put the price beside the printed code and keep a copy named for the item and amount. If the price changes, replace every printed copy that includes the old amount. A static QR image cannot update itself.",
      ],
      [
        "What counts as a successful payment?",
        "A scan establishes that a device could read the code. QRcrafto has no connection to a bank or payment provider. Confirm the payment and its amount in your own transaction records before marking an order paid.",
      ],
    ],
  },
  "print-a-qr-code": {
    topic: "Print design",
    title: "How to size a QR code for a menu, card or poster",
    intro:
      "The same artwork can scan perfectly on your monitor and struggle on a folded menu. Start with the distance, the paper and a proof at actual size.",
    tool: "/qr-generator/",
    cta: "Design a QR code",
    sample: 1,
    sections: [
      [
        "Keep a clear border",
        "The blank area around a QR code is called its quiet zone. QRcrafto starts with four modules on each side. A module is one small square of the grid. Leave the blank border in place when cropping artwork or adding a logo to the surrounding page.",
      ],
      [
        "Measure the smallest detail",
        "Consider a code that is 29 modules across. With four modules of margin on each side it spans 37 units. At a total width of 37 mm, each unit measures 1 mm. At 18.5 mm it measures half as much. Longer content can increase the grid size, so a replacement code at the same physical width may have smaller details.",
      ],
      [
        "Pick a file that fits the job",
        "Choose SVG when your designer needs to place the code at several sizes. Use PDF for a print proof or a large PNG when the layout program needs an image. To estimate pixels for a 300 dpi workflow, divide the width in millimeters by 25.4 and multiply by 300. A 50 mm wide image needs about 591 pixels.",
      ],
      [
        "Test under the final lighting",
        "Print at actual size and place the proof where it will be used. Check a table menu from a seated position. For a poster, move to the nearest point where a passerby can comfortably stand. Try a second phone and tilt the paper to reveal glare. If scanning is inconsistent, enlarge the code or simplify the design before ordering a full run.",
      ],
    ],
  },
  "logo-and-patterns": {
    topic: "Customization",
    title: "Add a logo without losing the scan",
    intro:
      "Build a branded code one change at a time. A plain reference image makes it much easier to tell which design choice is causing trouble.",
    tool: "/qr-generator/",
    cta: "Open the design studio",
    sample: 89,
    sections: [
      [
        "Start with the final content",
        "A short test URL can produce a different grid from your actual link. Enter the final destination before choosing a template. Download a plain copy so you have a reference if the finished version fails to scan.",
      ],
      [
        "Choose one recognizable mark",
        "A compact symbol or two initials works better at small sizes than a wide wordmark. In Logo, choose an icon, upload an image or use Custom badge. Set the badge color and typeface, then use the logo size and padding controls to check its boundaries.",
      ],
      [
        "Treat the center as part of the code",
        "Adding a logo switches QRcrafto to high error correction. The center still contains information, and some grids have alignment marks near it. If a design fails, shrink the badge and its padding first. Move it slightly if it covers a visible alignment mark.",
      ],
      [
        "Give the pattern a job",
        "Try a rounded body for a soft identity or a square body for compact print. To build a custom module, open Shapes and tap the pixels along the edge of the five-by-five grid. Keep the eye borders dark and use color on the frame first.",
      ],
      [
        "Test the actual export",
        "Download the image and open it in the scanner. Compare the decoded text with the reference. A transparent background inherits the surface underneath, so repeat the test after placing it on the final design.",
      ],
    ],
  },
  "wifi-guest-card": {
    topic: "Guest access",
    title: "Make a Wi-Fi card guests can actually use",
    intro:
      "A useful guest card gives visitors two ways to join and gives you a straightforward way to replace old credentials.",
    tool: "/qr-generator/wifi/",
    cta: "Create a Wi-Fi code",
    sample: 4,
    sections: [
      [
        "Copy the network name exactly",
        "Guest Wi-Fi and guest wifi are different names. Copy the spelling, spaces and capitalization from the network settings. Choose the security option that matches the network. Leave Hidden network off unless the router is configured to hide that network.",
      ],
      [
        "Enter the password as written",
        "Type punctuation directly. QRcrafto escapes separators in the Wi-Fi payload. For example, a semicolon inside the password belongs to the password, so the generator inserts a backslash before it in the encoded text. Adding your own extra backslash changes the result.",
      ],
      [
        "Make a useful desk card",
        "Add a Join Wi-Fi sticker and print the network name beside the code. Include a short fallback instruction such as “Ask the front desk for the password.” Keep the card where the intended guests can see it. Anyone with a copy can read the encoded credentials.",
      ],
      [
        "Check with a device that has never joined",
        "A phone that remembers the network may reconnect using an older saved password. Try a device with no saved connection, check the suggested network name and confirm that joining works. When the password changes, create a fresh code and replace the cards.",
      ],
    ],
  },
  "barcode-labels": {
    topic: "Inventory",
    title: "Choose a barcode for a shelf, shipment or retail product",
    intro:
      "The first question is what the receiving system expects. A scanner reading a symbol and a checkout recognizing the product are separate tests.",
    tool: "/barcode-generator/",
    cta: "Open barcode generator",
    sample: 5,
    sections: [
      [
        "For an internal shelf label",
        "If your inventory software accepts alphanumeric values, try Code 128 with an internal location such as AISLE-B-014. Scan the label into a blank text field and compare the characters, including the leading zero. Then check the value in the inventory system.",
      ],
      [
        "For a retail product",
        "Ask the retailer which identifier and symbol are required. Use the product number assigned to that item when creating an EAN or UPC label. A check digit helps detect transcription errors. A passing checksum alone cannot tell you who owns the number or which item it represents.",
      ],
      [
        "For a shipment",
        "Confirm the packaging level and data structure with the recipient. A case label can have a different identifier from a single unit. If batch or expiry data must travel with the identifier, ask for the required application identifiers and their order before selecting GS1-128.",
      ],
      [
        "Proof a sheet before printing the batch",
        "Use the PDF width and height controls to match your label stock. Print at actual size. Scan a label from the center and one from each edge of the sheet to catch clipping or feed drift. Keep the human-readable value visible when staff may need to type it manually.",
      ],
    ],
  },
  "troubleshoot-scans": {
    topic: "Scanning",
    title: "Why a QR code won’t scan and what to try first",
    intro:
      "Use the original file, a phone camera and the final printed copy to narrow down the problem before changing the design.",
    tool: "/qr-scanner/",
    cta: "Test an image",
    sample: 8,
    sections: [
      [
        "The file reads but the print fails",
        "Upload the original PNG to the scanner. If it returns the expected content, check the physical copy for a clipped margin, a fold, ink bleed or glare. Print a larger plain version on matte paper. If that works, restore your styling one change at a time.",
      ],
      [
        "The image itself fails",
        "Use the original export instead of a screenshot from a messaging app. Crop other codes out of the image while keeping the blank border intact. If you still get no result, remove the logo and choose dark square modules on white.",
      ],
      [
        "The scanner returns text instead of an action",
        "Look at the beginning of the result. A website link should begin with https:// or http://. Wi-Fi, contact and payment data need a reader that understands their format. A plain-text result can still be a successful decode.",
      ],
      [
        "The camera does not open",
        "Use a secure HTTPS page or localhost. Check the site’s camera permission and close other tabs that are using the camera. If the device has more than one camera, choose the rear camera for printed codes. You can always select a saved image instead.",
      ],
    ],
  },
};
