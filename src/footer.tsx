import { ArrowUpRight } from "lucide-react";
import { GitHubLink } from "./github";
import { Mark } from "./ui";
import { route, types } from "./data";
import { products, studio } from "./credits";
const tools = [
  ["QR code generator", "/qr-generator/"],
  ["Barcode generator", "/barcode-generator/"],
  ["QR scanner", "/qr-scanner/"],
  ["Barcode scanner", "/barcode-scanner/"],
  ["Bulk create", "/bulk/"],
  ["Design templates", "/templates/"],
];
export function Footer() {
  return (
    <footer>
      <div className="wrap footGrid">
        <div className="footBrand">
          <a href="/" className="brand">
            <span className="brandIcon">
              <Mark />
            </span>
            <span>
              QR<span className="craft">crafto</span>
            </span>
          </a>
          <p className="hand footNote">Create. Customize. Scan. Export.</p>
        </div>
        <nav aria-label="Tools">
          <h2>Tools</h2>
          {tools.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <nav aria-label="QR code types" className="footTypes">
          <h2>QR code types</h2>
          <div>
            {Object.entries(types).map(([id, [label]]) => (
              <a key={id} href={route(id)}>
                {label}
              </a>
            ))}
          </div>
        </nav>
        <nav aria-label="Project">
          <h2>Project</h2>
          <a href="/guides/">Guides</a>
          <a href="/about/">About QRcrafto</a>
          <a href="/privacy/">Privacy</a>
          <GitHubLink compact />
        </nav>
      </div>
      <nav className="wrap footMore" aria-label={"More from the " + studio.name}>
        <h2>More from the {studio.name}</h2>
        {products.map(({ name, host }) => (
          <a
            key={name}
            href={"https://" + host + "/"}
            target="_blank"
            rel="noopener"
          >
            {name}
          </a>
        ))}
      </nav>
      <div className="wrap footEnd">
        <span>© {new Date().getFullYear()} QRcrafto</span>
        <span className="credit">
          Designed and built by{" "}
          <a
            href={studio.url}
            target="_blank"
            rel="noopener"
            aria-label={studio.name + " (opens in a new tab)"}
          >
            {studio.name}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </span>
      </div>
    </footer>
  );
}
