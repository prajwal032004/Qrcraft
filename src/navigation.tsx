import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Barcode,
  BookOpen,
  ChevronDown,
  Files,
  IndianRupee,
  LayoutGrid,
  QrCode,
  ScanBarcode,
  ScanLine,
  Search,
  ArrowUpRight,
} from "lucide-react";
const tools = [
  {
    label: "QR generator",
    icon: QrCode,
    href: "/qr-generator/",
    info: "Links, Wi-Fi, contacts and more",
  },
  {
    label: "UPI payment",
    icon: IndianRupee,
    href: "/qr-generator/upi/",
    info: "Payment QR with an INR amount",
  },
  {
    label: "Barcode generator",
    icon: Barcode,
    href: "/barcode-generator/",
    info: "Retail, inventory and product labels",
  },
  {
    label: "QR scanner",
    icon: ScanLine,
    href: "/qr-scanner/",
    info: "Use a camera or an image",
  },
  {
    label: "Barcode scanner",
    icon: ScanBarcode,
    href: "/barcode-scanner/",
    info: "Read 1D and 2D codes",
  },
  {
    label: "Bulk create",
    icon: Files,
    href: "/bulk/",
    info: "Generate multiple codes from CSV",
  },
  {
    label: "Templates",
    icon: LayoutGrid,
    href: "/templates/",
    info: "Browse the design collection",
  },
];
function Items({ start, end }: { start: number; end: number }) {
  return (
    <>
      {tools.slice(start, end).map(({ label, href, icon: Icon, info }) => (
        <a key={href} href={href} className="menuItem">
          <i>
            <Icon size={20} />
          </i>
          <span>
            {label}
            <small>{info}</small>
          </span>
          <ArrowUpRight size={16} />
        </a>
      ))}
    </>
  );
}
export function MobileMenu({ search }: { search: () => void }) {
  return (
    <div className="menuItems">
      <button className="btn w-full" onClick={search}>
        <Search />
        Search all destinations
      </button>
      <Items start={0} end={7} />
      <a className="menuItem" href="/guides/">
        <i>
          <BookOpen size={20} />
        </i>
        <span>
          Practical guides
          <small>Print, test and pick the right code</small>
        </span>
      </a>
    </div>
  );
}
export function Navigation() {
  const path = usePathname(),
    [active, set] = useState(""),
    nav = useRef<HTMLElement>(null);
  useEffect(() => {
    function dismiss(e: Event) {
      if (!nav.current?.contains(e.target as Node)) set("");
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        nav.current
          ?.querySelector<HTMLButtonElement>("[aria-expanded=true]")
          ?.focus();
        set("");
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <nav aria-label="Main" ref={nav}>
      {["Generators", "Scanner", "Bulk create", "Templates"].map((label, i) => {
        const Icon = [QrCode, ScanLine, Files, LayoutGrid][i],
          current = path.includes(
            ["generator", "scanner", "/bulk", "/templates"][i],
          ),
          content = (
            <>
              <Icon size={17} />
              {label}
            </>
          );
        return i > 1 ? (
          <a
            key={label}
            href={tools[i + 3].href}
            aria-current={current ? "page" : undefined}
            className="navLink"
            onFocus={() => set("")}
          >
            {content}
          </a>
        ) : (
          <div key={label} className="relative">
            <button
              className="navLink"
              aria-current={current ? "page" : undefined}
              aria-expanded={active === label}
              onClick={() => set(active === label ? "" : label)}
            >
              {content}
              <ChevronDown size={14} />
            </button>
            {active === label && (
              <div className="menuItems panel">
                <Items start={i ? 3 : 0} end={i ? 5 : 3} />
              </div>
            )}
          </div>
        );
      })}
      <a
        className="navLink"
        href="/guides/"
        aria-current={path.includes("/guides") ? "page" : undefined}
      >
        Guides
      </a>
    </nav>
  );
}
