const ts = require("typescript"),
  fs = require("fs"),
  assert = require("node:assert/strict");
require.extensions[".ts"] = (m, p) =>
  m._compile(
    ts.transpileModule(fs.readFileSync(p, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
    }).outputText,
    p,
  );
const { payload } = require("../src/payload.ts");
const person = { "First name": "Sam", "Last name": "Rao" };
const rich = payload("vcard", {
  ...person,
  Phone: "+91 1234567890",
  "Work phone": "1234567890",
  "Home phone": "6543210",
  Fax: "3210987",
  Email: "a@example.com",
  "Work email": "b@example.com",
  "Other email": "c@example.com",
  "GitHub URL": "https://github.com/sam",
  "Instagram URL": "https://instagram.com/sam",
  Note: "Test;\rTEL:456789 " + "अनु".repeat(35),
  City: "Pune",
  Country: "India",
});
assert.equal(rich.match(/^TEL;/gm).length, 4);
assert.equal(rich.match(/^EMAIL;/gm).length, 3);
assert.equal(rich.match(/^URL:/gm).length, 2);
assert(rich.includes("ADR:;;;Pune;;;India"));
assert(
  rich
    .replaceAll("\r\n ", "")
    .includes("Test\\;\\nTEL:456789 " + "अनु".repeat(35)),
);
assert(rich.split("\r\n").every((line) => Buffer.byteLength(line) <= 75));
for (const invalid of [
  { "LinkedIn URL": "https://linkedin.com.example.org/me" },
  { "Other URL": "javascript:alert(1)" },
  { "Work phone": "x" },
  { "Other email": "a" },
])
  assert.throws(() => payload("vcard", { ...person, ...invalid }));
const contact = { Name: "Sam", Phone: "+91 9876543210" };
assert.equal(payload("mecard", contact), "MECARD:N:Sam;TEL:+919876543210;;");
assert.equal(
  payload("mecard", {
    ...contact,
    Email: "sam@example.org",
    Company: "Studio;1",
    "Job title": "Designer",
    "Website URL": "https://example.org",
    "Profile URL": "https://example.org/sam",
    "Second phone": "123-456-7890",
    "Second email": "info@example.org",
    Pronunciation: "Sam",
    Birthday: "2000-02-29",
    "Postal address": "South, City",
    Note: "Hello\nthere",
  }),
  "MECARD:N:Sam;SOUND:Sam;TEL:+919876543210;TEL:1234567890;EMAIL:sam@example.org;EMAIL:info@example.org;ORG:Studio\\;1;URL:https\\://example.org;URL:https\\://example.org/sam;ADR:South\\, City;BDAY:20000229;NOTE:Designer — Hello there;;",
);
for (const invalid of [
  { Birthday: "2023-02-29" },
  { "Second phone": "abc" },
  { "Second email": "no" },
  { "Profile URL": "javascript:void(0)" },
])
  assert.throws(() => payload("mecard", { ...contact, ...invalid }));
const payment = { "UPI ID": "sample@bank", "Payee name": "Sample Store" };
assert.equal(
  payload("upi", {
    ...payment,
    "Amount (₹)": "19.5",
    "Transaction note": "Tea & snacks",
  }),
  "upi://pay?pa=sample%40bank&pn=Sample%20Store&am=19.50&cu=INR&tn=Tea%20%26%20snacks",
);
assert(!payload("upi", payment).includes("am="));
for (const amount of ["-10", "0", "1.239", "1e4", "1,00"])
  assert.throws(() => payload("upi", { ...payment, "Amount (₹)": amount }));
assert.throws(() => payload("upi", { ...payment, "UPI ID": "no" }));
assert.equal(
  payload("website", { "Website URL": "https://example.org" }),
  "https://example.org",
);
assert.throws(() =>
  payload("website", { "Website URL": "javascript:alert()" }),
);
assert.equal(
  payload("wifi", {
    "Network name": "office;1",
    Security: "WPA",
    Password: "a:b",
  }),
  "WIFI:T:WPA;S:office\\;1;P:a\\:b;H:false;;",
);
assert.equal(
  payload("whatsapp", {
    "Country code": "+91",
    Phone: "1234567890",
    Message: "Hey!",
  }),
  "https://wa.me/911234567890?text=Hey!",
);
assert.match(
  payload("vcard", { "First name": "A", "Last name": "B" }),
  /FN:A B/,
);
assert.equal(
  payload("email", { Email: "a@example.org", Subject: "Hi there" }),
  "mailto:a@example.org?subject=Hi%20there&body=",
);
assert.equal(
  payload("sms", { Phone: "+1234567890", Message: "Hi there" }),
  "sms:+1234567890?body=Hi%20there",
);
assert.match(
  payload("location", { Latitude: "12", Longitude: "77" }),
  /query=12%2C77/,
);
assert.throws(() => payload("location", { Latitude: "123", Longitude: "77" }));
assert.match(
  payload("event", {
    Title: "Meeting",
    Start: "2027-02-02T11:00",
    End: "2027-02-02T12:00",
  }),
  /BEGIN:VEVENT/,
);
assert.equal(payload("text", { Text: "नमस्ते" }), "नमस्ते");
console.log("Payload checks passed");
