"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type TooltipProps = {
  /** Id of the hint. Put it in `aria-describedby` of the control inside. */
  id: string;
  /** Short hint text. */
  text: string;
  /**
   * `fixed`: under the control. `cursor`: next to a resting mouse pointer, for large
   * areas; with the mouse right on a text, fixed under that text. Keyboard and touch
   * get it under the control.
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

/** Height of the triangle, between a text and the hint fixed under it. */
const ARROW = 8;

/** Box of the text under the pointer inside `root`, or `null` when the pointer is not on a text. */
function textBoxAt(root: Element, x: number, y: number) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement?.closest('[role="tooltip"]')) continue;
    range.selectNodeContents(node);
    const onText = Array.from(range.getClientRects()).some(
      (line) => x >= line.left && x <= line.right && y >= line.top && y <= line.bottom,
    );
    if (onText) return range.getBoundingClientRect();
  }
  return null;
}

/**
 * A small hint for a control: on hover, keyboard focus and tap. It floats over
 * the page, so nothing moves when it appears.
 */
export function Tooltip({ id, text, position = "fixed", inset = false, fill = false, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  // Screen coordinates of a hint placed at the pointer, or (`arrow`) under a text;
  // `null` puts it under the control.
  const [point, setPoint] = useState<{ left: number; top: number; arrow?: boolean } | null>(null);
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

  /** Puts the hint under the pointed text. `false` if there is no text or no room. */
  function openUnderText(root: Element, x: number, y: number) {
    const hint = document.getElementById(id);
    const box = hint && textBoxAt(root, x, y);
    if (!hint || !box) return false;

    const { offsetWidth: width, offsetHeight: height } = hint;
    const { clientWidth, clientHeight } = document.documentElement;
    const top = box.bottom + ARROW;
    if (top + height > clientHeight - EDGE) return false;

    const centred = box.left + box.width / 2 - width / 2;
    const left = Math.max(EDGE, Math.min(centred, clientWidth - EDGE - width));
    stopTimer();
    setPoint({ left, top, arrow: true });
    setOpen(true);
    return true;
  }

  // On a text the hint is fixed under it at once. Elsewhere every mouse movement
  // hides it and restarts the wait.
  function waitForRest(event: ReactPointerEvent) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    if (openUnderText(event.currentTarget, clientX, clientY)) return;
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
        onClickCapture: (event: { currentTarget: Element; clientX: number; clientY: number }) => {
          stopTimer();
          const { currentTarget, clientX, clientY } = event;
          if (pointerType.current !== "mouse") openUnderControl();
          else if (!openUnderText(currentTarget, clientX, clientY)) openAtPointer(clientX, clientY);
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
        style={point ? { left: point.left, top: point.top } : undefined}
      >
        {/* Pointer towards the control or text, touching it. Not used next to the cursor. */}
        {point && !point.arrow ? null : (
          <svg
            aria-hidden="true"
            viewBox="0 0 8 8"
            fill="currentColor"
            className={`absolute ${point ? "top-0" : "top-3"} left-1/2 size-2 -translate-x-1/2 -translate-y-full text-ink-muted`}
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
