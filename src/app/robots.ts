import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    // The admin, its API and draft preview are not for search engines.
    rules: { userAgent: "*", allow: "/", disallow: ["/keystatic", "/api/", "/preview/"] },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
