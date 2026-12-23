import type { Metadata } from "next";

import { WorkCards } from "@/components/sections/WorkCards";
import { pageMetadata } from "@/lib/metadata";
import { getPublishedWork } from "@/lib/work";

export const metadata: Metadata = pageMetadata({
  title: "Work — Vladyslava Polishchuk",
  description:
    "Explore selected mobile and web design projects, showcasing information architecture, wireframes and interactive prototypes.",
});

export default async function WorkPage() {
  const cases = await getPublishedWork();

  return (
    <main className="pt-layout-hero-top pb-layout-section-gap">
      <p className="text-caption uppercase text-ink-muted">Work</p>
      <h1 className="mt-2 text-balance font-serif text-display font-normal text-accent">
        Case studies, step by <em>step</em>
      </h1>
      <div className="mt-8">
        {cases.length > 0 ? (
          <WorkCards cases={cases} headingLevel={2} />
        ) : (
          <p className="text-body text-ink-muted">No case studies are published yet.</p>
        )}
      </div>
    </main>
  );
}
