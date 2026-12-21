import { WorkCard } from "@/components/WorkCard/WorkCard";
import type { WorkSummary } from "@/lib/work";

/** A grid of published cases as `WorkCard`s. The data comes from Keystatic, nothing is typed by hand. */
export function WorkCards({
  cases,
  headingLevel = 3,
  variant,
}: {
  cases: WorkSummary[];
  /** Level of the card titles: one below the heading of the section the cards are in. */
  headingLevel?: 2 | 3;
  /** The `WorkCard` variant. */
  variant?: "default" | "detailed";
}) {
  return (
    <ul className={`grid gap-6 lg:grid-cols-3 ${variant === "detailed" ? "" : "items-start"}`}>
      {cases.map((work) => (
        <li key={work.slug}>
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
            variant={variant}
          />
        </li>
      ))}
    </ul>
  );
}
