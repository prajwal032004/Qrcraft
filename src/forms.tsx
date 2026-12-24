import { tips } from "./tips";
import { TypePicker } from "./artwork";
import { fields, Fields } from "./payload";
import { Bars, formats } from "./bar";
import { Check, Range, Choice, Color } from "./controls";
export function Content({
  id,
  form,
  update,
  choose,
}: {
  id: string;
  form: Fields;
  update: (v: Fields) => void;
  choose: (id: string) => void;
}) {
  const labels = fields(id);
  const extra = id === "mecard" ? labels.slice(3) : [];
  const count = extra.filter((label) =>
    form[label.slice(0, -1)]?.trim(),
  ).length;
  const renderField = (label: string) => {
    const k = label.replace("*", ""),
      v = form[k] || "",
      change = (s: string) => update({ ...form, [k]: s });
    if (k === "Password" && form.Security === "nopass") return null;
    if (k === "Hidden network")
      return (
        <Check
          key={k}
          label={k}
          value={!!v}
          change={(s) => change(s ? "yes" : "")}
        />
      );
    if (k === "Security")
      return (
        <Choice
          key={k}
          label={k}
          value={v}
          options={["WPA", "WEP", "nopass"]}
          change={change}
        />
      );
    return (
      <label
        key={k}
        className={
          id === "mecard" && ["Email", "Postal address", "Note"].includes(k)
            ? "col-span-full"
            : undefined
        }
      >
        {k}
        {label.endsWith("*") ? " (optional)" : ""}
        {["Note", "Text", "Description", "Message", "Payload"].includes(k) ? (
          <textarea
            value={v}
            maxLength={2950}
            rows={3}
            onChange={(e) => change(e.target.value)}
          />
        ) : (
          <input
            placeholder={
              k === "UPI ID"
                ? "name@bank"
                : k.startsWith("Amount")
                  ? "0.00"
                  : k.endsWith("URL")
                    ? "https://"
                    : ""
            }
            inputMode={k.startsWith("Amount") ? "decimal" : undefined}
            type={
              k === "Birthday"
                ? "date"
                : /^(Second )?phone$/i.test(k)
                  ? "tel"
                  : /^(Second )?email$/i.test(k)
                    ? "email"
                    : k === "Start" || k === "End"
                      ? "datetime-local"
                      : k === "Password"
                        ? "password"
                        : "text"
            }
            value={v}
            onChange={(e) => change(e.target.value)}
          />
        )}
      </label>
    );
  };
  return (
    <section className="panel pad stack">
      <div className="row">
        <h2>Destination</h2>
        <TypePicker id={id} choose={choose} />
      </div>
      <div className={fields(id).length > 1 ? "two" : "stack"}>
        {(extra.length ? labels.slice(0, 3) : labels).map(renderField)}
      </div>
      {extra.length > 0 && (
        <details className="contactExtras">
          <summary>
            More contact details{" "}
            {count > 0 && <span className="badge ready">{count} added</span>}
          </summary>
          <p>
            Only filled fields are shared. Anyone who scans this code can read
            them.
          </p>
          <div className="two">{extra.map(renderField)}</div>
          <p>
            Job title is saved in the note. Some contacts apps may skip the
            company or extra numbers.
          </p>
        </details>
      )}
      {id === "upi" && (
        <p>
          Amount in INR. Leave blank for the payer to enter. Verify the
          recipient and amount in your UPI app. This code only requests payment.
        </p>
      )}
      {tips[id] && (
        <details key={id}>
          <summary className="accent">{tips[id][0]}</summary>
          <p>{tips[id][1]}</p>
        </details>
      )}
    </section>
  );
}
export function BarForm({
  b,
  edit,
  value,
  change,
  bulk = false,
}: {
  b: Bars;
  edit: (p: Partial<Bars>) => void;
  value: string;
  change: (v: string) => void;
  bulk?: boolean;
}) {
  const slide = (label: string, k: keyof Bars, min: number, max: number) => (
    <Range
      {...{ label, min, max }}
      value={+b[k]}
      change={(v) => edit({ [k]: v })}
    />
  );
  return (
    <div className="panel pad stack">
      <h2>Barcode settings</h2>
      <label>
        Format
        <select value={b.bcid} onChange={(e) => edit({ bcid: e.target.value })}>
          {Object.entries(formats).map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {!bulk && (
        <label>
          Barcode value
          <input value={value} onChange={(e) => change(e.target.value)} />
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {["Retail", "Inventory", "Packaging", "General"].map((t, i) => (
          <button
            className="btn"
            key={t}
            onClick={() =>
              edit({
                width: [38, 60, 100, 50][i],
                labelHeight: [25, 30, 55, 28][i],
                height: [18, 14, 32, 16][i],
                padding: [8, 12, 16, 10][i],
              })
            }
          >
            {t}
          </button>
        ))}
      </div>
      <div className="two">
        {slide("Bar scale", "scale", 1, 8)}
        {slide("Bar height", "height", 5, 60)}
        {slide("Margin", "padding", 4, 40)}
        {slide("Text size", "textsize", 6, 30)}
        <Color
          label="Bars"
          value={b.barcolor}
          change={(barcolor) => edit({ barcolor })}
        />
        <Color
          label="Background"
          value={b.backgroundcolor}
          change={(backgroundcolor) => edit({ backgroundcolor })}
        />
        <Check
          label="Show text"
          value={b.includetext}
          change={(includetext) => edit({ includetext })}
        />
        <Check
          label="Transparent"
          value={b.transparent}
          change={(transparent) => edit({ transparent })}
        />
        <Choice
          label="Text alignment"
          value={b.textxalign}
          options={["left", "center", "right"]}
          change={(v) => edit({ textxalign: v as Bars["textxalign"] })}
        />
      </div>
      <small>
        Height and text controls depend on the symbology. Retail formats may
        calculate a missing check digit.
      </small>
      <div className="two">
        {slide("PDF width (mm)", "width", 20, 200)}
        {slide("PDF height (mm)", "labelHeight", 10, 200)}
      </div>
    </div>
  );
}
