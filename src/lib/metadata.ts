import type { Metadata } from "next";

/** Address of the live site: relative image paths in the metadata are resolved against it. */
export const siteUrl = new URL("https://portfolio-system-blue.vercel.app");

/** The share image of the site, also used by a case without its own OG image. */
const defaultOgImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Vladyslava Polishchuk, UI/UX Designer in London: Finding clarity in complexity.",
};

/**
 * Title, description and share tags of one page. Next.js replaces `openGraph` as a whole
 * instead of merging it with the layout's, so every page sets all of it here.
 */
export function pageMetadata({
  title,
  description,
  image = defaultOgImage,
  type = "website",
  path,
}: {
  title: string;
  description: string;
  image?: typeof defaultOgImage;
  type?: "website" | "article";
  /** Address of the page, for its canonical link. */
  path?: string;
}): Metadata {
  return {
    title,
    description,
    ...(path && { alternates: { canonical: path } }),
    openGraph: { title, description, type, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
