import { useState } from "react";
import {
  Copy,
  Download,
  ScanLine,
  QrCode,
  Barcode,
  ZoomIn,
  ZoomOut,
  Columns2,
  Contrast,
} from "lucide-react";
import { output, raster, download } from "./export";
import { Design, base, qr, uri } from "./qr";
import { Bars } from "./bar";
import { Choice } from "./controls";
export function Preview({
  svg,
  error,
  d,
  b,
  value,
  notify,
}: {
  svg: string;
  error: string;
  d: Design;
  b?: Bars;
  value: string;
  notify: (s: string) => void;
}) {
  const [zoom, set] = useState(1),
    [compare, toggle] = useState(false),
    [gray, bg] = useState(false),
    [ext, format] = useState("png"),
    [width, size] = useState("1024"),
    [custom, px] = useState(1200),
    [name, file] = useState("qrcrafto"),
    [test, status] = useState(["", ""]);
  const w = width === "Custom" ? custom : +width;
  async function action(task: string) {
    try {
      if (task === "scan") {
        const { read } = await import("./scan");
        const decoded = await read(await raster(svg, w, true), !b);
        status([
          svg,
          decoded.includes(value)
            ? "Scan verified · content matches"
            : "Decoded: " + decoded.join(" "),
        ]);
      } else if (task === "copy") {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": output(svg, w, "png") }),
        ]);
        notify("Image copied");
      } else {
        if (!name.trim() || /[\\/:*?"<>|]/.test(name))
          throw Error("Check filename");
        download(
          await output(
            svg,
            ext === "svg" ? 1024 : w,
            ext,
            b?.width,
            b?.labelHeight,
          ),
          name + "." + ext,
        );
      }
    } catch (e) {
      if (task === "scan")
        status([
          svg,
          "Scan failed. Try a simpler design or test with another reader.",
        ]);
      else notify(String(e));
    }
  }
  const clean =
    compare && !b && svg
      ? qr(value, { ...base, level: d.logo ? "H" : d.level })
      : svg;
  return (
    <aside className="panel pad stack preview">
      <div className="row">
        <h2>Live preview</h2>
        <span className={"badge " + (svg ? "ready" : "")}>
          {error ? "Check input" : svg ? "Ready" : "Generating…"}
        </span>
      </div>
      <div
        className={
          "stage " + (gray ? "gray" : "") + (!clean ? " emptyStage" : "")
        }
      >
        <div style={{ width: zoom * 100 + "%" }}>
          {clean ? (
            <img
              alt="Generated code"
              style={{ maxHeight: 340 * zoom }}
              src={uri(clean)}
            />
          ) : (
            <div className="previewMessage">
              <span>{b ? <Barcode /> : <QrCode />}</span>
              <p role="status">{error || "Generating…"}</p>
            </div>
          )}
        </div>
      </div>
      <div className="row">
        <div className="flex items-center">
          <button
            className="icon"
            title="Zoom out"
            onClick={() => set(Math.max(0.5, zoom - 0.25))}
          >
            <ZoomOut />
          </button>
          {zoom * 100}%
          <button
            className="icon"
            title="Zoom in"
            onClick={() => set(Math.min(3, zoom + 0.25))}
          >
            <ZoomIn />
          </button>
          <button
            className="icon"
            title="Preview background"
            onClick={() => bg(!gray)}
          >
            <Contrast />
          </button>
          {!b && (
            <button
              className="icon"
              aria-pressed={compare}
              title="Compare original"
              onClick={() => toggle(!compare)}
            >
              <Columns2 />
            </button>
          )}
        </div>
        <button className="btn" disabled={!svg} onClick={() => action("scan")}>
          <ScanLine />
          Scan test
        </button>
      </div>
      {compare && !b && (
        <small>Showing original. Downloads use your edited design.</small>
      )}
      {!b &&
        (d.logo ||
          d.transparent ||
          d.shape > 2 ||
          d.eye > 2 ||
          d.mode !== "Solid" ||
          d.bg !== "#ffffff" ||
          d.fg !== base.fg ||
          d.eyeColor ||
          d.fill) && (
          <p className="notice">
            {d.logo && d.logoSize + 2 * d.padding > 21
              ? "Large logo may obscure important modules. "
              : ""}
            Check contrast and scan before printing.
          </p>
        )}
      {test[0] === svg && test[1] && <strong role="status">{test[1]}</strong>}
      <div className="two">
        <Choice
          label="Format"
          options={["PNG", "SVG", "JPEG", "WebP", "PDF"]}
          value={ext === "webp" ? "WebP" : ext.toUpperCase()}
          change={(v) => format(v.toLowerCase())}
        />
        {ext !== "svg" && (
          <Choice
            label="Width (px)"
            value={width}
            options={["512", "1024", "2048", "4096", "Custom"]}
            change={size}
          />
        )}
      </div>
      {width === "Custom" && ext !== "svg" && (
        <label>
          Width in pixels
          <input
            type="number"
            min={128}
            max={6000}
            value={custom}
            onChange={(e) => px(+e.target.value)}
          />
        </label>
      )}
      <label>
        File name
        <input value={name} onChange={(e) => file(e.target.value)} />
      </label>
      <div className="flex gap-2">
        <button
          className="btn primary grow"
          disabled={!svg}
          onClick={() => action("download")}
        >
          <Download />
          Download {ext.toUpperCase()}
        </button>
        <button
          className="btn"
          disabled={!svg}
          title="Copy image"
          onClick={() => action("copy")}
        >
          <Copy />
        </button>
      </div>
      {svg && (
        <details>
          <summary>Encoded content</summary>
          <pre>{value}</pre>
        </details>
      )}
    </aside>
  );
}
