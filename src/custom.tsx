import { FontPicker } from "./font-picker";
import { Design } from "./qr";
import { Color, Range } from "./controls";
import { family, systemFaces } from "./typefaces";
import { PencilRuler, PenTool } from "lucide-react";
type Props = { d: Design; edit: (p: Partial<Design>) => void };
export function Monogram({ d, edit }: Props) {
  const options = d.badge;
  function update(p: Partial<typeof options>) {
    const badge = { ...options, ...p };
    edit({ badge, logo: "badge" });
  }
  return (
    <div className="custom stack">
      <div className="row">
        <strong className="flex items-center gap-2">
          <PenTool size={17} />
          Custom badge
        </strong>
        <button className="accent" onClick={() => update({})}>
          Apply badge
        </button>
      </div>
      <div className="two">
        <label>
          Initials or symbol
          <input
            maxLength={3}
            value={options.text}
            onChange={(e) => update({ text: e.target.value })}
          />
        </label>
        <div
          className="badgeSample"
          style={{
            background: options.paper,
            color: options.ink,
            borderRadius: options.radius + "%",
          }}
        >
          <span
            style={{
              fontFamily: family(options.font),
              fontWeight: systemFaces.includes(options.font) ? 700 : 400,
              transform: "rotate(" + options.angle + "deg)",
              fontSize: options.text.length > 2 ? 19 : 26,
            }}
          >
            {options.text}
          </span>
        </div>
      </div>
      <FontPicker
        title="Badge font"
        value={options.font}
        file={options.file}
        sample={options.text}
        change={(font, file) => update({ font, file })}
      />
      <div className="two">
        <Color
          label="Lettering"
          value={options.ink}
          change={(ink) => update({ ink })}
        />
        <Color
          label="Badge color"
          value={options.paper}
          change={(paper) => update({ paper })}
        />
        <Range
          label="Corner radius"
          min={0}
          max={50}
          value={options.radius}
          change={(radius) => update({ radius })}
        />
        <Range
          label="Rotation"
          min={-45}
          max={45}
          value={options.angle}
          change={(angle) => update({ angle })}
        />
      </div>
    </div>
  );
}
export function PatternDesigner({ d, edit }: Props) {
  return (
    <div className="custom stack">
      <div className="row">
        <strong className="flex gap-2 items-center">
          <PencilRuler size={17} />
          Design a pattern
        </strong>
        <button className="accent" onClick={() => edit({ shape: 20 })}>
          Use custom
        </button>
      </div>
      <div className="row">
        <div className="paint">
          {Array.from(d.tiles, (c, i) => {
            const center = i % 5 > 0 && i % 5 < 4 && i > 4 && i < 20;
            return (
              <button
                key={i}
                disabled={center}
                aria-label={"Pixel " + (i + 1)}
                aria-pressed={c === "1"}
                onClick={() =>
                  edit({
                    shape: 20,
                    tiles:
                      d.tiles.slice(0, i) +
                      (c === "1" ? "0" : "1") +
                      d.tiles.slice(i + 1),
                  })
                }
              />
            );
          })}
        </div>
        <div className="stack grow basis-36">
          <p>
            Tap edge pixels to draw a repeating QR module. The center stays
            filled to help scanners read it.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Block", "Plus", "Steps"].map((name, i) => (
              <button
                key={name}
                className="btn"
                onClick={() =>
                  edit({
                    shape: 20,
                    tiles: [
                      "1".repeat(25),
                      "0111011111111111111101110",
                      "1110011110111110111100111",
                    ][i],
                  })
                }
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
