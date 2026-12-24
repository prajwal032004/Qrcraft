import { types, targets, profileSites } from "./data";
export type Fields = Record<string, string>;
const enc = encodeURIComponent;
export const fields = (id: string) => types[id][3].split("|");
export const defaults = (id: string): Fields =>
  id === "website"
    ? { "Website URL": "https://example.com" }
    : { Security: "WPA", "Country code": "+91" };
export function payload(id: string, form: Fields) {
  const labels = fields(id);
  const values = labels.map((label) => {
    const key = label.replace("*", ""),
      v = (form[key] || "").trim();
    if (
      !v &&
      !label.endsWith("*") &&
      key !== "Hidden network" &&
      !(key === "Password" && form.Security === "nopass")
    )
      throw Error("Enter " + key);
    if (!v) return "";
    if (key.endsWith("URL")) {
      const hosts =
        id === "vcard" ? profileSites[key.slice(0, -4)] : targets[id];
      if (!URL.canParse(v) || (id === "vcard" && !/^https?:\/\//i.test(v)))
        throw Error("Check " + key);
      const u = new URL(v);
      if (
        !/^https?:$/.test(u.protocol) ||
        u.username ||
        u.password ||
        /\s/.test(v) ||
        (hosts &&
          !hosts
            .split("|")
            .some((h) => u.hostname === h || u.hostname.endsWith("." + h)))
      )
        throw Error("Check " + key);
    }
    if (
      /^(?:(Second|Work|Other) )?email$/i.test(key) &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    )
      throw Error("Check " + key.toLowerCase() + " address");
    if (/^(?:(Second|Work|Home) )?phone$|^Fax$/i.test(key)) {
      const digits = v.replace(/[\s()-]/g, "");
      if (!/^\+?\d{6,15}$/.test(digits))
        throw Error("Check " + key.toLowerCase() + " number");
      return digits;
    }
    if (
      key === "Birthday" &&
      (!/^\d{4}-\d\d-\d\d$/.test(v) ||
        !Number.isFinite(Date.parse(v)) ||
        new Date(v).toISOString().slice(0, 10) !== v ||
        Date.parse(v) > Date.now())
    )
      throw Error("Check birthday");
    return v;
  });
  const [a, b, c, d, e, f, g, h] = values;
  const esc = (v: string) =>
    v.replace(/[\\;,]/g, "\\$&").replace(/\r\n?|\n/g, "\\n");
  const wifi = (v: string) => esc(v).replace(/[":]/g, "\\$&");
  switch (id) {
    case "upi": {
      if (!/^[a-z0-9][\w.-]{1,255}@[a-z][a-z0-9.-]{1,63}$/i.test(a))
        throw Error("Use a UPI ID like name@bank");
      if (c && (!/^\d{1,10}(\.\d{1,2})?$/.test(c) || Number(c) <= 0))
        throw Error("Enter a positive amount with up to two decimal places");
      return (
        "upi://pay?pa=" +
        enc(a) +
        "&pn=" +
        enc(b) +
        (c ? "&am=" + Number(c).toFixed(2) : "") +
        "&cu=INR" +
        (d ? "&tn=" + enc(d) : "")
      );
    }
    case "wifi":
      return (
        "WIFI:T:" +
        b +
        ";S:" +
        wifi(a) +
        ";" +
        (b === "nopass" ? "" : "P:" + wifi(form.Password) + ";") +
        "H:" +
        (d ? "true" : "false") +
        ";;"
      );
    case "whatsapp":
      if (
        !/^\+?[1-9]\d{0,2}$/.test(a) ||
        b.includes("+") ||
        (a + b).replace("+", "").length > 15
      )
        throw Error("Check country code and local number");
      return (
        "https://wa.me/" + a.replace("+", "") + b + (c ? "?text=" + enc(c) : "")
      );
    case "sms":
      return "sms:" + a + (b ? "?body=" + enc(b) : "");
    case "phone":
      return "tel:" + a;
    case "email":
      return "mailto:" + a + "?subject=" + enc(b) + "&body=" + enc(c);
    case "vcard": {
      const contact = Object.fromEntries(
        labels.map((key, i) => [key.replace("*", ""), values[i]]),
      );
      const value = (key: string) => esc(contact[key]);
      const name = [
        "Last name",
        "First name",
        "Middle name",
        "Prefix",
        "Suffix",
      ].map(value);
      const address = [
        "Address",
        "City",
        "State or region",
        "Postal code",
        "Country",
      ].map(value);
      const line = (tag: string, key: string) =>
        contact[key] && tag + ":" + value(key);
      const lines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:" + name.join(";"),
        "FN:" +
          [name[3], name[1], name[2], name[0], name[4]]
            .filter(Boolean)
            .join(" "),
        line("NICKNAME", "Nickname"),
        (contact.Organization || contact.Department) &&
          "ORG:" +
            value("Organization") +
            (contact.Department ? ";" + value("Department") : ""),
        line("TITLE", "Job title"),
        line("TEL;TYPE=CELL", "Phone"),
        line("TEL;TYPE=WORK,VOICE", "Work phone"),
        line("TEL;TYPE=HOME,VOICE", "Home phone"),
        line("TEL;TYPE=FAX", "Fax"),
        line("EMAIL;TYPE=INTERNET,PREF", "Email"),
        line("EMAIL;TYPE=INTERNET,WORK", "Work email"),
        line("EMAIL;TYPE=INTERNET", "Other email"),
        ...["Website", ...Object.keys(profileSites)].map(
          (site) => contact[site + " URL"] && "URL:" + contact[site + " URL"],
        ),
        address.some(Boolean) && "ADR:;;" + address.join(";"),
        line("BDAY", "Birthday"),
        line("NOTE", "Note"),
        "END:VCARD",
      ];
      return lines
        .filter((line): line is string => !!line)
        .map(foldLine)
        .join("\r\n");
    }
    case "mecard": {
      const [
        name,
        phone,
        email,
        company,
        role,
        website,
        profile,
        phone2,
        email2,
        sound,
        birthday,
        address,
        note,
      ] = values;
      const parts = [
        ["N", name],
        ["SOUND", sound],
        ["TEL", phone],
        ["TEL", phone2],
        ["EMAIL", email],
        ["EMAIL", email2],
        ["ORG", company],
        ["URL", website],
        ["URL", profile],
        ["ADR", address],
        ["BDAY", birthday.replaceAll("-", "")],
        ["NOTE", [role, note].filter(Boolean).join(" — ")],
      ];
      return (
        "MECARD:" +
        parts
          .filter(([, v]) => v)
          .map(([tag, v]) => tag + ":" + wifi(v.replace(/[\r\n]+/g, " ")))
          .join(";") +
        ";;"
      );
    }
    case "gps":
    case "location":
      if (
        ![a, b].every((v) => /^-?\d+(\.\d+)?$/.test(v)) ||
        Math.abs(+a) > 90 ||
        Math.abs(+b) > 180
      )
        throw Error("Check latitude and longitude");
      return id === "gps"
        ? "geo:" +
            a +
            "," +
            b +
            (c ? "?q=" + a + "," + b + "(" + enc(c) + ")" : "")
        : "https://www.google.com/maps/search/?api=1&query=" +
            enc(a + "," + b + (c ? " " + c : ""));
    case "event":
    case "meeting": {
      const stamp = (v: string) =>
        new Date(v).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
      if (!(new Date(b) < new Date(c))) throw Error("End must follow start");
      return [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//QRcrafto//Studio//EN",
        "BEGIN:VEVENT",
        "UID:" + stamp(b) + "-" + enc(a) + "@qrcrafto",
        "DTSTAMP:" + stamp(b),
        "DTSTART:" + stamp(b),
        "DTEND:" + stamp(c),
        "SUMMARY:" + esc(a),
        d && (id === "meeting" ? "URL:" : "LOCATION:") + esc(d),
        e && "DESCRIPTION:" + esc(e),
        "END:VEVENT",
        "END:VCALENDAR",
      ]
        .filter(Boolean)
        .join("\r\n");
    }
    case "instagram":
    case "x":
      if (!/^@?[\w.]{1,30}$/.test(a)) throw Error("Check username");
      return "https://" + id + ".com/" + a.replace(/^@/, "");
    case "social":
      return values.filter(Boolean).join("\n");
    case "gs1":
      if (
        !/^(\d{8}|\d{12,14})$/.test(a) ||
        a
          .split("")
          .reverse()
          .reduce((sum, v, i) => sum + Number(v) * (i % 2 ? 3 : 1), 0) % 10 ||
        b.length > 20 ||
        c.length > 20
      )
        throw Error(
          "Check GTIN length, checksum and qualifiers (20 characters max)",
        );
      return (
        "https://id.gs1.org/01/" +
        a.padStart(14, "0") +
        (b ? "/10/" + enc(b) : "") +
        (c ? "/21/" + enc(c) : "")
      );
    default:
      return a;
  }
}
function foldLine(line: string) {
  // Fold long vCard lines at UTF-8 character boundaries.
  if (line.length <= 18) return line;
  let bytes = 0,
    result = "";
  for (const ch of line) {
    const code = ch.codePointAt(0)!;
    const size = code < 128 ? 1 : code < 2048 ? 2 : code < 65536 ? 3 : 4;
    if (bytes + size > 75) {
      result += "\r\n ";
      bytes = 1;
    }
    result += ch;
    bytes += size;
  }
  return result;
}
