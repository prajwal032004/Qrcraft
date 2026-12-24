"use client";
import { GitHubLink } from "./github";
import { Navigation, MobileMenu } from "./navigation";
import { Artwork } from "./artwork";
import { useState, useEffect, useRef } from "react";
import { links, route, types } from "./data";
import { Menu, Search, FolderOpen, X, Trash2, ChevronDown } from "lucide-react";
import { entries, del } from "idb-keyval";
import { LazyMotion, m, MotionConfig } from "framer-motion";
const loadMotion = () => import("./features").then((lib) => lib.default);
export function Mark() {
  return (
    <svg
      viewBox="0 0 40 40"
      width="38"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.6"
    >
      <rect x="5" y="5" width="10" height="10" rx="2" />
      <rect x="25" y="5" width="10" height="10" rx="2" />
      <rect x="5" y="25" width="10" height="10" rx="2" />
      <path d="M23 21v8h7v8m5-16v6M21 35h4" />
    </svg>
  );
}
export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="pad stack">
        <div className="row">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Header() {
  const [modal, show] = useState(""),
    [q, search] = useState(""),
    [saved, list] = useState<[string, { url: string; name: string }][]>([]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        show("Search");
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (modal === "My designs")
      entries<string, { url: string; name: string }>().then(list);
  }, [modal]);
  const actions = [
    ...links,
    ["Barcode scanner", "/barcode-scanner/"],
    ...Object.entries(types).map(([id, t]) => [t[0], route(id)]),
  ];
  return (
    <>
      <header>
        <div className="wrap row">
          <a className="brand" href="/">
            <span className="brandIcon">
              <Mark />
            </span>
            <span>
              QR<span className="craft">crafto</span>
            </span>
          </a>
          <Navigation />
          <div className="flex items-center gap-1">
            <button
              className="icon desktop"
              title="Search (Ctrl K)"
              onClick={() => show("Search")}
            >
              <Search />
            </button>
            <GitHubLink />
            <button
              aria-label="My designs"
              className="btn saved"
              onClick={() => show("My designs")}
            >
              <FolderOpen />
              <span>My designs</span>
            </button>
            <button
              className="icon mobile"
              aria-label="Menu"
              onClick={() => show("Menu")}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      {modal && (
        <Modal title={modal} close={() => show("")}>
          {modal === "Menu" ? (
            <MobileMenu search={() => show("Search")} />
          ) : modal === "Search" ? (
            <>
              <input
                autoFocus
                placeholder="Find a tool or destination"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
              {actions
                .filter(([n]) => n.toLowerCase().includes(q.toLowerCase()))
                .map(([n, h]) => (
                  <a key={h} href={h}>
                    {n}
                  </a>
                ))}
            </>
          ) : saved.length ? (
            saved.map(([id, d]) => (
              <div key={id} className="row">
                <a href={d.url + "?project=" + id}>{d.name}</a>
                <button
                  title="Delete"
                  onClick={async () => {
                    await del(id);
                    list(saved.filter(([x]) => x !== id));
                  }}
                >
                  <Trash2 />
                </button>
              </div>
            ))
          ) : (
            <p>Save a design in the editor to see it on this device.</p>
          )}
        </Modal>
      )}
    </>
  );
}
export function Destinations({ all = false }: { all?: boolean }) {
  const [expanded, toggle] = useState(all);
  return (
    <div className="stack">
      <div className="row">
        <h2>Choose a QR type</h2>
        {!all && (
          <button
            className="accent flex gap-1 items-center"
            onClick={() => toggle(!expanded)}
          >
            {expanded ? "Show less" : "View all types"}{" "}
            <ChevronDown size={17} />
          </button>
        )}
      </div>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={loadMotion}>
          <m.div className="dest">
            {Object.entries(types)
              .slice(0, expanded ? undefined : 8)
              .map(([id, [label, Icon, color]]) => (
                <m.a
                  whileTap={{ scale: 0.98 }}
                  className="panel"
                  key={id}
                  href={route(id)}
                >
                  <span
                    style={{
                      background: id === "upi" ? "#ffffff" : color + "0c",
                      color,
                    }}
                  >
                    <Artwork id={id} />
                  </span>
                  {label}
                </m.a>
              ))}
          </m.div>
        </LazyMotion>
      </MotionConfig>
    </div>
  );
}
