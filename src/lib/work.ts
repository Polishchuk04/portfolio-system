import "server-only";

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { createReader } from "@keystatic/core/reader";
import { imageSize } from "image-size";
import { cacheTag } from "next/cache";

import keystaticConfig from "../../keystatic.config";

/** Cache tag of everything read from the Work collection. */
export const workTag = "work";

const reader = createReader(process.cwd(), keystaticConfig);

/** An image from `public/` with its real size, as `next/image` needs it. */
export type WorkImage = { src: string; width: number; height: number };

export type WorkSummary = {
  slug: string;
  title: string;
  role: string;
  year: number | null;
  order: number;
  tags: readonly string[];
  shortDescription: string;
  cover: WorkImage;
  coverAlt: string;
};

export type WorkCase = WorkSummary & {
  /** Optional extra sentence of the case header. */
  caseIntro: string;
  ogImage: WorkImage | null;
  /** The parsed Markdoc document of the case study, as JSON (cached values must be serializable). Restore it with `Markdoc.Ast.fromJSON`. */
  body: string;
  /** Real sizes of the images in the body, by address. */
  bodyImages: Record<string, WorkImage>;
};

/** Reads the real size of an image in `public/`. Fails loudly: a broken path must not reach production. */
export function readImage(src: string): WorkImage {
  const { width, height } = imageSize(readFileSync(join(process.cwd(), "public", src)));
  return { src, width, height };
}

type Entry = NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>;

function summarize(slug: string, entry: Entry): WorkSummary {
  if (!entry.coverImage) throw new Error(`Work "${slug}" is published but has no cover image.`);
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: entry.tags,
    shortDescription: entry.shortDescription,
    cover: readImage(entry.coverImage),
    coverAlt: entry.coverAlt,
  };
}

/** Published cases (drafts left out), sorted by Order. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  // Cached, so the pages are prerendered at build time and files are read once.
  // The tag lets the Keystatic route (local mode) drop the cache after a save (see api/keystatic).
  "use cache";
  cacheTag(workTag);

  const entries = await reader.collections.work.all();
  return entries
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => summarize(slug, entry))
    .sort((a, b) => a.order - b.order);
}

/** One published case with its body, or `null` for an unknown slug or a draft. */
export async function getWork(slug: string): Promise<WorkCase | null> {
  "use cache";
  cacheTag(workTag);

  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;

  const { node } = await entry.caseStudy();
  const bodyImages: Record<string, WorkImage> = {};
  for (const child of node.walk()) {
    const src = child.type === "image" ? child.attributes.src : null;
    if (typeof src === "string" && !(src in bodyImages)) bodyImages[src] = readImage(src);
  }

  return {
    ...summarize(slug, entry),
    caseIntro: entry.caseIntro,
    ogImage: entry.ogImage ? readImage(entry.ogImage) : null,
    body: JSON.stringify(node),
    bodyImages,
  };
}
