import { pageMeta, Schema } from "../../seo";
export const metadata = pageMeta("/privacy/");
export default function Privacy() {
  return (
    <main className="prose">
      <Schema path="/privacy/" />
      <h1>Privacy and local storage</h1>
      <section>
        <h2>Codes, images and files</h2>
        <p>
          QRcrafto generates QR codes and barcodes in your browser. The editor
          reads uploaded fonts, logos, scanner images and CSV files locally. The
          app does not send these files or your payment details to a generation
          service. A downloaded code can be read by anyone who has a copy.
        </p>
      </section>
      <section>
        <h2>Custom fonts</h2>
        <p>
          Imported fonts are available while the editor is open. Saving a design
          with a custom font stores the selected font file in that project on
          this device. The Font Studio link opens a separate website. QRcrafto
          sends no project content with the link.
        </p>
      </section>
      <section>
        <h2>What the browser remembers</h2>
        <p>
          Save design stores the project in this browser’s IndexedDB, including
          the entered content, logo and style settings. Wi-Fi passwords and
          payment IDs can be part of those records. The scanner keeps up to 40
          recent results in local storage. These records are not synced to an
          account.
        </p>
      </section>
      <section>
        <h2>Removing saved data</h2>
        <p>
          Open My designs and use the trash icon for each project you want to
          remove. On either scanner page, choose Clear history to delete recent
          results. You can also clear this site’s data in browser settings.
          Files you downloaded and copies you shared must be removed separately.
        </p>
      </section>
      <section>
        <h2>Camera and links</h2>
        <p>
          Camera access begins when you choose Start camera and allow the
          browser request. Use Stop camera to end a session. When you confirm
          opening a scanned web address, your browser visits that site and its
          own privacy practices apply.
        </p>
      </section>
      <section>
        <h2>Hosting and third parties</h2>
        <p>
          Loading the site requests pages, scripts, fonts and sample designs
          from the web host. The host may receive normal connection information
          such as your IP address and requested path. This version of QRcrafto
          contains no advertising scripts or third-party analytics.
        </p>
      </section>
    </main>
  );
}
