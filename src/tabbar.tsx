"use client";
import { usePathname } from "next/navigation";
import { Barcode, House, LayoutGrid, QrCode, ScanLine } from "lucide-react";
const tabs = [
  { label: "Home", href: "/", icon: House, on: /^\/$/ },
  {
    label: "Barcode",
    href: "/barcode-generator/",
    icon: Barcode,
    on: /^\/barcode-generator/,
  },
  { label: "Create", href: "/qr-generator/", icon: QrCode, on: /^\/qr-gen/ },
  { label: "Scan", href: "/qr-scanner/", icon: ScanLine, on: /scanner/ },
  {
    label: "Templates",
    href: "/templates/",
    icon: LayoutGrid,
    on: /^\/templates/,
  },
];
// Phones only. Wider screens use the header navigation.
export function TabBar() {
  const path = usePathname();
  return (
    <nav className="tabbar" aria-label="Quick actions">
      {tabs.map(({ label, href, icon: Icon, on }) => (
        <a
          key={href}
          href={href}
          className={label === "Create" ? "tabMain" : undefined}
          aria-current={on.test(path) ? "page" : undefined}
        >
          <i>
            <Icon size={22} aria-hidden="true" />
          </i>
          {label}
        </a>
      ))}
    </nav>
  );
}
