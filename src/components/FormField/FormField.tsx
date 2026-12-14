import { useId, type ComponentProps, type ReactNode } from "react";

export type FormFieldProps = Omit<ComponentProps<"input">, "className" | "children"> & {
  /** Visible label above the field. */
  label: ReactNode;
  /** Marks the value as invalid: `danger` border and a message under the field. */
  error?: boolean;
  /** Message shown with an icon under an invalid field. */
  errorText?: ReactNode;
  /** Explanation shown under a disabled field and linked to it. */
  disabledReason?: ReactNode;
};

const base =
  "h-12 w-full rounded-control border bg-surface px-4 font-sans text-body placeholder:text-ink-muted focus-visible:border-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent focus-visible:accent-glow";

const states = {
  default: "border-ink-muted text-ink outline-accent hover:border-accent",
  error: "border-danger text-ink outline-accent",
  disabled: "cursor-not-allowed border-dashed border-ink-muted text-ink-muted",
};

/**
 * Single-line text input with a label above it.
 */
export function FormField({
  label,
  error = false,
  errorText = "Check this field.",
  disabled = false,
  disabledReason = "This field is not available right now.",
  id,
  type = "text",
  "aria-describedby": ariaDescribedBy,
  ...rest
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const reasonId = `${inputId}-reason`;
  // A disabled field cannot be corrected, so it shows no error.
  const invalid = error && !disabled;
  const describedBy =
    [
      ariaDescribedBy,
      invalid && errorText ? errorId : undefined,
      disabled && disabledReason ? reasonId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  const state = disabled ? "disabled" : invalid ? "error" : "default";

  return (
    <div className="flex w-full flex-col gap-2 font-sans">
      <label htmlFor={inputId} className="text-body text-ink">
        {label}
      </label>
      <input
        {...rest}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={`${base} ${states[state]}`}
      />
      {disabled && disabledReason ? (
        <p id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </p>
      ) : null}
      {invalid && errorText ? (
        <p id={errorId} className="flex items-center gap-2 text-caption text-danger">
          <svg
            aria-hidden="true"
            className="size-4 shrink-0"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <circle cx="8" cy="8" r="7" />
            <path d="M8 4.5v4M8 11.5v0" />
          </svg>
          {errorText}
        </p>
      ) : null}
    </div>
  );
}
