import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { CaseBody } from "@/components/sections/CaseBody";
import { WorkCards } from "@/components/sections/WorkCards";
import { TextLink } from "@/components/TextLink/TextLink";
import { getPublishedWork, getWork } from "@/lib/work";

// The page must answer a draft or an unknown address with a real 404 status. A Suspense boundary
// around `params` would flush the page first (status 200), so the instant-navigation check is off.
export const instant = false;

// Drafts are not listed here, so they are never built.
export async function generateStaticParams() {
  const cases = await getPublishedWork();
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();

  const title = `${work.title} — Vladyslava Polishchuk`;
  return {
    // Resolves the relative image address below to an absolute one.
    metadataBase: new URL("https://portfolio-system-blue.vercel.app"),
    title,
    description: work.shortDescription,
    openGraph: {
      title,
      description: work.shortDescription,
      type: "article",
      images: work.ogImage
        ? [{ url: work.ogImage.src, width: work.ogImage.width, height: work.ogImage.height, alt: work.coverAlt }]
        : undefined,
    },
    twitter: {
      card: work.ogImage ? "summary_large_image" : "summary",
      title,
      description: work.shortDescription,
      images: work.ogImage ? [work.ogImage.src] : undefined,
    },
  };
}

export default async function WorkCasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getWork(slug);
  // A draft or an unknown address: the same 404 as any missing page.
  if (!work) notFound();

  const [name, ...kind] = work.title.split(" — ");
  const others = (await getPublishedWork()).filter((item) => item.slug !== work.slug);

  return (
    <main className="pt-layout-hero-top pb-layout-section-gap">
      <article>
        {/* Back link, then the facts beside the cover; below lg they stack. */}
        <div className="border-t border-line pt-6">
          <TextLink href="/work" arrow="left">
            All work
          </TextLink>
        </div>
        <div className="mt-4 grid items-center gap-6 lg:grid-cols-12">
          <header className="lg:col-span-7 xl:col-span-6">
            {/* "Name — kind of product" reads as a title with a subtitle. */}
            <h1>
              <span className="block text-balance font-serif text-display font-normal text-accent">{name}</span>
              {kind.length > 0 ? <span className="mt-4 block text-lead text-ink">{kind.join(" — ")}</span> : null}
            </h1>
            <p className="mt-4 text-body text-ink-muted">{work.shortDescription}</p>
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
              {work.role ? (
                <div>
                  <dt className="text-caption uppercase text-ink-muted">Role</dt>
                  <dd className="mt-2 text-body text-ink">{work.role}</dd>
                </div>
              ) : null}
              {work.year ? (
                <div>
                  <dt className="text-caption uppercase text-ink-muted">Year</dt>
                  <dd className="mt-2 text-body text-ink">{work.year}</dd>
                </div>
              ) : null}
              {work.tags.length > 0 ? (
                <div className="w-full">
                  <dt className="sr-only">Tags</dt>
                  <dd className="text-body text-ink">{work.tags.join(" · ")}</dd>
                </div>
              ) : null}
            </dl>
          </header>

          {/* The cover is the largest image above the fold, so it is preloaded. It keeps its own proportions. */}
          <Image
            src={work.cover.src}
            width={work.cover.width}
            height={work.cover.height}
            alt={work.coverAlt}
            preload
            sizes="(min-width: 1440px) 628px, (min-width: 1280px) 44vw, (min-width: 1024px) 36vw, calc(100vw - 48px)"
            className="h-auto w-full rounded-card lg:col-span-5 xl:col-span-6"
          />
        </div>

        <div className="mt-8">
          <CaseBody body={work.body} images={work.bodyImages} />
        </div>
      </article>

      {others.length > 0 ? (
        <section
          aria-labelledby="other-work-heading"
          className="mt-layout-section-gap border-t border-line pt-6"
        >
          <h2 id="other-work-heading" className="mb-6 font-serif text-heading text-accent">
            Other work
          </h2>
          <WorkCards cases={others} variant="detailed" />
        </section>
      ) : null}
    </main>
  );
}
