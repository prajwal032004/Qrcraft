import { Reading } from "../reading";
import Deferred from "../deferred";
import { repositoryUrl } from "../repository";
import { Destinations } from "../ui";
import { faq } from "../faq";
import { Family } from "../family";
import {
  QrCode,
  Barcode,
  ArrowRight,
  ArrowUpRight,
  PenTool,
  Check,
  Plus,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { templates, shapes } from "../qr";
import { pageMeta, Schema } from "../seo";
export const metadata = pageMeta("/");
export const viewport = { themeColor: "#140b30" };
export default function Home() {
  return (
    <main>
      <Schema path="/" />
      <Deferred />
      <section className="hero">
        <div className="wrap intro">
          <div className="copy">
            <p className="kicker">Free QR code and barcode studio</p>
            <h1>
              More Than a QR&nbsp;Code.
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
            <p className="lead">
              Create beautiful, custom QR codes and professional barcodes.
              Customize every detail, scan instantly and export in high quality.
            </p>
            <div className="actions">
              <a className="btn primary" href="/qr-generator/">
                <QrCode />
                Create QR Code <ArrowRight className="go" />
              </a>
              <a className="btn" href="/barcode-generator/">
                <Barcode />
                Generate Barcode
              </a>
            </div>
            <ul className="checks">
              {["Free forever", "No sign-up", "Works locally"].map((t) => (
                <li key={t}>
                  <Check aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="art">
            <div className="bench">
              <img
                className="print pay"
                src="/samples/2.svg"
                width="196"
                height="222"
                alt="Printed payment card with a scan to pay QR code"
              />
              <img
                className="print wifi"
                src="/samples/4.svg"
                width="196"
                height="222"
                alt="Printed guest Wi-Fi card with a QR code"
              />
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
                <div className="scan hand">Scan me</div>
              </a>
              <img
                className="print tag"
                src="/samples/label.svg"
                width="262"
                height="80"
                alt="Printed Code 128 barcode label"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="lift">
        <div className="wrap blockspace">
          <Destinations />
        </div>
      </section>
      <section className="sub">
        <div className="wrap blockspace stack reveal">
          <div className="row">
            <h2>Design templates</h2>
            <a className="accent" href="/templates/">
              Browse all 108 →
            </a>
          </div>
          <div className="showcase">
            {templates.slice(0, 6).map(({ design, name }, i) => (
              <a
                className="sample"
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
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
          <h3 className="stripTitle">Module styles</h3>
          <div className="styleStrip">
            {Array.from({ length: 10 }, (_, i) => (
              <a key={i} href={"/qr-generator/?shape=" + i}>
                <img
                  width="64"
                  height="64"
                  loading="lazy"
                  alt=""
                  src={"/samples/pattern" + i + ".svg"}
                />
                {shapes[i]}
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap blockspace">
        <div className="studioSpot">
          <div className="studioCopy">
            <strong>
              <PenTool size={17} aria-hidden="true" /> Font Studio
            </strong>
            <h2>Put your handwriting on a QR code</h2>
            <p>
              Photograph your letters in Font Studio and export a font. Import
              it into QRcrafto to personalize a sticker or sign a badge with
              your initials.
            </p>
            <div className="actions">
              <a
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
                href="https://fontstudio-website.vercel.app/"
              >
                Make a font <ArrowUpRight />
              </a>
              <a className="btn ghost" href="/qr-generator/?lettering=studio">
                Try Studio Geometric
              </a>
            </div>
          </div>
          <div className="specimen hand" aria-hidden="true">
            <span>Aa Bb Cc</span>
            <span>Scan me</span>
            <span>Thank you!</span>
          </div>
        </div>
      </section>
      <section className="wrap blockspace stack flush">
        <h2>From idea to print</h2>
        <div className="steps">
          <a href="/barcode-generator/">
            <span className="stepArt formats">
              <img
                src="/samples/7.svg"
                width="120"
                height="136"
                alt=""
                loading="lazy"
              />
              <img
                src="/samples/ean.svg"
                width="150"
                height="90"
                alt=""
                loading="lazy"
              />
            </span>
            <h3>1. Choose your format</h3>
            <p>
              Create a QR code or select a barcode like Code 128, EAN-13, UPC-A
              or Data Matrix.
            </p>
          </a>
          <a href="/qr-scanner/">
            <span className="stepArt finder">
              <img
                src="/samples/74.svg"
                width="150"
                height="170"
                alt=""
                loading="lazy"
              />
            </span>
            <h3>2. Customize and test</h3>
            <p>
              Add a logo or sticker, then check the result with your camera or
              an image.
            </p>
          </a>
          <a href="/bulk/">
            <span className="stepArt files" aria-hidden="true">
              {["SVG", "PNG", "PDF", "ZIP"].map((f) => (
                <b key={f}>{f}</b>
              ))}
            </span>
            <h3>3. Export your design</h3>
            <p>
              Save a single SVG, PNG or PDF, or create a ZIP from a CSV list.
            </p>
          </a>
        </div>
      </section>
      <div className="sub">
        <Reading limit={3} />
      </div>
      <section className="wrap blockspace faq" id="faq">
        <h2>Frequently asked questions</h2>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Family />
    </main>
  );
}
