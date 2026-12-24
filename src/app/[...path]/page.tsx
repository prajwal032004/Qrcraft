import { pageMeta, Schema, toolPath } from "../../seo";
import { types } from "../../data";
import { ToolTip } from "../../reading";
import Studio from "../../studio";
export function generateStaticParams() {
  return [
    ...[
      "qr-generator",
      "barcode-generator",
      "qr-scanner",
      "barcode-scanner",
      "bulk",
      "templates",
    ].map((x) => ({ path: [x] })),
    ...[...Object.keys(types), "payment"].map((x) => ({
      path: ["qr-generator", x],
    })),
  ];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  return pageMeta(toolPath((await params).path));
}
export default async function Page({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  return (
    <>
      <Schema path={toolPath(path)} />
      <Studio
        key={path.join("/")}
        mode={path[0]}
        specific={Boolean(path[1])}
        initial={path[1] === "payment" ? "upi" : path[1] || "website"}
      />
      <ToolTip mode={path[0]} id={path[1]} />
    </>
  );
}
