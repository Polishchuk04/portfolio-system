import Link from "next/link";
import { useId, type ComponentProps, type ReactNode } from "react";

import { Tooltip } from "@/components/Tooltip/Tooltip";

type TextLinkProps = {
  /** Where the link leads. Not needed when `disabled`. */
  href?: ComponentProps<typeof Link>["href"];
  /** `body` for calls to action, `caption` for secondary links such as in a section header. */
  size?: "body" | "caption";
  /** The page does not exist yet: muted, stays focusable, but is not a link. */
  disabled?: boolean;
  /** Hint shown in a Tooltip on a disabled link. */
  disabledReason?: string;
  children: ReactNode;
};

const sizes = { body: "text-body", caption: "text-caption" };

const base =
  "inline-flex min-h-12 items-center gap-2 rounded-control font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** A standalone text link with an up-right arrow. */
export function TextLink({
  href,
  size = "body",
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
          className={`${base} ${sizes[size]} cursor-not-allowed text-ink-muted`}
        >
          {children}
          {arrow}
        </span>
      </Tooltip>
    );
  }

  return (
    <Link href={href} className={`group ${base} ${sizes[size]} text-accent active:opacity-60`}>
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
