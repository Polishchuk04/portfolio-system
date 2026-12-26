import type { Metadata } from "next";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Words } from "@/components/motion/Words";
import { WorkCards } from "@/components/sections/WorkCards";
import { pageMetadata } from "@/lib/metadata";
import { getCases } from "@/lib/work";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Work — Vladyslava Polishchuk",
  description:
    "Explore selected mobile and web design projects, showcasing information architecture, wireframes and interactive prototypes.",
});

export default async function WorkPage() {
  const cases = await getCases();

  return (
    <main className="pt-layout-hero-top pb-layout-section-gap">
      <p data-intro="text" className="text-caption uppercase text-ink-muted">Work</p>
      <h1 className="mt-2 text-balance font-serif text-display font-normal text-accent">
        <Words>Case studies, step by</Words>{" "}
        <em>
          <Words start={4}>step</Words>
        </em>
      </h1>
      <div className="mt-8">
        {cases.length > 0 ? (
          <ScrollReveal>
            <WorkCards cases={cases} headingLevel={2} reveal="page" />
          </ScrollReveal>
        ) : (
          <p className="text-body text-ink-muted">No case studies are published yet.</p>
        )}
      </div>
    </main>
  );
}
