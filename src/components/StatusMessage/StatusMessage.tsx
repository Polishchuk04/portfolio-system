import type { ReactNode, Ref } from "react";

export type StatusMessageProps = {
  /** `success` replaces the form; `failure` appears above it and keeps the data. */
  status: "success" | "failure";
  /** The message. Say what happened and, for a failure, what to do next. */
  children: ReactNode;
  /** For moving focus to the message after the result is known. */
  ref?: Ref<HTMLDivElement>;
};

const styles = {
  success: "bg-surface",
  failure: "border border-danger bg-canvas",
};

/**
 * The result of sending a form: a success message or a failure message.
 */
export function StatusMessage({ status, children, ref }: StatusMessageProps) {
  const success = status === "success";

  return (
    <div
      ref={ref}
      role={success ? "status" : "alert"}
      tabIndex={-1}
      className={`flex items-start gap-3 rounded-card p-6 font-sans text-body text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${styles[status]}`}
    >
      {/* One text line high, so the icon is centred on the first line. */}
      <span className="flex h-6 shrink-0 items-center">
      {success ? (
        <svg
          aria-hidden="true"
          className="size-4 text-accent"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 8.5l3.5 3.5 7.5-8" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          className="size-4 text-danger"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="8" cy="8" r="7" />
          <path d="M8 4.5v4M8 11.5v0" />
        </svg>
      )}
      </span>
      <p>{children}</p>
    </div>
  );
}
