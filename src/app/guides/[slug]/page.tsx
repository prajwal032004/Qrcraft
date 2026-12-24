import { pageMeta, Schema } from "../../../seo";
import { guides } from "../../../guides";
import { Guide } from "../../../reading";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  return pageMeta("/guides/" + (await params).slug + "/");
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  return (
    <>
      <Schema path={"/guides/" + slug + "/"} />
      <Guide slug={slug} />
    </>
  );
}
