import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId, type ComponentProps } from "react";

import { Tooltip } from "@/components/Tooltip/Tooltip";

type WorkCardProps = {
  /** Where the card leads, usually the project page. Without it the card is not a link. */
  href?: ComponentProps<typeof Link>["href"];
  /** Imported cover image. It is cropped to `aspect-cover`. */
  cover: StaticImageData;
  /** Project name. */
  title: string;
  /** One or two sentences about the project. */
  description: string;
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
  title,
  description,
  unavailableReason = "Coming soon",
}: WorkCardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const hintId = useId();
  const linked = href !== undefined;

  const content = (
    <>
      {/* Empty alt: the title and description already name the project. */}
      <Image
        src={cover}
        alt=""
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="aspect-cover h-auto w-full rounded-card object-cover"
      />
      <span className="flex flex-col gap-2">
        <span
          className={`flex items-center gap-2 text-ink ${linked ? "transition-colors group-hover:text-accent" : ""}`}
        >
          <h3
            id={titleId}
            className={`text-card-title ${linked ? "decoration-1 underline-offset-8 group-hover:underline" : ""}`}
          >
            {title}
          </h3>
          {/* Always takes its place, so nothing moves when it appears on hover. */}
          {linked ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="invisible size-4 shrink-0 group-hover:visible"
            >
              <path d="M4 12 12 4M5 4h7v7" />
            </svg>
          ) : null}
        </span>
        <p id={descriptionId} className="text-caption text-ink-muted">
          {description}
        </p>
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
          aria-describedby={`${descriptionId} ${hintId}`}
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
      aria-describedby={descriptionId}
      className="group flex flex-col gap-3 rounded-card font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {content}
    </Link>
  );
}
