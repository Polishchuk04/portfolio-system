import { useId, type ComponentProps, type ReactNode } from "react";

type CommonProps = {
  /** Visible label above the field. */
  label: ReactNode;
  /** `neutral` is the quiet default; `accent` has an `accent` border and a small `accent` label in capitals. */
  tone?: "neutral" | "accent";
  /** Short helper text under the field, linked to it. */
  hint?: ReactNode;
  /** Marks the value as invalid: `danger` border and a message under the field. */
  error?: boolean;
  /** Message shown with an icon under an invalid field. */
  errorText?: ReactNode;
  /** Explanation shown under a disabled field and linked to it. */
  disabledReason?: ReactNode;
};

type SingleLineProps = CommonProps &
  Omit<ComponentProps<"input">, "className" | "children"> & { multiline?: false };

type MultiLineProps = CommonProps &
  Omit<ComponentProps<"textarea">, "className" | "children"> & {
    /** A text area for longer answers; it can be stretched vertically. */
    multiline: true;
  };

export type FormFieldProps = SingleLineProps | MultiLineProps;

const base =
  "w-full rounded-control border transition-field font-sans text-body placeholder:text-ink-muted focus-visible:border-accent focus-visible:outline-accent focus-visible:accent-glow";

const fills = { neutral: "bg-surface", accent: "bg-canvas" };

const states = {
  neutral: {
    default: "border-ink-muted text-ink outline-accent focus-visible:-outline-offset-2 focus-visible:outline-2 hover:border-accent",
    error: "border-danger text-ink outline-accent focus-visible:-outline-offset-2 focus-visible:outline-2",
    disabled: "cursor-not-allowed border-dashed border-ink-muted text-ink-muted transition-none",
  },
  accent: {
    default: "border-accent text-ink outline-1 outline-transparent -outline-offset-2 hover:outline-accent/85 focus-visible:outline-1 focus-visible:outline-accent",
    error: "border-danger text-ink outline-accent focus-visible:-outline-offset-2 focus-visible:outline-1",
    disabled: "cursor-not-allowed border-dashed border-ink-muted text-ink-muted transition-none",
  },
};

const labels = {
  neutral: "text-body text-ink",
  accent: "text-caption uppercase text-accent",
};

/**
 * Text input with a label above it: one line, or a text area with `multiline`.
 */
export function FormField(props: FormFieldProps) {
  const {
    label,
    tone = "neutral",
    hint,
    error = false,
    errorText = "Check this field.",
    disabled = false,
    disabledReason = "This field is not available right now.",
    id,
    "aria-describedby": ariaDescribedBy,
    multiline,
    ...rest
  } = props;
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const reasonId = `${inputId}-reason`;
  // A disabled field cannot be corrected, so it shows no error.
  const invalid = error && !disabled;
  const describedBy =
    [
      ariaDescribedBy,
      hint ? hintId : undefined,
      invalid && errorText ? errorId : undefined,
      disabled && disabledReason ? reasonId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  const state = disabled ? "disabled" : invalid ? "error" : "default";
  const shared = {
    id: inputId,
    disabled,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy,
  };
  const classes = `${base} ${fills[tone]} ${states[tone][state]}`;

  return (
    <div className="flex w-full flex-col gap-2 font-sans">
      <label htmlFor={inputId} className={labels[tone]}>
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={3}
          {...(rest as Omit<ComponentProps<"textarea">, "className" | "children">)}
          {...shared}
          className={`${classes} resize-y px-4 py-3`}
        />
      ) : (
        <input
          type="text"
          {...(rest as Omit<ComponentProps<"input">, "className" | "children">)}
          {...shared}
          className={`${classes} h-12 px-4`}
        />
      )}
      {hint ? (
        <p id={hintId} className="text-caption text-ink-muted">
          {hint}
        </p>
      ) : null}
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
