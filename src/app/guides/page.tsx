import { Reading } from "../../reading";
import { pageMeta, Schema } from "../../seo";
export const metadata = pageMeta("/guides/");
export default function Page() {
  return (
    <main>
      <Schema path="/guides/" />
      <section className="sub">
        <div className="wrap blockspace">
          <h1>From screen to scanner</h1>
          <p className="lead">
            Step-by-step help for designing, printing and testing codes in
            everyday use.
          </p>
        </div>
      </section>
      <Reading />
    </main>
  );
}
