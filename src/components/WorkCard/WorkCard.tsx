import Image from "next/image";
import Link from "next/link";
import { useId, type ComponentProps } from "react";

import { Tooltip } from "@/components/Tooltip/Tooltip";

type WorkCardProps = {
  /** Where the card leads, usually the project page. Without it the card is not a link. */
  href?: ComponentProps<typeof Link>["href"];
  /** Cover image with its real size. It fills a 4:3 frame (`object-cover`): slightly different proportions are trimmed at the edges, never stretched. A static import fits. */
  cover: { src: string; width: number; height: number; unoptimized?: boolean };
  /** Describes the cover for screen readers. Empty (default) marks the cover as decorative. */
  coverAlt?: string;
  /** Project name. */
  title: string;
  /** One or two sentences about the project. */
  description: string;
  /** Your role on the project. */
  role?: string;
  /** Year of the project. */
  year?: number;
  /** Short labels, such as "Mobile app". */
  tags?: readonly string[];
  /** Level of the title: 3 under a level 2 section heading (default), 2 directly under the page heading. */
  headingLevel?: 2 | 3;
  /**
   * `detailed` is a framed card: all tags and the year above the title, the role at the bottom under
   * a divider. The title link is the same in both variants.
   */
  variant?: "default" | "detailed";
  /** Hint shown in a Tooltip on a card without `href`. */
  unavailableReason?: string;
};

/**
 * A project preview: cover, name and short description. With `href` the whole card
 * is one link; without it the card is disabled and a Tooltip says why.
 */
export function WorkCard({
  href,
  cover,
  coverAlt = "",
  title,
  description,
  role,
  year,
  tags = [],
  headingLevel = 3,
  variant = "default",
  unavailableReason = "Coming soon",
}: WorkCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const metaId = useId();
  const Heading = `h${headingLevel}` as const;
  const meta = [role, year].filter(Boolean).join(" · ");
  const hintId = useId();
  const linked = href !== undefined;
  const overlineId = useId();
  const detailed = variant === "detailed";
  // All tags, the category first, then the year. A long line wraps.
  const overline = [...tags, year].filter(Boolean).join(" · ");
  const describedBy = detailed ? `${overlineId} ${descriptionId} ${metaId}` : `${descriptionId} ${metaId}`;

  // The detailed card is framed; its link (title and arrow) looks and behaves as in the default card.
  const frame = detailed ? "border border-line p-4" : "";
  // `pr-4` leaves room for the hover growth, so the arrow of a wrapped title stays inside the card.
  const titleRow = `flex items-center gap-2 self-start pr-4 ${linked ? "group/title origin-left text-accent transition-transform duration-200 motion-safe:hover:scale-105 motion-safe:group-focus-visible:scale-105" : "text-ink"}`;
  const underline = linked ? "transition-states underline decoration-transparent decoration-1 underline-offset-8 group-hover/title:decoration-current group-focus-visible:decoration-current" : "";
  const arrow = linked ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0 origin-left transition-transform duration-200 motion-safe:group-hover/title:scale-125 motion-safe:group-focus-visible:scale-125"
    >
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  ) : null;

  const content = (
    <>
      {/* Real width and height prevent layout shift; `sizes` picks the right file for the column. The frame is 4:3 and the image fills it (`object-cover`), so there are no empty strips. */}
      <Image
        src={cover.src}
        width={cover.width}
        height={cover.height}
        alt={coverAlt}
        unoptimized={cover.unoptimized}
        sizes="(max-width: 1023px) 100vw, 33vw"
        className="aspect-case-cover w-full rounded-card border border-line bg-surface object-cover"
      />
      {detailed ? (
        <span className="flex flex-1 flex-col gap-2">
          <span id={overlineId} className="text-caption text-ink-muted">
            {overline}
          </span>
          {/* The same link as in the default card. */}
          <span className={titleRow}>
            <Heading id={titleId} className={`text-card-title ${underline}`}>
              {title}
            </Heading>
            {arrow}
          </span>
          <p id={descriptionId} className="text-body text-ink-muted">
            {description}
          </p>
          <span id={metaId} className="mt-auto text-caption text-ink-muted">
            {role ? <span className="mt-2 block border-t border-line pt-4">{role}</span> : null}
          </span>
        </span>
      ) : (
        <span className="flex flex-col gap-2">
          {/* Visible at rest; on hover of the row and on focus of the card, the row grows and the arrow grows more, away from the text, like the arrow of TextLink. */}
          <span className={titleRow}>
            <Heading id={titleId} className={`text-card-title ${underline}`}>
              {title}
            </Heading>
            {arrow}
          </span>
          <p id={descriptionId} className="text-caption text-ink-muted">
            {description}
          </p>
          {meta || tags.length > 0 ? (
            <span id={metaId} className="flex flex-col gap-2 text-caption text-ink-muted">
              {meta ? <span>{meta}</span> : null}
              {tags.length > 0 ? <span>{tags.join(" · ")}</span> : null}
            </span>
          ) : null}
        </span>
      )}
    </>
  );

  if (!linked) {
    return (
      <Tooltip id={hintId} text={unavailableReason} position="cursor" fill>
        {/* A group, not a link: nowhere to go, and the heading stays a heading. */}
        <div
          role="group"
          aria-disabled="true"
          aria-labelledby={titleId}
          aria-describedby={`${describedBy} ${hintId}`}
          tabIndex={0}
          className={`flex h-full cursor-not-allowed flex-col gap-3 rounded-card font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${frame}`}
        >
          {content}
        </div>
      </Tooltip>
    );
  }

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
      className={`group flex h-full flex-col gap-3 rounded-card font-sans transition-states active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${frame}`}
    >
      {content}
    </Link>
  );
}
