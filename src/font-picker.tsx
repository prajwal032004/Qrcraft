import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  PenTool,
  Upload,
  Search,
} from "lucide-react";
import { displayName, faces, family, systemFaces } from "./typefaces";
import { openFont } from "./lettering";

const imports = new Map<string, File>();
const loaded = new Map<string, Promise<FontFace>>();
function register(id: string, file: File) {
  const previous = loaded.get(id);
  if (previous) return previous;
  const load = file
    .arrayBuffer()
    .then((data) => new FontFace(family(id), data).load())
    .then((face) => {
      document.fonts.add(face);
      imports.set(id, file);
      return face;
    });
  loaded.set(id, load);
  load.catch(() => loaded.delete(id));
  return load;
}
const rules = faces
  .map(
    (f) =>
      "@font-face{font-family:" +
      family(f.id) +
      ';src:url("' +
      f.url +
      '");font-style:normal;font-weight:400;font-display:swap}',
  )
  .join("");
const preview = (id: string) => ({
  fontFamily: family(id),
  fontWeight: systemFaces.includes(id) ? 700 : 400,
});
const filters = [
  "All",
  "Handwriting",
  "Sans",
  "Serif",
  "Display",
  "Mono",
  "System",
  "Imported",
];
type Props = {
  title: string;
  value: string;
  file?: File;
  sample: string;
  change: (id: string, file?: File) => void;
};
export function FontPicker({ title, value, file, sample, change }: Props) {
  const [open, expand] = useState(false),
    [filter, choose] = useState("All"),
    [query, search] = useState(""),
    [message, report] = useState(""),
    [busy, setBusy] = useState(false),
    [uploaded, list] = useState(() => Array.from(imports));
  const input = useRef<HTMLInputElement>(null),
    grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (file)
      register(value, file)
        .then(() => list(Array.from(imports)))
        .catch(() => report("Reimport your custom font to preview it."));
  }, [value, file]);
  useEffect(() => {
    grid.current?.scrollTo(0, 0);
  }, [filter, query]);
  const catalog = [
    ...uploaded.map(([id, f]) => ({
      id,
      name: displayName(id, f),
      category: "Imported",
      file: f,
    })),
    ...faces.map((f) => ({ ...f, file: undefined })),
    ...systemFaces.map((id) => ({
      id,
      name: id,
      category: "System",
      file: undefined,
    })),
  ];
  const visible = catalog.filter(
    (face) =>
      (filter === "All" || face.category === filter) &&
      face.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const example = sample.trim() || "Aa";
  async function upload(f?: File) {
    if (!f) return;
    if (
      f.size > 5 * 1024 * 1024 ||
      !f.size ||
      !/[.](ttf|otf|woff2?)$/i.test(f.name)
    ) {
      report("Choose a TTF, OTF, WOFF or WOFF2 font up to 5 MB.");
      return;
    }
    setBusy(true);
    report("Checking font…");
    try {
      const id = "local-" + crypto.randomUUID();
      const font = await openFont(id, f);
      await register(id, f);
      list(Array.from(imports));
      choose("Imported");
      search("");
      expand(true);
      const supported = font.layout(example).glyphs.every((g) => g.id !== 0);
      change(id, f);
      report(
        supported
          ? "Font applied. Save the design to keep this font on this device."
          : "Imported. Some characters are missing. Change the text or font.",
      );
    } catch {
      report(
        "Unable to open this font. Try exporting a fresh TTF from Font Studio.",
      );
    } finally {
      setBusy(false);
    }
  }
  function select(id: string, local?: File) {
    report("");
    change(id, local);
  }
  return (
    <div className="fontPicker">
      <style>{rules}</style>
      <div className="row">
        <strong>{title}</strong>
        <button
          type="button"
          className="accent pickUpload"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          <Upload size={15} />
          Import font
        </button>
      </div>
      <input
        hidden
        ref={input}
        type="file"
        accept=".ttf,.otf,.woff,.woff2"
        aria-label={"Import " + title.toLowerCase()}
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          upload(f);
        }}
      />
      <button
        className="fontTrigger"
        aria-label={title + ": " + displayName(value, file)}
        aria-expanded={open}
        onClick={() => expand(!open)}
      >
        <span style={preview(value)}>{example}</span>
        <small>{displayName(value, file)}</small>
        <ChevronDown size={16} />
      </button>
      {!open && (
        <div className="quickFonts">
          {[faces[0], faces[2], faces[1]].map((f) => (
            <button
              key={f.id}
              title={f.name}
              aria-pressed={value === f.id}
              style={preview(f.id)}
              onClick={() => select(f.id)}
            >
              {f.id === "studio-geometric" ? "Studio" : f.name.split(" ")[0]}
            </button>
          ))}
          <button className="accent" onClick={() => expand(true)}>
            All fonts
          </button>
        </div>
      )}
      {message && <p role="status">{message}</p>}
      {open && (filter === "System" || systemFaces.includes(value)) && (
        <small>
          System fonts depend on the device. Pick a bundled or imported font for
          consistent SVG lettering.
        </small>
      )}
      {open && (
        <>
          <div className="findFont">
            <Search size={16} />
            <input
              type="search"
              aria-label="Search fonts"
              placeholder="Search fonts"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </div>
          <div className="filters fontFilters">
            {filters
              .filter((f) => f !== "Imported" || uploaded.length)
              .map((f) => (
                <button
                  key={f}
                  aria-pressed={filter === f}
                  onClick={() => choose(f)}
                >
                  {f}
                </button>
              ))}
          </div>
          <div className="fontGrid scroll" ref={grid}>
            {visible.map((f) => (
              <button
                className="fontTile"
                aria-label={f.name}
                title={f.name}
                key={f.id}
                aria-pressed={f.id === value}
                onClick={() => select(f.id, f.file)}
              >
                <span
                  style={{
                    ...preview(f.id),
                    fontSize:
                      example.length > 15 ? 14 : example.length > 9 ? 17 : 22,
                  }}
                >
                  {example}
                </span>
                <small>{f.name}</small>
                {value === f.id && <Check size={15} />}
              </button>
            ))}
            {!visible.length && <p>No matching fonts. Try another category.</p>}
          </div>
        </>
      )}
      <div
        className="fontStudio"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (!busy) upload(e.dataTransfer.files[0]);
        }}
      >
        <PenTool size={18} />
        <div>
          <a
            href="https://fontstudio-website.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Make your own font in Font Studio <ArrowUpRight size={16} />
          </a>
          <p>
            Turn your handwriting into a font. Export it, then{" "}
            <button disabled={busy} onClick={() => input.current?.click()}>
              import it here
            </button>{" "}
            or drop it on this panel.
          </p>
          {open && (
            <small>
              TTF, OTF, WOFF or WOFF2 · Up to 5 MB · Processed locally
            </small>
          )}
        </div>
      </div>
    </div>
  );
}
