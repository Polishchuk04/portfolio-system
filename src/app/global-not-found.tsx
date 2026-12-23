import type { Metadata } from "next";

import { siteUrl } from "@/lib/metadata";

import NotFound from "./(site)/not-found";
import { SiteShell } from "./site-shell";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Page not found — Vladyslava Polishchuk",
};

// With several root layouts Next.js cannot compose a 404 from one layout,
// so unmatched URLs render the site shell around the regular 404 page.
export default function GlobalNotFound() {
  return (
    <SiteShell>
      <NotFound />
    </SiteShell>
  );
}
