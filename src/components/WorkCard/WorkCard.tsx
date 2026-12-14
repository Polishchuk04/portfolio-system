import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId, type ComponentProps } from "react";

type WorkCardProps = {
  /** Where the card leads, usually the project page. */
  href: ComponentProps<typeof Link>["href"];
  /** Imported cover image. It is cropped to `aspect-cover`. */
  cover: StaticImageData;
  /** Project name. */
  title: string;
  /** One or two sentences about the project. */
  description: string;
};

/**
 * A project preview: cover, name and short description. The whole card is one link.
 */
export function WorkCard({ href, cover, title, description }: WorkCardProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="group flex flex-col gap-3 rounded-card font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {/* Empty alt: the title and description already name the project. */}
      <Image
        src={cover}
        alt=""
        sizes="(max-width: 1000px) 100vw, 50vw"
        className="aspect-cover h-auto w-full rounded-card object-cover"
      />
      <span className="flex flex-col gap-2">
        <span className="flex items-center gap-2 text-ink transition-colors group-hover:text-accent">
          <h3 id={titleId} className="text-card-title">
            {title}
          </h3>
          {/* Always takes its place, so nothing moves when it appears on hover. */}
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
        </span>
        <p id={descriptionId} className="text-caption text-ink-muted">
          {description}
        </p>
      </span>
    </Link>
  );
}
