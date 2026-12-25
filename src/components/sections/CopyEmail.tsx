"use client";

import { useEffect, useRef, useState } from "react";

import { contactEmail } from "@/lib/profiles";

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "size-4 shrink-0",
} as const;

type CopyState = "idle" | "copied" | "failed";

/** The contact address as a mailto link, with a button that copies it. Made for the `accent` panel. */
export function CopyEmail() {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2500);
  }

  const label = state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy email";

  return (
    <div>
      <p className="mb-2 text-caption uppercase text-canvas/70">Email</p>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <a
          href={`mailto:${contactEmail}`}
          className="inline-flex min-h-12 items-center break-all rounded-control text-card-title underline underline-offset-4 transition-states hover:decoration-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas active:opacity-80"
        >
          {contactEmail}
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-12 items-center gap-2 rounded-control border border-canvas/40 px-4 text-body transition-states hover:border-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas active:opacity-80"
        >
          {state === "copied" ? (
            <svg {...iconProps}>
              <path d="m3 8.5 3.5 3.5L13 4.5" />
            </svg>
          ) : (
            <svg {...iconProps}>
              <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
              <path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" />
            </svg>
          )}
          {label}
        </button>
      </div>
      <p role="status" className="sr-only">
        {state === "copied" ? "Email address copied" : state === "failed" ? "Could not copy the email address" : ""}
      </p>
    </div>
  );
}
