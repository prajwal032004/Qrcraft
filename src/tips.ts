export const tips: Record<string, [string, string]> = {
  website: [
    "Choose a link that will last",
    "For a restaurant menu, use a stable address such as https://example.org/menu. Keep the address the same when you replace the menu. Open it in a private browser window to check that guests can see it without signing in.",
  ],
  vcard: [
    "Test the saved contact",
    "Enter your name exactly as it should appear in someone’s address book. Include the international prefix in your phone number. After scanning, open the contact preview and check that your organization and job title land in separate fields.",
  ],
  whatsapp: [
    "Start a useful conversation",
    "Enter the country code once and put the local number in the next field. A useful message for a booking desk might be “I’d like to reserve a table for ___ people on ___.” The customer can finish the details before sending.",
  ],
  text: [
    "When to use plain text",
    "Choose text for instructions that should be readable without opening a website. A short equipment ID and a return address can fit on a luggage tag. Avoid secrets, since anyone who photographs the code can read its contents.",
  ],
  email: [
    "Write a subject you can sort",
    "For a repair desk, use a subject such as “Repair request” and put prompts for the model and fault in the body. The person scanning can fill in the details in their email app. Nothing is sent automatically.",
  ],
  pdf: [
    "Share a document without a sign-in prompt",
    "Publish the PDF somewhere your audience can access and copy its public link. Test it on a phone that is signed out of your file service. To replace a brochure later, update the file at the same URL.",
  ],
  sms: [
    "Make a reply easy",
    "Use the international prefix and keep the suggested message short. A sign at a pickup desk could prefill “I’m here for order ___”. Test on the devices your customers use, since some readers only pass the number to the messaging app.",
  ],
  phone: [
    "Give people a fallback number",
    "Put the international dialing prefix in the code and print the number in ordinary text below it. Try the QR with a phone and check the dialer display before placing it on a window or delivery slip.",
  ],
  location: [
    "Mark the entrance",
    "Drop a pin at the entrance people should use, then paste its latitude and longitude separately. For a venue with several gates, scan the finished code and compare the result to the correct side of the building.",
  ],
  gps: [
    "Share coordinates away from a street address",
    "Use decimal degrees in latitude, longitude order. South and west coordinates take a minus sign. GPS codes use a geo link, so check that your intended navigation app recognizes it.",
  ],
  event: [
    "Check the calendar preview",
    "Enter start and end times using the local time zone of the device creating the code. The export converts those times to UTC. Test on a calendar set to a different time zone if guests will join from abroad.",
  ],
  meeting: [
    "Keep meeting access in mind",
    "Only share the QR where the meeting invitation belongs. Anyone who sees it can read the meeting URL. Scan the invitation and check the calendar entry for the correct start time, duration and join link.",
  ],
  review: [
    "Confirm the business location",
    "Use the review link for the specific branch. Scan the code and check the business name before printing table cards. A neutral label such as “Share your experience” makes the purpose clear.",
  ],
  mecard: [
    "Choose a compact contact format",
    "Keep the card easy to scan by including only the details people need. Test the contact import on your phone before printing. Choose vCard for a dedicated job title field.",
  ],
  social: [
    "Share a list or a single page",
    "Social links stores a plain-text list. Some scanners let people tap each address and others show the whole list as text. For a branded page with clickable buttons, create the page on your own site and use Website instead.",
  ],
  instagram: [
    "Check the profile handle",
    "Enter your username with or without the leading @. If you change it later, the printed QR still points to the old name. Test the result while signed out to see what new visitors can view.",
  ],
  facebook: [
    "Link to the public page",
    "Use the address of the page or event you want a visitor to see. Avoid links copied from admin tools. Open the result while signed out to check whether visitors can reach the content.",
  ],
  youtube: [
    "Choose a video, playlist or channel",
    "A product insert can link straight to a setup video. A class handout may work better with a playlist that you can update later. Check the video’s visibility from an account that does not own it.",
  ],
  linkedin: [
    "Share a public profile",
    "Copy your public LinkedIn URL instead of the page used for editing your profile. Add a short label describing the destination, especially if your business card also has a QR code for saving contact details.",
  ],
  x: [
    "Use the account handle",
    "Enter the account username rather than the display name. Verify the profile picture and spelling on the destination page, especially for accounts that use underscores or numbers.",
  ],
  appstore: [
    "Check the store region",
    "Use the public apps.apple.com listing. Try the link on an iPhone signed into the region you are distributing to. Label the QR for iPhone users if the same poster also has an Android download.",
  ],
  googleplay: [
    "Share the published listing",
    "Use the public play.google.com app link. Check that the package in the URL matches the released version, then scan on an Android device outside your testing group.",
  ],
  custom: [
    "Inspect the exact decoded text",
    "Use Custom for a payload your own application understands. Try a short example first. Scan the export and compare punctuation, line breaks and special characters with the value your application expects.",
  ],
  gs1: [
    "Preserve leading zeros",
    "Enter the assigned GTIN as digits. If using a spreadsheet, store identifiers as text so leading zeros survive. QRcrafto checks the digit count and checksum, pads the identifier to 14 digits and adds any batch or serial qualifiers to the link.",
  ],
  bulk: [
    "Prepare a clean CSV",
    "Use a single column with no heading. Put double quotes around values containing commas and keep each entry on one line. Format barcode data as text in your spreadsheet to preserve leading zeros. Try a few rows before generating a batch of up to 200.",
  ],
};
