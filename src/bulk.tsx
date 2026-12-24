import { tips } from "./tips";
import { useState } from "react";
import { styledQR } from "./lettering";
import { Design, uri } from "./qr";
import { Bars, barcode } from "./bar";
import { output, download } from "./export";
import Papa from "papaparse";
export default function Bulk({ d, b }: { d: Design; b?: Bars }) {
  const [input, set] = useState(""),
    [rows, list] = useState<{ value: string; svg: string; error: string }[]>(
      [],
    ),
    [error, warn] = useState(""),
    [busy, run] = useState(false),
    [key, stamp] = useState("");
  const values = input.split(/\r?\n/).filter((x) => x.trim()),
    current = JSON.stringify([d, b, input]);
  async function generate() {
    run(true);
    stamp(current);
    warn("");
    list([]);
    for (const value of values) {
      let svg = "",
        error = "";
      try {
        svg = b ? await barcode(value, b) : await styledQR(value, d);
      } catch (e) {
        error = String(e);
      }
      list((prev) => [...prev, { value, svg, error }]);
      await new Promise((r) => setTimeout(r, 1));
    }
    run(false);
  }
  async function zip() {
    run(true);
    try {
      const Zip = (await import("jszip")).default,
        z = new Zip();
      rows.forEach(({ svg }, i) => {
        if (svg) z.file("code-" + (i + 1) + ".svg", svg);
      });
      download(await z.generateAsync({ type: "blob" }), "qrcrafto.zip");
    } catch (e) {
      warn(String(e));
    } finally {
      run(false);
    }
  }
  return (
    <div className="stack panel pad">
      <h2>Batch values</h2>
      <details>
        <summary className="accent">{tips.bulk[0]}</summary>
        <p>{tips.bulk[1]}</p>
      </details>
      <p>
        One raw value per line, up to 200. Import a single-column CSV without a
        header. Use complete UPI links for payments.
      </p>
      <input
        type="file"
        accept=".csv"
        disabled={busy}
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          if (f.size > 500000) return warn("CSV exceeds 500 KB");
          const r = Papa.parse<string[]>(await f.text(), {
            skipEmptyLines: true,
            delimiter: ",",
          });
          if (
            r.errors.length ||
            r.data.length > 200 ||
            r.data.some((row) => row.length !== 1 || /[\r\n]/.test(row[0]))
          )
            return warn("Invalid CSV. Check rows, quotes and columns.");
          set(r.data.flat().join("\n"));
          warn("");
        }}
      />
      <textarea
        rows={7}
        maxLength={500000}
        disabled={busy}
        value={input}
        onChange={(e) => set(e.target.value)}
        aria-label="Values"
      />
      <button
        className="btn primary"
        disabled={busy || !values.length || values.length > 200}
        onClick={generate}
      >
        Generate {values.length} codes
      </button>
      {error}
      <p role="status">
        {busy
          ? "Processing " + rows.length + " / " + values.length
          : key && current !== key
            ? "Settings changed. Generate again to refresh."
            : ""}
      </p>
      {current === key && rows.some((r) => r.svg) && (
        <button disabled={busy} className="btn" onClick={zip}>
          Download valid SVGs as ZIP
        </button>
      )}
      {current === key &&
        rows.map(({ svg, value, error }, i) => (
          <div key={i} className="row">
            <span className="truncate">
              {i + 1}. {value}
            </span>
            {svg ? (
              <>
                <img
                  width="90"
                  alt="Generated code"
                  loading="lazy"
                  src={uri(svg)}
                />
                <button
                  className="accent"
                  onClick={async () =>
                    download(
                      await output(svg, 1024, "svg"),
                      "code-" + (i + 1) + ".svg",
                    )
                  }
                >
                  SVG ↓
                </button>
              </>
            ) : (
              error
            )}
          </div>
        ))}
    </div>
  );
}
