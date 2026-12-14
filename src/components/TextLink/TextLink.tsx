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
  const content = (
    <>
      {children}
      <span aria-hidden="true">↗</span>
    </>
  );

  if (disabled || href === undefined) {
    return (
      <Tooltip id={reasonId} text={disabledReason}>
        <span
          role="link"
          aria-disabled="true"
          aria-describedby={reasonId}
          tabIndex={0}
          className={`${base} ${sizes[size]} cursor-not-allowed text-ink-muted`}
        >
          {content}
        </span>
      </Tooltip>
    );
  }

  return (
    <Link href={href} className={`${base} ${sizes[size]} text-accent underline-offset-8 hover:underline active:opacity-60`}>
      {content}
    </Link>
  );
}
