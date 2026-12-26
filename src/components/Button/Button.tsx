"use client";

import Link from "next/link";
import { useId, type ComponentProps, type MouseEvent, type ReactNode } from "react";

type CommonProps = {
  /** Visual weight: `primary` for the main action, `secondary` for the rest. */
  variant?: "primary" | "secondary";
  /** `md` is the standard height, `lg` is for prominent places. */
  size?: "md" | "lg";
  /** Blocks the action but keeps the control focusable (`aria-disabled`). */
  disabled?: boolean;
  /** Explanation shown under a disabled control and announced with it. */
  disabledReason?: ReactNode;
  /** An action is in progress: shows `loadingLabel`, blocks repeated presses, keeps focus. */
  loading?: boolean;
  /** Label shown while `loading`. */
  loadingLabel?: ReactNode;
  /** Full width below `md`, the width of its content from `md`. */
  fullWidth?: boolean;
  children: ReactNode;
};

type OwnKeys = keyof CommonProps | "className" | "onClickCapture";

type AsButton = CommonProps &
  Omit<ComponentProps<"button">, OwnKeys> & { href?: undefined };

type AsLink = CommonProps & Omit<ComponentProps<typeof Link>, OwnKeys>;

export type ButtonProps = AsButton | AsLink;

const base =
  "inline-flex items-center justify-center gap-2 rounded-control border text-center font-sans text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants = {
  primary: "border-accent bg-accent text-canvas outline-accent hover:accent-darkened",
  secondary: "border-accent text-accent hover:bg-surface",
};

const disabledClasses =
  "cursor-not-allowed border-dashed border-ink-muted bg-surface text-ink-muted";

const loadingClasses = {
  primary: "cursor-progress border-accent bg-accent text-canvas",
  secondary: "cursor-progress border-accent text-accent",
};

const sizes = {
  md: "min-h-12 px-4 py-2",
  lg: "min-h-12 px-8 py-4",
};

/**
 * Button for actions, or a link styled as a button when `href` is set.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason = "This action is not available right now.",
  loading = false,
  loadingLabel = "Loading…",
  fullWidth = false,
  children,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  // A disabled control wins over loading; both block the action.
  const inProgress = loading && !disabled;
  const blocked = disabled || inProgress;
  const state = disabled ? disabledClasses : inProgress ? loadingClasses[variant] : `cursor-pointer transition-states active:opacity-80 ${variants[variant]}`;
  const classes = `${base} ${sizes[size]} ${state} ${fullWidth ? "w-full md:w-auto" : ""}`;
  const label = inProgress ? loadingLabel : children;
  const describedBy =
    [rest["aria-describedby"], disabled && disabledReason ? reasonId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  function block(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  let control: ReactNode;

  if (rest.href === undefined) {
    const { onClick, type = "button", ...props } = rest as Omit<AsButton, keyof CommonProps>;
    control = (
      <button
        {...props}
        type={type}
        className={classes}
        aria-disabled={blocked || undefined}
        aria-busy={inProgress || undefined}
        aria-describedby={describedBy}
        onClick={blocked ? block : onClick}
      >
        {label}
      </button>
    );
  } else if (blocked) {
    // Without href the browser cannot follow it, including middle click and "open in new tab".
    control = (
      <a
        id={rest.id}
        aria-label={rest["aria-label"]}
        role="link"
        tabIndex={0}
        aria-disabled
        aria-describedby={describedBy}
        className={classes}
        onClick={block}
      >
        {label}
      </a>
    );
  } else if (rest.download !== undefined) {
    // A file to save, not a page: a plain link, so the router never prefetches it (that request is a 404).
    control = (
      <a {...(rest as ComponentProps<"a">)} className={classes} aria-describedby={describedBy}>
        {label}
      </a>
    );
  } else {
    control = (
      <Link {...(rest as ComponentProps<typeof Link>)} className={classes} aria-describedby={describedBy}>
        {label}
      </Link>
    );
  }

  return (
    <span className={fullWidth ? "flex w-full flex-col items-start gap-2 md:inline-flex md:w-auto" : "inline-flex flex-col items-start gap-2"}>
      {control}
      {disabled && disabledReason ? (
        <span id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </span>
      ) : null}
    </span>
  );
}
