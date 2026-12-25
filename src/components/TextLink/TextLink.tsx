import Link from "next/link";
import { useId, type ComponentProps, type ReactNode } from "react";

import { Tooltip } from "@/components/Tooltip/Tooltip";

type TextLinkProps = {
  /** Where the link leads. Not needed when `disabled`. */
  href?: ComponentProps<typeof Link>["href"];
  /** `body` for calls to action, `caption` for secondary links such as in a section header. */
  size?: "body" | "caption";
  /** `light` is for an `accent` background, such as the footer. */
  tone?: "default" | "light";
  /** `up-right` (↗) for links to other sites; `right` (→) for links within the site; `left` (←, before the label) to go back; `none` for the label alone. */
  arrow?: "up-right" | "right" | "left" | "none";
  /** A small line icon instead of the ↗ character, for quiet navigation such as the footer. Only for `up-right`. */
  compact?: boolean;
  /** `inline` hugs its content; `row` fills the width of its parent, with a divider above and the arrow at the end. */
  layout?: "inline" | "row";
  /** The page does not exist yet: muted, stays focusable, but is not a link. */
  disabled?: boolean;
  /** Hint shown in a Tooltip on a disabled link. */
  disabledReason?: string;
  /** Marks the link to the page that is open now (`aria-current="page"`). No visual change. */
  current?: boolean;
  children: ReactNode;
};

const arrows = { "up-right": "↗", right: "→", left: "←", none: null };

const sizes = { body: "text-body", caption: "text-caption" };

const base = "min-h-12 items-center font-sans focus-visible:outline-2 focus-visible:outline-offset-2";

// `row` is always `text-body`; the divider follows the tone.
const layouts = {
  inline: { box: "inline-flex rounded-control", text: null },
  row: { box: "flex w-full justify-between border-t py-3", text: "text-body" },
};
const dividers = { default: "border-line", light: "border-canvas/30" };

const tones = {
  default: { link: "text-accent focus-visible:outline-accent", disabled: "text-ink-muted focus-visible:outline-accent" },
  light: { link: "text-canvas focus-visible:outline-canvas", disabled: "text-line focus-visible:outline-canvas" },
};

/** A standalone text link with an arrow: ↗ for other sites, → for links within the site. */
export function TextLink({
  href,
  size = "body",
  tone = "default",
  layout = "inline",
  arrow = "up-right",
  compact = false,
  disabled = false,
  disabledReason = "Coming soon",
  current = false,
  children,
}: TextLinkProps) {
  const reasonId = useId();
  // A smaller gap for the icon: with the blank space inside its frame it sits about 8px from the label.
  // Lucide ArrowUpRight.
  const icon = compact && arrow === "up-right";
  const mark = icon ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 shrink-0"
    >
      <path d="M7 7h10v10M7 17 17 7" />
    </svg>
  ) : (
    arrows[arrow]
  );
  const markBox = icon ? "flex" : undefined;
  const arrowMark = mark && (
    <span aria-hidden="true" className={markBox}>
      {mark}
    </span>
  );
  const row = layout === "row";
  // The back arrow leads the label; the others follow it.
  const back = arrow === "left";
  // Addresses on other sites open in a new tab.
  const external = typeof href === "string" && /^https?:\/\//.test(href);
  const box = `${base} ${icon ? "gap-1" : "gap-2"} ${layouts[layout].box} ${layouts[layout].text ?? sizes[size]} ${row ? dividers[tone] : ""}`;

  const grownArrow = mark && (
    <span
      aria-hidden="true"
      className={`${icon ? "flex " : ""}transition-transform duration-200 motion-safe:group-hover:scale-125 motion-safe:group-focus-within:scale-125`}
    >
      {mark}
    </span>
  );

  if (disabled || href === undefined) {
    return (
      <Tooltip id={reasonId} text={disabledReason} inset fill={row}>
        <span
          role="link"
          aria-disabled="true"
          aria-describedby={reasonId}
          tabIndex={0}
          className={`${box} ${tones[tone].disabled} cursor-not-allowed`}
        >
          {back ? arrowMark : null}
          {children}
          {back ? null : arrowMark}
        </span>
      </Tooltip>
    );
  }

  return (
    <Link
      href={href}
      {...(current && { "aria-current": "page" as const })}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`group ${box} ${tones[tone].link} transition-states active:opacity-80`}
    >
      {/* Only the label is underlined; the arrow grows, like the icon of "Download CV". */}
      {back ? grownArrow : null}
      <span className="transition-states underline decoration-transparent underline-offset-8 group-hover:decoration-current">{children}</span>
      {back ? null : grownArrow}
    </Link>
  );
}
