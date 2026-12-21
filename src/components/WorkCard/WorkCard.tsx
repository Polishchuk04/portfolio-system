import Image from "next/image";
import Link from "next/link";
import { useId, type ComponentProps } from "react";

import { Tooltip } from "@/components/Tooltip/Tooltip";

type WorkCardProps = {
  /** Where the card leads, usually the project page. Without it the card is not a link. */
  href?: ComponentProps<typeof Link>["href"];
  /** Cover image with its real size. It fills a 4:3 frame (`object-cover`): slightly different proportions are trimmed at the edges, never stretched. A static import fits. */
  cover: { src: string; width: number; height: number };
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
  unavailableReason = "Coming soon",
}: WorkCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const metaId = useId();
  const Heading = `h${headingLevel}` as const;
  const meta = [role, year].filter(Boolean).join(" · ");
  const hintId = useId();
  const linked = href !== undefined;

  const content = (
    <>
      {/* Real width and height prevent layout shift; `sizes` picks the right file for the column. The frame is 4:3 and the image fills it (`object-cover`), so there are no empty strips. */}
      <Image
        src={cover.src}
        width={cover.width}
        height={cover.height}
        alt={coverAlt}
        sizes="(max-width: 1023px) 100vw, 33vw"
        className="aspect-case-cover w-full rounded-card bg-surface object-cover"
      />
      <span className="flex flex-col gap-2">
        <span
          className={`flex items-center gap-2 self-start ${linked ? "group/title origin-left text-accent transition-transform hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none" : "text-ink"}`}
        >
          <Heading
            id={titleId}
            className={`text-card-title ${linked ? "decoration-1 underline-offset-8 group-hover/title:underline group-focus-visible:underline" : ""}`}
          >
            {title}
          </Heading>
          {/* Visible at rest; on hover of the row and on focus of the card, the row grows and the arrow grows more, away from the text, like the arrow of TextLink. */}
          {linked ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 shrink-0 origin-left transition-transform group-hover/title:scale-125 group-focus-visible:scale-125 motion-reduce:transition-none"
            >
              <path d="M4 12 12 4M5 4h7v7" />
            </svg>
          ) : null}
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
          aria-describedby={`${descriptionId} ${metaId} ${hintId}`}
          tabIndex={0}
          className="flex cursor-not-allowed flex-col gap-3 rounded-card font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
      aria-describedby={`${descriptionId} ${metaId}`}
      className="group flex flex-col gap-3 rounded-card font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {content}
    </Link>
  );
}
