import { Reading } from "../reading";
import Deferred from "../deferred";
import { repositoryUrl } from "../repository";
import { Destinations } from "../ui";
import {
  QrCode,
  Barcode,
  ArrowRight,
  Wifi,
  Link2,
  ArrowUpRight,
  PenTool,
  Check,
  ScanLine,
  Download,
} from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { templates, shapes } from "../qr";
import { pageMeta, Schema } from "../seo";
export const metadata = pageMeta("/");
export default function Home() {
  return (
    <main>
      <Schema path="/" />
      <Deferred />
      <section className="hero">
        <div className="wrap intro">
          <div className="copy">
            <div className="kicker">
              <span /> QR & BARCODE STUDIO
            </div>
            <h1>
              More Than a QR Code.
              <br />
              <em>
                Your Design,
                <br />
                <span className="hand identity">
                  Your Identity.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 290 16"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 13Q102 -2 284 6Q210 6 162 13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </em>
            </h1>
            <p>
              Create beautiful, custom QR codes and professional barcodes.
              Customize every detail, scan instantly and export in high quality.
            </p>
            <div className="actions">
              <a className="btn primary magnet" href="/qr-generator/">
                <QrCode />
                Create QR Code <ArrowRight size={17} />
              </a>
              <a className="btn magnet" href="/barcode-generator/">
                <Barcode />
                Generate Barcode
              </a>
            </div>
            <div className="checks">
              <span>
                <Check />
                Free forever
              </span>
              <span>
                <Check />
                No sign-up
              </span>
              <span>
                <Check />
                Works locally
              </span>
            </div>
          </div>
          <div className="art" aria-label="QRcrafto on GitHub">
            <div className="orbit" />
            <div className="orbit inner" />
            <div className="deck">
              <div className="back" />
              <div className="middle" />
              <a
                className="front"
                href={repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open QRcrafto on GitHub"
                aria-label="View the QRcrafto repository on GitHub (opens in a new tab)"
              >
                <div className="heroQR">
                  <img
                    alt="Scan to open QRcrafto on GitHub"
                    src="/samples/hero.svg"
                    width="512"
                    height="512"
                    fetchPriority="high"
                  />
                  <b>
                    <FaGithub aria-hidden="true" />
                  </b>
                </div>
                <div className="scan hand">
                  Scan me{" "}
                  <svg
                    width="44"
                    height="40"
                    viewBox="0 0 44 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 30Q34 38 32 5M22 17L32 4L40 17" />
                  </svg>
                </div>
              </a>
            </div>
            <div className="tile web">
              <Link2 />
            </div>
            <div className="tile wa">
              <FaWhatsapp />
            </div>
            <div className="tile wi">
              <Wifi />
            </div>
            <i className="spark s1" />
            <i className="spark s2" />
            <i className="spark s3" />
          </div>
        </div>
      </section>
      <section className="wrap blockspace">
        <Destinations />
      </section>
      <section className="sub">
        <div className="wrap blockspace stack reveal">
          <div className="row">
            <h2>Design templates</h2>
            <a className="accent" href="/templates/">
              Browse all 108 →
            </a>
          </div>
          <div className="gallery home showcase">
            {templates.slice(0, 6).map(({ design, name }, i) => (
              <a
                className="thumb"
                href={
                  "/qr-generator/" +
                  ["", "website/", "upi/", "vcard/", "wifi/", "website/"][i] +
                  "?template=" +
                  i
                }
                key={i}
              >
                <span className="samplePaper">
                  <img
                    loading="lazy"
                    width="128"
                    height="144"
                    src={"/samples/" + i + ".svg"}
                    alt=""
                  />
                </span>
                <span className="sampleCaption">
                  {name.split(" ·")[0]}
                  <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
          </div>
          <div className="styleStrip">
            <strong>Module styles</strong>
            {Array.from({ length: 10 }, (_, i) => (
              <a key={i} title={shapes[i]} href={"/qr-generator/?shape=" + i}>
                <img
                  className="pattern"
                  width="46"
                  alt={shapes[i]}
                  src={"/samples/pattern" + i + ".svg"}
                />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap blockspace stack reveal">
        <div className="studioSpot">
          <div className="studioCopy">
            <strong className="accent">
              <PenTool size={17} /> Font Studio
            </strong>
            <h2>Put your handwriting on a QR code</h2>
            <p>
              Photograph your letters in Font Studio and export a font. Import
              it into QRcrafto to personalize a sticker or sign a badge with your
              initials.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="btn primary"
                target="_blank"
                rel="noopener noreferrer"
                href="https://fontstudio-website.vercel.app/"
              >
                Make a font <ArrowUpRight />
              </a>
              <a className="btn" href="/qr-generator/?lettering=studio">
                Try Studio Geometric
              </a>
            </div>
          </div>
          <div className="specimen" aria-hidden="true">
            <span className="hand">Aa</span>
            <span className="hand">Scan me</span>
          </div>
        </div>
        <h2>From idea to print</h2>
        <div className="three">
          {[
            [
              Barcode,
              "01   Choose your format",
              "Create a QR code or select a barcode like Code 128, EAN-13, UPC-A or Data Matrix.",
              "/barcode-generator/",
            ],
            [
              ScanLine,
              "02   Customize and test",
              "Add a logo or sticker, then check the result with your camera or an image.",
              "/qr-scanner/",
            ],
            [
              Download,
              "03   Export your design",
              "Save a single SVG, PNG or PDF, or create a ZIP from a CSV list.",
              "/bulk/",
            ],
          ].map(([Icon, t, p, h]: any) => (
            <a key={t} className="panel pad stack" href={h}>
              <Icon className="accent" />
              <strong>{t}</strong>
              <p>{p}</p>
            </a>
          ))}
        </div>
      </section>
      <div className="sub">
        <Reading limit={3} />
      </div>
      <section className="wrap stack blockspace">
        <h2>Frequently asked questions</h2>
        {[
          [
            "Which download format should I use?",
            "For a website or a message, start with PNG. For a resizable print layout, choose SVG. For a barcode sheet with a specific label size, choose PDF and set the dimensions in millimeters.",
          ],
          [
            "Can I edit a printed menu code?",
            "If the printed code points to a web address you control, update the menu at that address. Changing the address itself requires a new QR code.",
          ],
          [
            "Do my codes expire?",
            "The codes are static. They work as long as the content or linked destination stays valid. Changes require a new code.",
          ],
          [
            "Can I set a UPI amount?",
            "Yes. Enter the UPI ID, payee name and amount in rupees. Check the payee and amount in your payment app before paying.",
          ],
          [
            "Where are my files processed?",
            "Everything runs in this browser. Saved projects and scan history stay on this device.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
