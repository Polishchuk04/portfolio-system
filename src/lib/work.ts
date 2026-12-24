import "server-only";

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { imageSize } from "image-size";
import { cacheTag } from "next/cache";

import { getMainCommit, getPreviewToken, readRepoFile } from "@/lib/preview";

import keystaticConfig, { githubRepo } from "../../keystatic.config";

/** Cache tag of everything read from the Work collection. */
export const workTag = "work";

const reader = createReader(process.cwd(), keystaticConfig);

/** An image from `public/` with its real size, as `next/image` needs it. */
export type WorkImage = {
  src: string;
  width: number;
  height: number;
  /** Set in preview: the image optimizer cannot read it, as it has no sign-in cookie. */
  unoptimized?: boolean;
};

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

export type WorkCase = Omit<WorkSummary, "cover"> & {
  /** `null` only in preview, for a draft that has no cover yet. */
  cover: WorkImage | null;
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

/** Where the content comes from: the deployed files, or `main` on GitHub in preview. */
type Source = { reader: Pick<typeof reader, "collections">; image: (src: string) => Promise<WorkImage> };

const deployed: Source = { reader, image: async (src) => readImage(src) };

/** The source of the current preview, or `null` outside preview. Never cached between requests. */
async function previewSource(): Promise<Source | null> {
  const token = await getPreviewToken();
  if (!token) return null;
  const commit = await getMainCommit(token);

  return {
    reader: createGitHubReader(keystaticConfig, { repo: githubRepo, token, ref: commit }),
    async image(src) {
      const file = await readRepoFile(`public${src}`, commit, token);
      if (!file) throw new Error(`Preview: no image ${src}.`);
      const { width, height } = imageSize(file);
      // Served by app/preview/image, which checks the sign-in again.
      const path = src.split("/").map(encodeURIComponent).join("/");
      return { src: `/preview/image/${commit}${path}`, width, height, unoptimized: true };
    },
  };
}

type Entry = NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>;

function fields(slug: string, entry: Entry) {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: entry.tags,
    shortDescription: entry.shortDescription,
    coverAlt: entry.coverAlt,
  };
}

async function list(source: Source, { drafts }: { drafts: boolean }): Promise<WorkSummary[]> {
  const entries = await source.reader.collections.work.all();
  const cases = await Promise.all(
    entries
      .filter(({ entry }) => drafts || !entry.draft)
      .map(async ({ slug, entry }) => {
        if (!entry.coverImage) {
          // A card needs a cover: an unfinished draft stays out of the lists.
          if (entry.draft) return null;
          throw new Error(`Work "${slug}" is published but has no cover image.`);
        }
        return { ...fields(slug, entry), cover: await source.image(entry.coverImage) };
      }),
  );
  return cases.filter((item) => item !== null).sort((a, b) => a.order - b.order);
}

async function one(source: Source, slug: string, { drafts }: { drafts: boolean }): Promise<WorkCase | null> {
  const entry = await source.reader.collections.work.read(slug);
  if (!entry || (entry.draft && !drafts)) return null;
  if (!entry.coverImage && !entry.draft) throw new Error(`Work "${slug}" is published but has no cover image.`);

  const { node } = await entry.caseStudy();
  const bodyImages: Record<string, WorkImage> = {};
  for (const child of node.walk()) {
    const src = child.type === "image" ? child.attributes.src : null;
    if (typeof src === "string" && !(src in bodyImages)) bodyImages[src] = await source.image(src);
  }

  return {
    ...fields(slug, entry),
    cover: entry.coverImage ? await source.image(entry.coverImage) : null,
    caseIntro: entry.caseIntro,
    ogImage: entry.ogImage ? await source.image(entry.ogImage) : null,
    body: JSON.stringify(node),
    bodyImages,
  };
}

/** Published cases (drafts left out), sorted by Order. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  // Cached, so the pages are prerendered at build time and files are read once.
  // The tag lets the Keystatic route (local mode) drop the cache after a save (see api/keystatic).
  "use cache";
  cacheTag(workTag);

  return list(deployed, { drafts: false });
}

/** One published case with its body, or `null` for an unknown slug or a draft. */
export async function getWork(slug: string): Promise<WorkCase | null> {
  "use cache";
  cacheTag(workTag);

  return one(deployed, slug, { drafts: false });
}

/** What a page shows: the published cases, or in preview every case as it is in `main`, drafts too. */
export async function getCases(): Promise<WorkSummary[]> {
  const preview = await previewSource();
  return preview ? list(preview, { drafts: true }) : getPublishedWork();
}

/** The case a page shows: the published one, or in preview the one in `main`, draft or not. */
export async function getCase(slug: string): Promise<WorkCase | null> {
  const preview = await previewSource();
  return preview ? one(preview, slug, { drafts: true }) : getWork(slug);
}
