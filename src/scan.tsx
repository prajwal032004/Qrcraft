import { useEffect, useRef, useState } from "react";
import {
  BrowserMultiFormatReader,
  BrowserQRCodeReader,
  IScannerControls,
} from "@zxing/browser";
import { Camera, Upload } from "lucide-react";
import { download } from "./export";
import { Tabs } from "./controls";
export async function read(canvas: HTMLCanvasElement, only = false) {
  const results = new Set<string>();
  const Detector = (window as any).BarcodeDetector;
  if (Detector)
    try {
      for (const hit of await new Detector(
        only ? { formats: ["qr_code"] } : undefined,
      ).detect(canvas))
        results.add(hit.rawValue);
    } catch {}
  if (!results.size)
    try {
      results.add(
        (only ? new BrowserQRCodeReader() : new BrowserMultiFormatReader())
          .decodeFromCanvas(canvas)
          .getText(),
      );
    } catch {
      const jsQR = (await import("jsqr")).default;
      const { width, height } = canvas,
        r = jsQR(
          canvas.getContext("2d")!.getImageData(0, 0, width, height).data,
          width,
          height,
        );
      if (r) results.add(r.data);
    }
  if (!results.size)
    throw Error("No readable code. Try a sharper image with clear margins.");
  return [...results];
}
export default function Scanner({ only }: { only: boolean }) {
  const [history, list] = useState<string[]>([]),
    [result, set] = useState<string[]>([]),
    [error, warn] = useState(""),
    [active, start] = useState(false),
    [cams, cameras] = useState<MediaDeviceInfo[]>([]),
    [device, choose] = useState(""),
    [torch, light] = useState(false),
    [on, toggle] = useState(false);
  const video = useRef<HTMLVideoElement>(null),
    ctrl = useRef<IScannerControls | null>(null);
  useEffect(() => {
    list(JSON.parse(localStorage.scans || "[]"));
  }, []);
  function found(items: string[]) {
    set(items);
    warn("");
    start(false);
    const all = [
      ...new Set([...items, ...JSON.parse(localStorage.scans || "[]")]),
    ].slice(0, 40);
    localStorage.scans = JSON.stringify(all);
    list(all);
  }
  useEffect(() => {
    if (!active) return;
    let closed = false;
    warn("");
    if (!navigator.mediaDevices?.getUserMedia) {
      warn("Camera requires HTTPS or localhost and a supported browser.");
      start(false);
      return;
    }
    const reader = only
      ? new BrowserQRCodeReader()
      : new BrowserMultiFormatReader();
    reader
      .decodeFromVideoDevice(device || undefined, video.current!, (r) => {
        if (!closed && r) found([r.getText()]);
      })
      .then(async (c) => {
        if (closed) {
          c.stop();
          return;
        }
        ctrl.current = c;
        light(!!c.switchTorch);
        cameras(await BrowserMultiFormatReader.listVideoInputDevices());
      })
      .catch((e) => {
        if (!closed) {
          warn(
            e.name === "NotAllowedError"
              ? "Camera permission denied. Allow access or upload an image."
              : "Camera unavailable. Check your camera or try an image.",
          );
          start(false);
        }
      });
    return () => {
      closed = true;
      ctrl.current?.stop();
      ctrl.current = null;
      light(false);
      toggle(false);
    };
  }, [active, device, only]);
  async function upload(file?: File) {
    if (!file) return;
    start(false);
    set([]);
    warn("Reading image…");
    try {
      if (file.size > 20e6 || !file.type.startsWith("image/"))
        throw Error("Choose an image under 20 MB");
      const img = await createImageBitmap(file),
        canvas = document.createElement("canvas"),
        s = Math.min(1, 3000 / Math.max(img.width, img.height));
      canvas.width = img.width * s;
      canvas.height = img.height * s;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.close();
      found(await read(canvas, only));
    } catch (e) {
      warn(String(e));
    }
  }
  return (
    <main className="sub">
      <div className="wrap work stack">
        <h1>Code scanner</h1>
        <Tabs
          items={["QR only", "Barcodes & QR"]}
          value={only ? "QR only" : "Barcodes & QR"}
          change={(v) =>
            location.assign(
              v === "QR only" ? "/qr-scanner/" : "/barcode-scanner/",
            )
          }
        />
        <div className="two columns">
          <div className="panel pad stack">
            <button className="btn primary" onClick={() => start(!active)}>
              <Camera />
              {active ? "Stop camera" : "Start camera"}
            </button>
            <video muted autoPlay playsInline hidden={!active} ref={video} />
            {active && (
              <>
                <select
                  aria-label="Camera"
                  value={device}
                  onChange={(e) => choose(e.target.value)}
                >
                  <option value="">Default camera</option>
                  {cams.map((c) => (
                    <option key={c.deviceId} value={c.deviceId}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {torch && (
                  <button
                    onClick={async () => {
                      try {
                        await ctrl.current?.switchTorch?.(!on);
                        toggle(!on);
                      } catch {
                        warn("Torch unavailable");
                      }
                    }}
                  >
                    Turn torch {on ? "off" : "on"}
                  </button>
                )}
              </>
            )}
            <label
              className="drop"
              onDrop={(e) => {
                e.preventDefault();
                upload(e.dataTransfer.files[0]);
              }}
              onDragOver={(e) => e.preventDefault()}
            >
              <Upload /> Drop an image or select a file
              <input
                type="file"
                accept="image/*"
                onChange={(e) => upload(e.target.files?.[0])}
              />
            </label>
            <p role="status">
              {error || "For reliable results, show one code at a time."}
            </p>
          </div>
          <div className="panel pad stack">
            <h2>Scan results</h2>
            {!result.length && <p>Decoded content will appear here.</p>}
            {result.map((s, i) => (
              <div className="stack" key={i}>
                <pre>{s}</pre>
                <div className="flex gap-2 flex-wrap">
                  <button
                    className="btn"
                    onClick={() =>
                      navigator.clipboard.writeText(s).then(
                        () => warn("Copied"),
                        () => warn("Clipboard unavailable"),
                      )
                    }
                  >
                    Copy
                  </button>
                  <button
                    className="btn"
                    onClick={() => download(new Blob([s]), "scan.txt")}
                  >
                    Download
                  </button>
                  {/^https?:\/\/\S+$/i.test(s) && (
                    <button
                      className="btn"
                      onClick={() => {
                        if (confirm("Leave QRCraft and open " + s + "?"))
                          window.open(s, "_blank", "noopener,noreferrer");
                      }}
                    >
                      Open link
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div className="row">
              <strong>Local history</strong>
              <button
                className="accent"
                onClick={() => {
                  localStorage.removeItem("scans");
                  list([]);
                  set([]);
                }}
              >
                Clear history
              </button>
            </div>
            {history.map((s) => (
              <button
                className="truncate text-left"
                key={s}
                onClick={() => set([s])}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
