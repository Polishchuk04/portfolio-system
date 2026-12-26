import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Words } from "@/components/motion/Words";
import { CaseBody } from "@/components/sections/CaseBody";
import { WorkCards } from "@/components/sections/WorkCards";
import { TextLink } from "@/components/TextLink/TextLink";
import { pageMetadata } from "@/lib/metadata";
import { getCase, getCases, getPublishedWork } from "@/lib/work";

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
  const work = await getCase(slug);
  if (!work) notFound();

  // Without an OG image in Keystatic the case is shared with the site's default one.
  return pageMetadata({
    title: `${work.title} — Vladyslava Polishchuk`,
    description: work.shortDescription,
    image: work.ogImage
      ? { url: work.ogImage.src, width: work.ogImage.width, height: work.ogImage.height, alt: work.coverAlt }
      : undefined,
    type: "article",
    path: `/work/${work.slug}`,
  });
}

export default async function WorkCasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getCase(slug);
  // A draft or an unknown address: the same 404 as any missing page.
  if (!work) notFound();

  const [name, ...kind] = work.title.split(" — ");
  const others = (await getCases()).filter((item) => item.slug !== work.slug);

  return (
    <main className="pt-layout-hero-top pb-layout-section-gap">
      <ScrollReveal key={work.slug}>
        <article>
          {/* Back link, then the facts beside the cover; below lg they stack, the cover first. */}
          <div className="border-t border-line pt-6">
            <div data-intro="action">
              <TextLink href="/work" arrow="left">
                All work
              </TextLink>
            </div>
          </div>
          <div className="mt-4 grid gap-6 lg:grid-cols-12">
            {/* From lg the column is as tall as the cover: title and description at the top, facts at the bottom. */}
            <header className="lg:col-span-7 lg:flex lg:flex-col xl:col-span-6">
              {/* "Name — kind of product" reads as a title with a subtitle. */}
              <h1>
                <span className="block text-balance font-serif text-display font-normal text-accent">
                  <Words>{name}</Words>
                </span>
                {kind.length > 0 ? (
                  <span className="mt-2 block text-balance font-serif text-heading font-normal text-accent italic">
                    <Words start={1}>{kind.join(" — ")}</Words>
                  </span>
                ) : null}
              </h1>
              <div data-intro="text" className="mt-6 text-body text-ink-muted lg:mb-4 lg:max-xl:mt-4">
                <p>{work.shortDescription}</p>
                {/* Hidden from lg to xl, where the column beside the cover has no room for it. */}
                {work.caseIntro ? (
                  <div className="lg:max-xl:hidden">
                    {/* Decorative: the short divider between paragraphs on the About page. */}
                    <div aria-hidden="true" className="my-3 h-px w-8 bg-accent" />
                    <p>{work.caseIntro}</p>
                  </div>
                ) : null}
              </div>
              {/* The first tag of a case names its platform, e.g. "Mobile App". */}
              <dl data-intro="text" data-intro-step="1" className="mt-6 flex flex-wrap justify-between gap-4 border-t border-line pt-4 md:grid md:grid-cols-3 md:pt-6 lg:mt-auto lg:pt-2 xl:pt-4">
                {[
                  ["Role", work.role],
                  ["Year", work.year],
                  ["Platform", work.tags[0]],
                ].map(([term, value]) =>
                  value ? (
                    <div key={term}>
                      <dt className="text-caption uppercase text-ink-muted">{term}</dt>
                      <dd className="mt-2 text-body text-ink">{value}</dd>
                    </div>
                  ) : null,
                )}
              </dl>
            </header>

            {/* The cover is the largest image above the fold, so it is preloaded. It keeps its own proportions. */}
            {work.cover ? (
              <Image
                src={work.cover.src}
                width={work.cover.width}
                height={work.cover.height}
                data-intro="image"
                alt={work.coverAlt}
                unoptimized={work.cover.unoptimized}
                preload
                sizes="(min-width: 1440px) 628px, (min-width: 1280px) 44vw, (min-width: 1024px) 36vw, calc(100vw - 48px)"
                className="order-first h-auto w-full self-start rounded-card border border-line lg:order-none lg:col-span-5 xl:col-span-6"
              />
            ) : null}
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
            <h2 data-reveal="text" id="other-work-heading" className="mb-6 text-caption uppercase text-accent">
              Other work
            </h2>
            <WorkCards cases={others} />
          </section>
        ) : null}
      </ScrollReveal>
    </main>
  );
}
