import { pageMeta, Schema } from "../../seo";
export const metadata = pageMeta("/about/");
export default function About() {
  return (
    <main className="prose">
      <Schema path="/about/" />
      <h1>About QRcrafto</h1>
      <section>
        <h2>What the studio does</h2>
        <p>
          QRcrafto is a collection of browser tools for people who need a code
          they can use outside the editor. A café can share a menu or request a
          fixed UPI amount. A designer can export a vector code for packaging. A
          stockroom can turn a list of shelf locations into a set of labels.
        </p>
      </section>
      <section>
        <h2>What stays in your hands</h2>
        <p>
          The code contains the content you enter. QRcrafto does not insert a
          redirect, track scans or host the document behind a PDF link. If you
          want to update a restaurant menu without reprinting, link to a stable
          page on your own site and update the menu there.
        </p>
      </section>
      <section>
        <h2>How to check a design</h2>
        <p>
          Use Scan test in the preview, then try the exported file on a second
          device. Check the result in the app your audience uses. A browser can
          decode a payment request without verifying the payee, and a barcode
          can be readable without matching an item in your catalog.
        </p>
      </section>
      <a className="btn primary" href="/guides/">
        Explore practical guides
      </a>
    </main>
  );
}
