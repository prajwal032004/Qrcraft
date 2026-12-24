import { guides } from "./guides";
import { ArrowUpRight, ArrowRight } from "lucide-react";
export function Reading({
  limit = 6,
  skip = "",
}: {
  limit?: number;
  skip?: string;
}) {
  return (
    <section className="wrap blockspace stack reading">
      <div className="row">
        <h2>{skip ? "Keep reading" : "Practical guides"}</h2>
        {limit < 6 && (
          <a className="accent" href="/guides/">
            All guides →
          </a>
        )}
      </div>
      <div className="three">
        {Object.entries(guides)
          .filter(([slug]) => slug !== skip)
          .slice(0, limit)
          .map(([slug, g]) => (
            <a
              key={slug}
              className="panel pad stack"
              href={"/guides/" + slug + "/"}
            >
              <div className="row accent">
                {g.topic}
                <ArrowUpRight size={18} />
              </div>
              <h3>{g.title}</h3>
              <p>{g.intro}</p>
            </a>
          ))}
      </div>
    </section>
  );
}
export function Guide({ slug }: { slug: string }) {
  const g = guides[slug];
  return (
    <main>
      <section className="sub">
        <div className="wrap guideHero">
          <div className="stack">
            <a className="accent" href="/guides/">
              ← Guides &nbsp; / &nbsp; {g.topic}
            </a>
            <h1>{g.title}</h1>
            <p>{g.intro}</p>
            <a className="btn primary" href={g.tool}>
              {g.cta}
              <ArrowRight />
            </a>
          </div>
          <img
            src={"/samples/" + g.sample + ".svg"}
            width="210"
            height="232"
            alt="Example QR design encoding QRcrafto"
          />
        </div>
      </section>
      <article className="prose">
        {g.sections.map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
        <a className="btn primary" href={g.tool}>
          {g.cta}
          <ArrowRight />
        </a>
      </article>
      <Reading skip={slug} limit={3} />
    </main>
  );
}
export function ToolTip({ mode, id }: { mode: string; id: string }) {
  const key = mode.includes("scanner")
    ? "troubleshoot-scans"
    : mode.includes("barcode")
      ? "barcode-labels"
      : id === "upi" || id === "payment"
        ? "upi-amount"
        : id === "wifi"
          ? "wifi-guest-card"
          : mode === "templates"
            ? "logo-and-patterns"
            : "print-a-qr-code";
  const g = guides[key];
  return (
    <section className="wrap blockspace stack helper">
      <div className="row">
        <h2>{g.title}</h2>
        <a className="accent" href={"/guides/" + key + "/"}>
          Read guide →
        </a>
      </div>
      <div className="two">
        {g.sections.slice(0, 2).map(([heading, body]) => (
          <div key={heading}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
