"use client";
import dynamic from "next/dynamic";
import { useState, useEffect, useMemo } from "react";
import { Undo2, Redo2, RotateCcw, Save } from "lucide-react";
import { get, set } from "idb-keyval";
import { route, types } from "./data";
import { styledQR } from "./lettering";
import { templates, base, Design } from "./qr";
import { barBase, barcode, Bars } from "./bar";
import { payload, defaults } from "./payload";
import { Content, BarForm } from "./forms";
import { Preview } from "./preview";
import { Tabs } from "./controls";
const loading = () => (
  <div className="panel pad animate-pulse">Loading studio…</div>
);
const Editor = dynamic(() => import("./editor"), { loading }),
  Gallery = dynamic(() => import("./editor").then((m) => m.Gallery), {
    loading,
  }),
  Scanner = dynamic(() => import("./scan"), { loading, ssr: false }),
  Bulk = dynamic(() => import("./bulk"), { loading });
export default function Studio({
  mode,
  initial,
  specific,
}: {
  mode: string;
  initial: string;
  specific: boolean;
}) {
  if (mode.includes("scanner"))
    return (
      <main className="sub">
        <div className="wrap work stack">
          <h1>
            {mode === "qr-scanner"
              ? "QR code scanner"
              : "Barcode and QR scanner"}
          </h1>
          <Scanner only={mode === "qr-scanner"} />
        </div>
      </main>
    );
  if (mode === "templates")
    return (
      <main className="sub">
        <div className="wrap work stack">
          <h1>Design templates</h1>
          <Gallery />
        </div>
      </main>
    );
  return <Workspace specific={specific} mode={mode} initial={initial} />;
}
function Workspace({
  mode,
  initial,
  specific,
}: {
  mode: string;
  initial: string;
  specific: boolean;
}) {
  const bulk = mode === "bulk",
    [bar, switchBar] = useState(mode === "barcode-generator"),
    [id, select] = useState(initial),
    [form, update] = useState(defaults(initial)),
    [value, change] = useState("QRcrafto-01"),
    [history, record] = useState([{ d: base, b: barBase }]),
    [index, go] = useState(0),
    [toast, notify] = useState(""),
    [result, render] = useState({ svg: "", error: "", content: "", key: "" });
  const { d, b } = history[index];
  function commit(next: { d: Design; b: Bars }) {
    const list = [...history.slice(0, index + 1), next].slice(-60);
    record(list);
    go(list.length - 1);
  }
  function edit(p: Partial<Design>) {
    commit({ d: { ...d, ...p }, b });
  }
  function bars(p: Partial<Bars>) {
    commit({ d, b: { ...b, ...p } });
  }
  function choose(key: string) {
    if (key === id) return;
    select(key);
    update(defaults(key));
    window.history.replaceState({}, "", route(key));
  }
  useEffect(() => {
    const params = new URLSearchParams(location.search),
      project = params.get("project"),
      n = params.get("template"),
      s = params.get("shape");
    if (project)
      get(project).then((p) => {
        if (p) {
          record([
            {
              d: { ...base, ...p.d, badge: { ...base.badge, ...p.d.badge } },
              b: p.b,
            },
          ]);
          update(p.form);
          select(p.id);
          change(p.value);
          switchBar(p.bar);
        } else notify("Project unavailable");
      });
    else if (params.get("lettering") === "studio")
      edit({
        frame: 0,
        stickerFont: "studio-geometric",
        uppercase: false,
        label: "Scan me",
        size: 8,
        fg: "#381980",
        end: "#7539de",
        mode: "Linear",
        shape: 1,
      });
    else if (n && templates[+n]) edit(templates[+n].design);
    else if (s && /^[0-9]$/.test(s)) edit({ shape: +s });
  }, []);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => notify(""), 3600);
      return () => clearTimeout(t);
    }
  }, [toast]);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "z" &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        )
      ) {
        e.preventDefault();
        go((i) =>
          Math.max(0, Math.min(history.length - 1, i + (e.shiftKey ? 1 : -1))),
        );
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [history]);
  const key = useMemo(
    () => JSON.stringify([form, id, value, d, b, bar]),
    [form, id, value, d, b, bar],
  );
  useEffect(() => {
    if (bulk) return;
    let live = true;
    const t = setTimeout(async () => {
      try {
        const content = bar ? value : payload(id, form),
          svg = bar ? await barcode(value, b) : await styledQR(content, d);
        if (live) render({ svg, content, error: "", key });
      } catch (e) {
        if (live)
          render({
            svg: "",
            content: "",
            error: e instanceof Error ? e.message : String(e),
            key,
          });
      }
    }, 45);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [key]);
  async function save() {
    const name = prompt(
      "Project name · content including passwords is stored locally on this device",
      bar ? "Barcode" : id + " QR",
    );
    if (name?.trim())
      try {
        await set(crypto.randomUUID(), {
          name,
          d,
          b,
          id,
          form,
          value,
          bar,
          url: bar ? "/barcode-generator/" : route(id),
        });
        notify("Saved to My designs");
      } catch {
        notify("Local storage unavailable");
      }
  }
  return (
    <main className="sub">
      <div className="wrap work stack">
        <div className="row">
          <h1>
            {bulk
              ? "Bulk creation"
              : bar
                ? "Barcode generator"
                : specific || id !== "website"
                  ? (id === "upi" ? "UPI" : types[id][0]) + " QR code generator"
                  : "QR code generator"}
          </h1>
          <div className="flex items-center gap-1">
            <button
              className="icon"
              title="Undo design (Ctrl Z)"
              disabled={!index}
              onClick={() => go(index - 1)}
            >
              <Undo2 />
            </button>
            <button
              className="icon"
              title="Redo design"
              disabled={index === history.length - 1}
              onClick={() => go(index + 1)}
            >
              <Redo2 />
            </button>
            <button
              className="icon"
              title="Reset design"
              onClick={() => commit({ d: base, b: barBase })}
            >
              <RotateCcw />
            </button>
            {!bulk && (
              <button className="btn" onClick={save}>
                <Save />
                Save design
              </button>
            )}
          </div>
        </div>
        {bulk && (
          <Tabs
            items={["QR Code", "Barcode"]}
            value={bar ? "Barcode" : "QR Code"}
            change={(s) => switchBar(s === "Barcode")}
          />
        )}
        <div className="layout">
          <div className="stack">
            {bar ? (
              <BarForm {...{ b, edit: bars, value, change, bulk }} />
            ) : (
              <>
                {!bulk && <Content {...{ id, form, update, choose }} />}
                <Editor
                  image={result.svg}
                  key={id}
                  upi={id === "upi"}
                  {...{ d, edit }}
                />
              </>
            )}
          </div>
          {bulk ? (
            <Bulk d={d} b={bar ? b : undefined} />
          ) : (
            <Preview
              d={d}
              b={bar ? b : undefined}
              svg={result.key === key ? result.svg : ""}
              value={result.content}
              error={result.key === key ? result.error : ""}
              notify={notify}
            />
          )}
        </div>
        {toast && (
          <div className="toast" role="status">
            {toast}
          </div>
        )}
      </div>
    </main>
  );
}
