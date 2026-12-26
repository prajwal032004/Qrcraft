import type { MetadataRoute } from "next";
import { canonicalPaths, cardPath, origin, updated } from "../seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return canonicalPaths.map((path) => ({
    url: origin + path,
    lastModified: updated,
    images: [origin + cardPath(path)],
  }));
}
