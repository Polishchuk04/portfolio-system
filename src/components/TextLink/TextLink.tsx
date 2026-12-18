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
  /** The page does not exist yet: muted, stays focusable, but is not a link. */
  disabled?: boolean;
  /** Hint shown in a Tooltip on a disabled link. */
  disabledReason?: string;
  children: ReactNode;
};

const sizes = { body: "text-body", caption: "text-caption" };

const base =
  "inline-flex min-h-12 items-center gap-2 rounded-control font-sans focus-visible:outline-2 focus-visible:outline-offset-2";

const tones = {
  default: { link: "text-accent focus-visible:outline-accent", disabled: "text-ink-muted focus-visible:outline-accent" },
  light: { link: "text-canvas focus-visible:outline-canvas", disabled: "text-line focus-visible:outline-canvas" },
};

/** A standalone text link with an up-right arrow. */
export function TextLink({
  href,
  size = "body",
  tone = "default",
  disabled = false,
  disabledReason = "Coming soon",
  children,
}: TextLinkProps) {
  const reasonId = useId();
  const arrow = <span aria-hidden="true">↗</span>;

  if (disabled || href === undefined) {
    return (
      <Tooltip id={reasonId} text={disabledReason} inset>
        <span
          role="link"
          aria-disabled="true"
          aria-describedby={reasonId}
          tabIndex={0}
          className={`${base} ${sizes[size]} ${tones[tone].disabled} cursor-not-allowed`}
        >
          {children}
          {arrow}
        </span>
      </Tooltip>
    );
  }

  return (
    <Link href={href} className={`group ${base} ${sizes[size]} ${tones[tone].link} active:opacity-60`}>
      {/* Only the label is underlined; the arrow grows, like the icon of "Download CV". */}
      <span className="underline-offset-8 group-hover:underline">{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform group-hover:scale-125 group-focus-within:scale-125 motion-reduce:transition-none"
      >
        ↗
      </span>
    </Link>
  );
}
