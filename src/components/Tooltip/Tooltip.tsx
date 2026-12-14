"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type TooltipProps = {
  /** Id of the hint. Put it in `aria-describedby` of the control inside. */
  id: string;
  /** Short hint text. */
  text: string;
  /**
   * `fixed`: under the control. `cursor`: next to a resting mouse pointer, for large
   * areas; keyboard and touch still get it under the control.
   */
  position?: "fixed" | "cursor";
  /** The control has empty space under its label, as a text link does: move the hint up into it. */
  inset?: boolean;
  /** Stretch to the width of the container, for a full-width row. */
  fill?: boolean;
  /** One focusable control. */
  children: ReactNode;
};

/** How long the pointer has to rest before the hint appears. */
const REST_DELAY = 200;
/** Distance from the pointer's hot spot, with air around the "not allowed" badge of the cursor. */
const CURSOR_OFFSET = { right: 24, below: 12, above: 12 };
/** Smallest distance to the edge of the screen. */
const EDGE = 8;

/**
 * A small hint for a control: on hover, keyboard focus and tap. It floats over
 * the page, so nothing moves when it appears.
 */
export function Tooltip({ id, text, position = "fixed", inset = false, fill = false, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  // Screen coordinates of a hint placed at the pointer; `null` puts it under the control.
  const [point, setPoint] = useState<{ left: number; top: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const pointerType = useRef("");
  const followsCursor = position === "cursor";

  function stopTimer() {
    window.clearTimeout(timer.current);
  }

  function close() {
    stopTimer();
    setOpen(false);
  }

  function openUnderControl() {
    stopTimer();
    setPoint(null);
    setOpen(true);
  }

  function openAtPointer(x: number, y: number) {
    const hint = document.getElementById(id);
    if (!hint) return;

    const { offsetWidth: width, offsetHeight: height } = hint;
    const { clientWidth, clientHeight } = document.documentElement;
    // Beside the pointer and a little lower; flips to the other side near an edge.
    let left = x + CURSOR_OFFSET.right;
    if (left + width > clientWidth - EDGE) left = x - CURSOR_OFFSET.right - width;
    let top = y + CURSOR_OFFSET.below;
    if (top + height > clientHeight - EDGE) top = y - CURSOR_OFFSET.above - height;

    setPoint({ left: Math.max(EDGE, left), top: Math.max(EDGE, top) });
    setOpen(true);
  }

  // Every mouse movement hides the hint and restarts the wait.
  function waitForRest(event: ReactPointerEvent) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    close();
    timer.current = window.setTimeout(() => openAtPointer(clientX, clientY), REST_DELAY);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;

    const hide = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    // A tap elsewhere: touch browsers do not always move focus away.
    const onPointerDown = (event: PointerEvent) => {
      const wrapper = document.getElementById(id)?.parentElement?.parentElement;
      if (!wrapper?.contains(event.target as Node)) hide();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    // A hint at the pointer would stay behind when the page scrolls under it.
    if (point) window.addEventListener("scroll", hide, { passive: true });
    // Under a large control the hint can end up below the screen.
    else if (followsCursor) document.getElementById(id)?.scrollIntoView({ block: "nearest" });

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", hide);
    };
  }, [open, point, followsCursor, id]);

  const handlers = followsCursor
    ? {
        onPointerEnter: waitForRest,
        onPointerMove: waitForRest,
        onPointerLeave: (event: ReactPointerEvent) => {
          if (event.pointerType === "mouse") close();
        },
        onPointerDownCapture: (event: ReactPointerEvent) => {
          pointerType.current = event.pointerType;
        },
        // Keyboard only: a click or tap also focuses, and is handled below.
        onFocus: (event: { target: Element }) => {
          if (event.target.matches(":focus-visible")) openUnderControl();
        },
        onClickCapture: (event: { clientX: number; clientY: number }) => {
          stopTimer();
          if (pointerType.current === "mouse") openAtPointer(event.clientX, event.clientY);
          else openUnderControl();
        },
      }
    : {
        onMouseEnter: openUnderControl,
        onMouseLeave: close,
        onFocus: openUnderControl,
        // Capture: a disabled Button stops the click before it bubbles.
        onClickCapture: openUnderControl,
      };

  const visibility = open ? "visible opacity-100" : "invisible opacity-0";

  return (
    <span className={`relative ${fill ? "flex flex-col" : "inline-flex"}`} onBlur={close} {...handlers}>
      {children}
      {/* Under the control, the padding lets the pointer move onto the hint. */}
      <span
        className={
          point
            ? `pointer-events-none fixed z-20 transition-opacity motion-reduce:transition-none ${visibility}`
            : `absolute top-full left-1/2 z-20 -translate-x-1/2 pt-3 ${inset ? "-mt-4" : "-mt-2"} transition-all motion-reduce:transition-none ${visibility}`
        }
        style={point ?? undefined}
      >
        {/* Pointer towards the control, touching it. Not used next to the cursor. */}
        {point ? null : (
          <svg
            aria-hidden="true"
            viewBox="0 0 8 8"
            fill="currentColor"
            className="absolute top-3 left-1/2 size-2 -translate-x-1/2 -translate-y-full text-ink-muted"
          >
            <path d="M0 8 4 4l4 4z" />
          </svg>
        )}
        <span
          id={id}
          role="tooltip"
          className="block whitespace-nowrap rounded-control bg-ink-muted p-2 font-sans text-tooltip text-canvas"
        >
          {text}
        </span>
      </span>
    </span>
  );
}
