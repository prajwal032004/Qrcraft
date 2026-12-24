import { useState } from "react";
export function Choice({
  label,
  value,
  options,
  change,
}: {
  label: string;
  value: string;
  options: string[];
  change: (s: string) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {options.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
}
export function Range({
  label,
  value,
  min,
  max,
  change,
  step = 1,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  change: (n: number) => void;
}) {
  return (
    <label>
      <span className="row">
        {label}
        <b>{value}</b>
      </span>
      <input
        type="range"
        {...{ min, max, value, step }}
        onChange={(e) => change(+e.target.value)}
      />
    </label>
  );
}
export function Check({
  label,
  value,
  change,
}: {
  label: string;
  value: boolean;
  change: (v: boolean) => void;
}) {
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => change(e.target.checked)}
      />
      {label}
    </label>
  );
}
export function Color({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: (s: string) => void;
}) {
  return (
    <label>
      {label}
      <div className="color">
        <input
          type="color"
          value={value}
          onChange={(e) => change(e.target.value)}
        />
        <input
          key={value}
          defaultValue={value}
          title="HEX, rgb() or hsl()"
          onBlur={(e) => {
            const v = e.target.value.trim();
            if (
              /^(#([a-f0-9]{3}|[a-f0-9]{6})|(rgb|hsl)\([0-9,.% ]+\))$/i.test(
                v,
              ) &&
              CSS.supports("color", v)
            ) {
              const c = document.createElement("canvas").getContext("2d")!;
              c.fillStyle = v;
              change(c.fillStyle);
            } else e.target.value = value;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
        />
      </div>
    </label>
  );
}
export function Tabs({
  items,
  value,
  change,
}: {
  items: string[];
  value: string;
  change: (s: string) => void;
}) {
  return (
    <div className="tabs">
      {items.map((t) => (
        <button key={t} aria-pressed={value === t} onClick={() => change(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}
