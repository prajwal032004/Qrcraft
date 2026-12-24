import type { MetadataRoute } from "next";
import { canonicalPaths, origin } from "../seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return canonicalPaths.map((path) => ({ url: origin + path }));
}
