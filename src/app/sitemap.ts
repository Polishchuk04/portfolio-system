import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/metadata";
import { getPublishedWork } from "@/lib/work";

// Public pages only: the admin and preview are left out, and drafts are not in the published list.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cases = await getPublishedWork();
  const paths = ["/", "/work", "/about", "/contact", ...cases.map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
