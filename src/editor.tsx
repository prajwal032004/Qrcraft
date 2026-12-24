import { useEffect, useState, memo } from "react";
import { FontPicker } from "./font-picker";
import { Artwork } from "./artwork";
import { Monogram, PatternDesigner } from "./custom";
import { SiPaytm, SiPhonepe, SiGooglepay } from "react-icons/si";
import {
  Design,
  shapes,
  eyes,
  frames,
  base,
  pattern,
  palettes,
  sticker,
  templates,
  uri,
  qr,
} from "./qr";
import { Choice, Range, Check, Color, Tabs } from "./controls";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaXTwitter,
  FaLinkedin,
  FaGoogle,
  FaSpotify,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaWifi,
  FaFilePdf,
  FaBagShopping,
  FaLocationDot,
  FaStar,
  FaHeart,
  FaIndianRupeeSign,
} from "react-icons/fa6";
const icons = [
  SiPhonepe,
  SiGooglepay,
  SiPaytm,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaXTwitter,
  FaLinkedin,
  FaGoogle,
  FaSpotify,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaWifi,
  FaFilePdf,
  FaBagShopping,
  FaLocationDot,
  FaStar,
  FaHeart,
  FaIndianRupeeSign,
];
const brands =
  "PhonePe GooglePay Paytm WhatsApp Instagram Facebook YouTube X LinkedIn Google Spotify Email Phone Website Wi-Fi PDF Shopping Location Star Heart UPI".split(
    " ",
  );
const hues =
  "6029a0 397ae9 062b68 10b55c d13586 2965df ec2323 111118 1477af 3978e7 14ab52 553fe1 213957 4274db 6742ec cd3549 921662 ea6235 e88b11 cd2359 1a8046".split(
    " ",
  );
async function imageLogo(file: File) {
  if (
    !["image/png", "image/jpeg", "image/svg+xml"].includes(file.type) ||
    file.size > 5242880
  )
    throw Error("Choose a PNG, JPEG or SVG under 5 MB");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const s = 512 / Math.max(img.width, img.height);
    canvas
      .getContext("2d")!
      .drawImage(
        img,
        (512 - img.width * s) / 2,
        (512 - img.height * s) / 2,
        img.width * s,
        img.height * s,
      );
    return canvas.toDataURL();
  } finally {
    URL.revokeObjectURL(url);
  }
}
const Stickers = memo(function Stickers({
  pick,
}: {
  pick: (n: number) => void;
}) {
  return (
    <div className="mini scroll">
      {Array.from({ length: 60 }, (_, i) => (
        <button
          className="thumb"
          key={i}
          title={frames[i % 12] + " · " + sticker(i).label}
          onClick={() => pick(i)}
        >
          <img
            loading="lazy"
            alt={sticker(i).label}
            src={"/samples/" + (200 + i) + ".svg"}
          />
        </button>
      ))}
    </div>
  );
});
export const Gallery = memo(function Gallery({
  pick,
  upi = false,
}: {
  upi?: boolean;
  pick?: (d: Design) => void;
}) {
  const [filter, set] = useState(upi ? "UPI" : "");
  return (
    <>
      <div className="filters">
        {[
          "All",
          "UPI",
          "Restaurant",
          "Business",
          "Wi-Fi",
          "Social",
          "Minimal",
        ].map((t) => (
          <button
            key={t}
            aria-pressed={(filter || "All") === t}
            onClick={() => set(t === "All" ? "" : t)}
          >
            {t}
          </button>
        ))}
      </div>
      <input
        placeholder="Search 108 templates by style, use or palette"
        aria-label="Search templates"
        value={filter}
        onChange={(e) => set(e.target.value)}
      />
      <div className={"gallery " + (pick ? "scroll" : "")}>
        {templates
          .map((t, i) => ({ ...t, i }))
          .sort((a, b) => (upi ? Number(b.i >= 72) - Number(a.i >= 72) : 0))
          .map(
            ({ design, name, i }) =>
              (
                name +
                " " +
                design.label +
                " " +
                (frames[design.frame] || "Plain")
              )
                .toLowerCase()
                .includes(filter.toLowerCase()) && (
                <button
                  key={name}
                  className="thumb"
                  onClick={() =>
                    pick
                      ? pick(design)
                      : location.assign(
                          "/qr-generator/" +
                            (i >= 72 ? "upi/" : "") +
                            "?template=" +
                            i,
                        )
                  }
                >
                  <img alt="" loading="lazy" src={"/samples/" + i + ".svg"} />
                  {name}
                </button>
              ),
          )}
      </div>
    </>
  );
});
export default function Editor({
  d,
  edit,
  image,
  upi = false,
}: {
  upi?: boolean;
  image?: string;
  d: Design;
  edit: (p: Partial<Design>) => void;
}) {
  const [tab, set] = useState("Templates"),
    [error, warn] = useState("");
  useEffect(() => {
    if (new URLSearchParams(location.search).get("lettering") === "studio")
      set("Sticker");
  }, []);
  const color = (label: string, k: keyof Design) => (
    <Color
      label={label}
      value={String(d[k] || d.fg)}
      change={(v) => edit({ [k]: v })}
    />
  );
  const range = (
    label: string,
    k: keyof Design,
    min: number,
    max: number,
    step = 1,
  ) => (
    <Range
      {...{ label, min, max, step }}
      value={Number(d[k])}
      change={(v) => edit({ [k]: v })}
    />
  );
  const check = (label: string, k: keyof Design) => (
    <Check label={label} value={!!d[k]} change={(v) => edit({ [k]: v })} />
  );
  const grid = (k: "shape" | "eye" | "pupil") => (
    <div className="mini">
      {(k === "shape" ? shapes : eyes).map((v, i) => (
        <button
          title={v}
          className="thumb"
          aria-pressed={d[k] === i}
          key={i}
          onClick={() => edit({ [k]: i })}
        >
          <img alt={v} src={pattern(i, k !== "shape")} />
        </button>
      ))}
    </div>
  );
  async function upload(file?: File) {
    if (!file) return;
    try {
      edit({ logo: await imageLogo(file) });
      warn("");
    } catch (e) {
      warn(String(e));
    }
  }
  return (
    <section className="panel pad stack">
      <div className="row customHead">
        <h2>Customize design</h2>
        {image && (
          <button
            className="smallPreview"
            aria-label="Jump to full preview"
            onClick={() =>
              document
                .querySelector(".preview")
                ?.scrollIntoView({ block: "start" })
            }
          >
            <img alt="" src={uri(image)} />
          </button>
        )}
      </div>
      <Tabs
        items={["Templates", "Sticker", "Color", "Shapes", "Logo"]}
        value={tab}
        change={set}
      />
      {tab === "Templates" && <Gallery upi={upi} pick={edit} />}
      {tab === "Sticker" && (
        <>
          <div className="row">
            <strong>Sticker lettering</strong>
            <button
              className="accent"
              onClick={() => edit({ frame: d.frame < 0 ? 0 : -1 })}
            >
              {d.frame < 0 ? "Add frame" : "Remove frame"}
            </button>
          </div>
          <label>
            Sticker text
            <input
              maxLength={28}
              value={d.label}
              onChange={(e) =>
                edit({ frame: Math.max(0, d.frame), label: e.target.value })
              }
            />
          </label>
          <Check
            label="Uppercase text"
            value={d.uppercase}
            change={(uppercase) =>
              edit({ frame: Math.max(0, d.frame), uppercase })
            }
          />
          <FontPicker
            title="Sticker font"
            value={d.stickerFont}
            file={d.stickerFile}
            sample={d.uppercase ? d.label.toUpperCase() : d.label}
            change={(stickerFont, stickerFile) =>
              edit({ stickerFont, stickerFile, frame: Math.max(0, d.frame) })
            }
          />
          <strong>60 sticker presets</strong>
          <Stickers pick={(i) => edit(sticker(i))} />
          {d.frame >= 0 && (
            <>
              <div className="two">
                {color("Frame", "frameColor")}
                {color("Text", "text")}
                {range("Text size", "size", 3, 8, 0.25)}
                {range("Spacing", "gap", 0, 8)}
              </div>
              {check("Place text above", "top")}
            </>
          )}
        </>
      )}
      {tab === "Color" && (
        <>
          <div className="mini">
            {Object.entries(palettes).map(([name, [fg, end]]) => (
              <button
                key={name}
                title={name}
                aria-label={name}
                style={{
                  background: "linear-gradient(130deg," + fg + "," + end + ")",
                  borderRadius: 12,
                  height: 48,
                }}
                onClick={() =>
                  edit({ fg, end, eyeColor: "", fill: "", mode: "Linear" })
                }
              />
            ))}
          </div>
          <Choice
            label="Fill"
            options={["Solid", "Linear", "Radial", "Linear 3", "Radial 3"]}
            value={d.mode}
            change={(mode) => edit({ mode })}
          />
          <div className="two">
            {color("Foreground", "fg")}
            {d.mode.includes("3") && color("Middle", "mid")}
            {d.mode !== "Solid" && color("End", "end")}
            {color("Background", "bg")}
          </div>
          {range("Ink opacity (%)", "opacity", 65, 100)}
          {d.mode.startsWith("Linear") &&
            range("Gradient rotation", "angle", -180, 180, 5)}
          <small>Enter HEX, rgb() or hsl() and press Enter.</small>
          {check("Transparent background", "transparent")}
        </>
      )}
      {tab === "Shapes" && (
        <>
          <strong>Body pattern · {shapes[d.shape] || "Custom"}</strong>
          {grid("shape")}
          <PatternDesigner d={d} edit={edit} />
          <strong>Outer eye · {eyes[d.eye]}</strong>
          {grid("eye")}
          <strong>Inner pupil · {eyes[d.pupil]}</strong>
          {grid("pupil")}
          {range("Eye thickness", "border", 0.8, 1.2, 0.05)}
          <div className="two">
            {color("Border", "eyeColor")}
            {color("Pupil", "fill")}
          </div>
        </>
      )}
      {tab === "Logo" && (
        <>
          <div className="mini">
            {[
              "upi",
              "website",
              "whatsapp",
              "wifi",
              "instagram",
              "email",
              "sms",
              "location",
              "youtube",
              "facebook",
              "social",
              "pdf",
              "vcard",
              "review",
            ].map((id) => (
              <button
                title={
                  id === "sms"
                    ? "SMS"
                    : id === "location"
                      ? "Google Maps"
                      : id === "youtube"
                        ? "YouTube"
                        : id === "social"
                          ? "Social links"
                          : id === "upi"
                            ? "UPI"
                            : id === "whatsapp"
                              ? "WhatsApp"
                              : id === "wifi"
                                ? "Wi-Fi"
                                : id === "review"
                                  ? "Google"
                                  : id[0].toUpperCase() + id.slice(1)
                }
                className="thumb"
                key={id}
                onClick={(e) =>
                  edit({
                    logo: uri(
                      new XMLSerializer().serializeToString(
                        e.currentTarget.querySelector("svg")!,
                      ),
                    ),
                  })
                }
              >
                <Artwork id={id} size={42} />
              </button>
            ))}
            {icons.map((Icon, i) => (
              <button
                className="thumb"
                key={i}
                title={brands[i] + " symbol"}
                onClick={(e) =>
                  edit({
                    logo: uri(
                      new XMLSerializer()
                        .serializeToString(
                          e.currentTarget.querySelector("svg")!,
                        )
                        .replaceAll("currentColor", "#" + hues[i]),
                    ),
                  })
                }
              >
                <Icon size={30} color={"#" + hues[i]} />
              </button>
            ))}
          </div>
          <label
            className="drop"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              upload(e.dataTransfer.files[0]);
            }}
          >
            Drop logo or choose a file
            <input
              type="file"
              accept="image/png,image/jpeg,image/svg+xml"
              onChange={(e) => upload(e.target.files?.[0])}
            />
          </label>
          {error}
          <Monogram d={d} edit={edit} />
          {d.logo && (
            <>
              <button className="accent" onClick={() => edit({ logo: "" })}>
                Remove logo
              </button>
              <div className="two">
                {range("Size %", "logoSize", 8, 20)}
                {range("Padding %", "padding", 0, 3)}
                {range("Horizontal", "x", -8, 8)}
                {range("Vertical", "y", -8, 8)}
                {color("Logo background", "logoBg")}
                {check("Circle", "circle")}
                {check("Border", "rim")}
              </div>
            </>
          )}
        </>
      )}
      <details>
        <summary>Advanced QR settings</summary>
        <div className="stack">
          {range("Quiet zone (modules)", "margin", 4, 14)}
          {d.logo ? (
            "High error correction enabled for logo"
          ) : (
            <Choice
              label="Error correction"
              value={d.level}
              options={["L", "M", "Q", "H"]}
              change={(level) => edit({ level: level as Design["level"] })}
            />
          )}
        </div>
      </details>
    </section>
  );
}
