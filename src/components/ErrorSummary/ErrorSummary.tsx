"use client";

import { useId, type ReactNode, type Ref } from "react";

export type ErrorSummaryItem = {
  /** `id` of the field with the problem. The link moves focus to it. */
  id: string;
  message: ReactNode;
};

export type ErrorSummaryProps = {
  /** Heading of the summary. */
  title?: ReactNode;
  /** One item per invalid field, in page order. Nothing is shown when empty. */
  errors: ErrorSummaryItem[];
  /** For moving focus to the summary after a failed submit. */
  ref?: Ref<HTMLDivElement>;
};

/**
 * A summary of everything wrong with a form, shown above it after a failed submit.
 * Each message is a link that moves focus to its field.
 */
export function ErrorSummary({ title = "There is a problem", errors, ref }: ErrorSummaryProps) {
  const titleId = useId();

  if (errors.length === 0) return null;

  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      aria-labelledby={titleId}
      className="rounded-card border border-danger bg-canvas p-6 font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <h3 id={titleId} className="flex items-center gap-2 text-card-title text-ink">
        <svg
          aria-hidden="true"
          className="size-4 shrink-0 text-danger"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="8" cy="8" r="7" />
          <path d="M8 4.5v4M8 11.5v0" />
        </svg>
        {title}
      </h3>
      <ul className="mt-3 flex flex-col">
        {errors.map((error) => (
          <li key={error.id}>
            <a
              href={`#${error.id}`}
              onClick={(event) => {
                // Focus the field itself, not just scroll to it.
                const field = document.getElementById(error.id);
                if (field) {
                  event.preventDefault();
                  field.focus();
                }
              }}
              className="inline-flex min-h-12 items-center text-body text-danger underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
