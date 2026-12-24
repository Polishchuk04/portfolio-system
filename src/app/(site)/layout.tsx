import type { Metadata } from "next";
import { Suspense } from "react";

import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { pageMetadata, siteUrl } from "@/lib/metadata";

import { SiteShell } from "../site-shell";

// Metadata of the home page and the defaults of the site; other pages set their own.
export const metadata: Metadata = {
  metadataBase: siteUrl,
  ...pageMetadata({
    title: "Vladyslava Polishchuk — UI/UX Designer",
    description:
      "Finding clarity in complexity. A UI/UX design portfolio focused on creating intuitive and thoughtfully structured digital products.",
  }),
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  const banner = (
    <Suspense fallback={null}>
      <PreviewBanner />
    </Suspense>
  );
  return <SiteShell banner={banner}>{children}</SiteShell>;
}
