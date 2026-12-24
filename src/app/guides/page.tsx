import { Reading } from "../../reading";
export const metadata = {
  title: "QR code and barcode guides | QRCraft",
  description:
    "Learn to print QR codes, add logos, set UPI amounts, share Wi-Fi and troubleshoot scans with worked examples.",
};
export default function Page() {
  return (
    <main>
      <section className="sub">
        <div className="wrap blockspace">
          <h1>From screen to scanner</h1>
          <p>
            Step-by-step help for designing, printing and testing codes in
            everyday use.
          </p>
        </div>
      </section>
      <Reading />
    </main>
  );
}
