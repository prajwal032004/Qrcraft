import { guides } from "../../../guides";
import { Guide } from "../../../reading";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const guide = guides[(await params).slug];
  return { title: guide.title + " | QRCraft", description: guide.intro };
}
export default async function Page({ params }: Props) {
  return <Guide slug={(await params).slug} />;
}
