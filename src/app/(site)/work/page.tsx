import type { Metadata } from "next";

import { WorkCards } from "@/components/sections/WorkCards";
import { getPublishedWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work — Vladyslava Polishchuk",
  description: "Case studies by Vladyslava Polishchuk, a UI/UX designer based in London.",
};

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
