import { WorkCard } from "@/components/WorkCard/WorkCard";
import type { WorkSummary } from "@/lib/work";

/** A grid of published cases as `WorkCard`s. The data comes from Keystatic, nothing is typed by hand. */
export function WorkCards({
  cases,
  headingLevel = 3,
  reveal,
}: {
  cases: WorkSummary[];
  /** Level of the card titles: one below the heading of the section the cards are in. */
  headingLevel?: 2 | 3;
  /**
   * The cards come one after another: `scroll` when they are reached (inside `ScrollReveal`),
   * `page` also for those already on screen when the page opens. Without it they just stand there.
   */
  reveal?: "scroll" | "page";
}) {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {cases.map((work, index) => (
        <li
          key={work.slug}
          data-reveal={reveal ? "card" : undefined}
          // On screen at once, a card is played by CSS, like the rest of the first screen.
          data-intro={reveal === "page" ? "card" : undefined}
          data-intro-step={reveal === "page" ? Math.min(index, 6) : undefined}
        >
          <WorkCard
            href={`/work/${work.slug}`}
            cover={work.cover}
            coverAlt={work.coverAlt}
            title={work.title}
            description={work.shortDescription}
            role={work.role}
            year={work.year ?? undefined}
            tags={work.tags}
            headingLevel={headingLevel}
            variant="detailed"
          />
        </li>
      ))}
    </ul>
  );
}
