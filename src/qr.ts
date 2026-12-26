import QRCode from "qrcode";
export const palettes: Record<string, string[]> = {
  Midnight: ["#141634", "#504396"],
  Ocean: ["#123d91", "#007c86"],
  Forest: ["#074038", "#14814b"],
  Sunset: ["#a52a48", "#ce5008"],
  Lavender: ["#5123cb", "#7e40ed"],
  Rose: ["#831254", "#c62255"],
  "Luxury Gold": ["#241f1a", "#946615"],
  "Minimal Black": ["#101014", "#101014"],
  Monochrome: ["#282831", "#585868"],
  Pastel: ["#7a3a80", "#3157a1"],
  "Corporate Blue": ["#103470", "#2162cc"],
  Indigo: ["#242178", "#3f4bf0"],
};
export const shapes =
  "Square,Rounded,Circle,Dots,Fine dots,Diamond,Heart,Star,Triangle,Hexagon,Cross,Plus,Pixel,Smooth pixel,Flower,Leaf,Mosaic,Horizontal,Vertical,Octagon".split(
    ",",
  );
export const eyes = "Square,Soft,Round,Circle,Petal,Double,Chamfer".split(",");
export const labels = [
  "Scan me",
  "Scan here",
  "Scan to pay",
  "Follow us",
  "Visit website",
  "Contact us",
  "Review us",
  "Join Wi-Fi",
  "View menu",
  "Get in touch",
  "Connect",
  "Open link",
  "Discover",
  "Shop now",
  "Say hello",
  "Learn more",
  "Get directions",
  "Join us",
  "Pay with UPI",
  "Custom text",
];
export const frames = [
  "Badge",
  "Corners",
  "Outline",
  "Bubble",
  "Ribbon",
  "Circle",
  "Arrow",
  "Ticket",
  "Round",
  "Underline",
  "Double",
  "Arch",
];
export const base = {
  frame: -1,
  label: "Scan me",
  stickerFont: "Arial",
  stickerFile: undefined as File | undefined,
  uppercase: true,
  frameColor: "#6036dc",
  text: "#ffffff",
  size: 5,
  top: false,
  gap: 2,
  fg: "#151525",
  end: "#6538ef",
  mid: "#273f9a",
  mode: "Solid",
  bg: "#ffffff",
  transparent: false,
  opacity: 100,
  angle: 0,
  shape: 0,
  tiles: "0111011111111111111101110",
  badge: {
    text: "QR",
    font: "Arial",
    file: undefined as File | undefined,
    ink: "#ffffff",
    paper: "#6638ed",
    radius: 24,
    angle: 0,
  },
  eye: 1,
  pupil: 1,
  border: 1,
  eyeColor: "",
  fill: "",
  logo: "",
  logoSize: 16,
  padding: 2,
  logoBg: "#ffffff",
  circle: false,
  rim: false,
  x: 0,
  y: 0,
  level: "M" as "M" | "H" | "Q" | "L",
  margin: 4,
};
export type Design = typeof base;
export function sticker(i: number) {
  return { frame: i % 12, label: labels[i % 20], top: i % 4 === 3 };
}
export const templates = Array.from({ length: 108 }, (_, i) => {
  const p = Object.keys(palettes)[(i * 5 + 4) % 12],
    [fg, end] = palettes[p],
    k = i % 18;
  if (i >= 72) {
    const j = i - 72,
      style = Math.floor(j / 12),
      tone = Object.keys(palettes)[j % 12],
      [ink, accent] = palettes[tone];
    const logo = uri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><rect width="40" height="40" rx="' +
        [20, 9, 4][style] +
        '" fill="' +
        ink +
        '"/><path d="M11 9H29M11 15H29M13 9C27 9 26 22 13 22L23 32" stroke="white" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    );
    return {
      name: "UPI " + ["Classic", "Counter", "Express"][style] + " · " + tone,
      design: {
        ...base,
        logo,
        logoSize: 14,
        frame: (j + style * 4) % 12,
        frameColor: ink,
        label: ["Scan to pay", "Pay with UPI", "UPI payment"][style],
        top: style === 1,
        fg: ink,
        end: accent,
        mode: ["Solid", "Linear", "Radial"][style],
        eye: [1, 0, 2][style],
        pupil: style,
        shape: [0, 1, 13][style],
        bg: ["#ffffff", "#fcfaff", "#f8fcff"][style],
      },
    };
  }
  return {
    name:
      [
        "Studio",
        "Restaurant",
        "Pay counter",
        "Business card",
        "Guest Wi-Fi",
        "Product",
        "Social",
        "Portfolio",
        "Invitation",
        "Review",
        "Boutique",
        "Connect",
        "Café",
        "Retail",
        "Ticket",
        "UPI",
        "Gallery",
        "Minimal",
      ][k] +
      " · " +
      p +
      " " +
      (1 + Math.floor(i / 18)),
    design: {
      ...base,
      ...sticker(i),
      frame: k === 0 || k === 17 ? -1 : (i + Math.floor(i / 12)) % 12,
      label:
        labels[
          [0, 8, 2, 5, 7, 15, 3, 4, 17, 6, 13, 10, 8, 13, 1, 18, 12, 0][k]
        ],
      fg,
      end,
      frameColor: fg,
      mode: ["Linear", "Solid", "Radial"][Math.floor(i / 4) % 3],
      shape: [1, 2, 13, 0, 15, 19, 17, 9, 3][(i + Math.floor(i / 9)) % 9],
      eye: [2, 1, 0, 4, 1, 2, 0][i % 7],
      pupil: i % 3,
    },
  };
});
export function uri(svg: string) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
export const escapeXML = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
function box(x: number, y: number, w: number, h: number, r = 0) {
  return r
    ? "M" +
        (x + r) +
        " " +
        y +
        "h" +
        (w - 2 * r) +
        "a" +
        r +
        " " +
        r +
        " 0 0 1 " +
        r +
        " " +
        r +
        "v" +
        (h - 2 * r) +
        "a" +
        r +
        " " +
        r +
        " 0 0 1 -" +
        r +
        " " +
        r +
        "h-" +
        (w - 2 * r) +
        "a" +
        r +
        " " +
        r +
        " 0 0 1 -" +
        r +
        " -" +
        r +
        "v-" +
        (h - 2 * r) +
        "a" +
        r +
        " " +
        r +
        " 0 0 1 " +
        r +
        " -" +
        r +
        "z"
    : "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "z";
}
function cell(i: number, x: number, y: number) {
  const m = "M" + x + " " + y;
  const paths = [
    "h1v1H" + x + "z",
    "m.22 0h.56q.22 0 .22 .22v.56q0 .22 -.22 .22h-.56q-.22 0 -.22 -.22v-.56q0 -.22 .22 -.22z",
    ...[".5", ".46", ".41"].map(
      (r) =>
        "m.5 .5m-" +
        r +
        " 0a" +
        r +
        " " +
        r +
        " 0 1 0 " +
        +r * 2 +
        " 0a" +
        r +
        " " +
        r +
        " 0 1 0 -" +
        +r * 2 +
        " 0",
    ),
    "m.5 -.05l.55 .55 -.55 .55 -.55 -.55z",
    "m.5 .15c.36 -.43 .89 .16 0 .87c-.89 -.71 -.36 -1.3 0 -.87z",
    "m.5 -.06l.19 .32 .36 .07 -.25 .28 .05 .39 -.35 -.16 -.35 .16 .05 -.39 -.25 -.28 .36 -.07z",
    "m.5 -.08l.55 1.06h-1.1z",
    "m.5 0l.5 .25v.5l-.5 .25 -.5 -.25v-.5z",
    "m0 .21l.21 -.21 .29 .24 .29 -.24 .21 .21 -.24 .29 .24 .29 -.21 .21 -.29 -.24 -.29 .24 -.21 -.21 .24 -.29z",
    "m.22 0h.56v.22h.22v.56h-.22v.22h-.56v-.22h-.22v-.56h.22z",
    "m.05 .05h.9v.9h-.9z",
    "m.5 0q.5 0 .5 .5t-.5 .5t-.5 -.5t.5 -.5z",
    "m.5 .09q.6 -.3 .41 .41q.3 .6 -.41 .41q-.6 .3 -.41 -.41q-.3 -.6 .41 -.41z",
    "h.5q.5 0 .5 .5v.5h-.5q-.5 0 -.5 -.5z",
    (x + y) % 2 ? "h1v1h-1z" : "m.09 .09h.82v.82h-.82z",
    "m0 .09h1v.82h-1z",
    "m.09 0h.82v1h-.82z",
    "m.25 0h.5l.25 .25v.5l-.25 .25h-.5l-.25 -.25v-.5z",
  ];
  return (
    m +
    paths[i] +
    ([3, 4, 5, 6, 7, 10, 11].includes(i)
      ? m + (i < 5 ? "m.13 .13v.74h.74v-.74z" : "m.13 .13h.74v.74h-.74z")
      : "")
  );
}
function finder(i: number, s: number, t = 0) {
  const w = s - 2 * t,
    r = [0, 0.16, 0.32, 0.5, 0, 0.16, 0][i] * w;
  return i === 4
    ? "M" +
        t +
        " " +
        (t + w / 2) +
        "q0 -" +
        w / 2 +
        " " +
        w / 2 +
        " -" +
        w / 2 +
        "t" +
        w / 2 +
        " " +
        w / 2 +
        "v" +
        w / 2 +
        "h-" +
        w / 2 +
        "q-" +
        w / 2 +
        " 0 -" +
        w / 2 +
        " -" +
        w / 2 +
        "z"
    : i === 6
      ? "M" +
        t +
        " " +
        t +
        "m" +
        w * 0.2 +
        " 0h" +
        w * 0.6 +
        "l" +
        w * 0.2 +
        " " +
        w * 0.2 +
        "v" +
        w * 0.8 +
        "h-" +
        w +
        "z"
      : box(t, t, w, w, r);
}
export function pattern(i: number, eye = false) {
  return uri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-.2 -.2 7.4 7.4"><path fill="#262341" ' +
      (eye ? 'fill-rule="evenodd" ' : "") +
      'd="' +
      (eye
        ? finder(i, 7) + finder(i, 7, 1) + "M2 2h3v3h-3z"
        : Array.from(
            "1110010100101110110100110101110100101011101011011",
            (v, j) => (v === "1" ? cell(i, j % 7, Math.floor(j / 7)) : ""),
          ).join("")) +
      '"/></svg>',
  );
}
export function qr(
  value: string,
  d: Design,
  lettering: { caption?: string; badge?: string } = {},
) {
  const matrix = QRCode.create(value, {
    errorCorrectionLevel: d.logo ? "H" : d.level,
  }).modules;
  const { size: n, data } = matrix;
  const framed = d.frame >= 0,
    round = d.frame === 5,
    a = round ? 13 + d.gap / 2 : framed ? 4 + d.gap : 0,
    b = framed ? 13 : 0,
    h = 100 + (round ? 15 : b),
    y = round ? 7.5 : d.top ? b : 0,
    s = (100 - 2 * a) / (n + 2 * d.margin),
    x = a + d.margin * s;
  const gradient = d.mode.includes("Radial")
      ? "radialGradient"
      : "linearGradient",
    paint = d.mode === "Solid" ? d.fg : "url(#ink)";
  const tilePath =
    d.shape === 20
      ? Array.from({ length: 5 }, (_, y) => {
          const row = d.tiles.slice(5 * y, 5 * y + 5);
          return Array.from(
            row.matchAll(/1+/g),
            (match) =>
              "m" +
              match.index! / 5 +
              " " +
              y / 5 +
              "h" +
              match[0].length / 5 +
              "v.2h-" +
              match[0].length / 5 +
              "z",
          ).join("|");
        })
          .filter(Boolean)
          .join("|")
      : "";
  let body = "",
    corners = "";
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      if (
        (i < 7 && j < 7) ||
        (i >= n - 7 && j < 7) ||
        (i < 7 && j >= n - 7) ||
        !data[j * n + i]
      )
        continue;
      body += matrix.isReserved(j, i)
        ? cell(0, i, j)
        : tilePath
          ? tilePath
              .split("|")
              .map((segment) => "M" + i + " " + j + segment)
              .join("")
          : cell(d.shape, i, j);
    }
  for (const [i, j] of [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ])
    corners +=
      '<g transform="translate(' +
      i +
      " " +
      j +
      ')">' +
      (d.eye === 5
        ? '<rect x="-.27" y="-.27" width="7.54" height="7.54" rx="1.4" fill="none" stroke="' +
          (d.eyeColor || d.fg) +
          '" opacity=".65" stroke-width=".18"/>'
        : "") +
      '<path fill="' +
      (d.eyeColor || d.fg) +
      '" fill-rule="evenodd" d="' +
      finder(d.eye, 7) +
      finder(d.eye, 7, d.border) +
      '"/><path transform="translate(2 2)" fill="' +
      (d.fill || d.fg) +
      '" d="' +
      finder(d.pupil, 3) +
      '"/></g>';
  const l = (n * d.logoSize) / 100,
    p = (n * d.padding) / 100,
    cx = n * (0.5 + d.x / 100),
    cy = n * (0.5 + d.y / 100),
    lr = d.circle ? l / 2 + p : l * 0.18;
  const logo = d.logo
    ? '<rect x="' +
      (cx - l / 2 - p) +
      '" y="' +
      (cy - l / 2 - p) +
      '" width="' +
      (l + 2 * p) +
      '" height="' +
      (l + 2 * p) +
      '" rx="' +
      lr +
      '" fill="' +
      d.logoBg +
      '" stroke="' +
      (d.rim ? d.fg : "none") +
      '" stroke-width=".25"/>' +
      (lettering.badge
        ? `<g transform="translate(${cx - l / 2} ${cy - l / 2}) scale(${l / 100})">${lettering.badge}</g>`
        : '<image x="' +
          (cx - l / 2) +
          '" y="' +
          (cy - l / 2) +
          '" width="' +
          l +
          '" height="' +
          l +
          '" href="' +
          escapeXML(d.logo) +
          '"/>')
    : "";
  const f = d.frame,
    color = d.frameColor,
    ty = d.top ? 9 : 104;
  const borders = [
    "M3 3h94v94H3z",
    "M3 26V3h23M74 3h23v23M3 74v23h23M74 97h23V74",
    box(2, 2, 96, 96, 3),
    box(3, 3, 94, 94, 9) + "M45 97l5 5 5-5",
    "M5 2h90v96H5z",
    "M50 1a49 49 0 1 1 -.001 0",
    "M3 18V3h94v15M3 82v15h94V82",
    "M3 3h94v41a6 6 0 0 0 0 12v41H3V56a6 6 0 0 0 0-12z",
    box(2, 2, 96, 96, 14),
    "M10 97h80",
    box(1, 1, 98, 98, 5) + box(4, 4, 92, 92, 4),
    "M3 97V25Q3 2 26 2h48Q97 2 97 25v72z",
  ];
  const frame = framed
    ? `<g transform="translate(0 ${y})"><path d="${borders[f]}" stroke="${color}" stroke-width="${f === 0 ? 3 : f === 10 ? 1 : 1.6}" fill="none"/></g><g transform="translate(50 ${ty})" fill="${color}">${f === 4 ? '<path d="M-47 -5h94l-5 6 5 6h-94l5 -6z"/>' : f === 6 ? '<path d="M-40 -6h73l8 6 -8 6h-73z"/>' : `<rect x="-39" y="-6" width="78" height="12" rx="${[0, 5, 8].includes(f) ? 6 : f === 2 ? 0 : 2}"/>`}${lettering.caption ?? `<text fill="${d.text}" font-family="Arial,sans-serif" text-anchor="middle" font-weight="bold" y="${d.size * 0.34}" font-size="${Math.min(d.size, 105 / Math.max(1, d.label.length))}">${escapeXML(d.label.toUpperCase())}</text>`}</g>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${h * 10}" viewBox="0 0 100 ${h}"><defs><${gradient} id="ink" ${gradient === "linearGradient" ? 'x2="1" y2="1" gradientTransform="rotate(' + d.angle + ' .5 .5)"' : ""}><stop stop-color="${d.fg}"/>${d.mode.includes("3") ? '<stop offset=".5" stop-color="' + d.mid + '"/>' : ""}<stop offset="1" stop-color="${d.end}"/></${gradient}></defs>${d.transparent ? "" : '<rect width="100%" height="100%" fill="' + d.bg + '"/>'}${frame}<g transform="translate(${x} ${y + x}) scale(${s})"><path opacity="${d.opacity / 100}" fill="${paint}" d="${body}"/>${corners}${logo}</g></svg>`;
}
