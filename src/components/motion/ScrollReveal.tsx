"use client";

import { useRef, type ReactNode } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** What has already appeared in this visit, so that nothing plays a second time after coming back. */
const shown = new Set<string>();

// Slows down at the end, but not so sharply that the movement is over before it is seen.
const ease = "power2.out";

/**
 * The scroll position that brings the element to 80% of the screen, never past the end of the page.
 * Measured from the layout: the start offset of the animation must not move the trigger.
 */
function startOf(element: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return Math.min(top - window.innerHeight * 0.8, ScrollTrigger.maxScroll(window) - 1);
}

/**
 * Appearance on scroll for the elements below the first screen. Marks on server-rendered elements
 * inside, `data-reveal`:
 * - `text`: rises and fades in (lines marked `data-reveal-line` inside it are drawn);
 * - `words`: a heading whose words (`RevealWords`) come one after another;
 * - `line`: drawn from left to right;
 * - `image`: opens from a slightly smaller frame;
 * - `card`: a case card, 600ms, the next one in the row 100ms later.
 * Elements side by side appear in turn. What is already on screen is left alone, so nothing blinks,
 * and without JavaScript everything is simply visible. This wrapper adds no box of its own.
 */
export function ScrollReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const setUp = contextSafe!(() => {
        const marked = gsap.utils
          .toArray<HTMLElement>("[data-reveal]", root.current)
          // An element inside another marked one appears with it.
          .filter((element) => !element.parentElement?.closest("[data-reveal]"));

        const waiting: { element: HTMLElement; key: string; delay: number }[] = [];
        marked.forEach((element, index) => {
          const key = `${location.pathname}#${index}`;
          if (shown.has(key)) return;
          const { top } = element.getBoundingClientRect();
          if (top <= window.innerHeight) {
            shown.add(key);
            return;
          }
          // Its place among the marked neighbours in the same row.
          const inRow = waiting.filter(
            (other) =>
              other.element.parentElement === element.parentElement &&
              Math.abs(other.element.getBoundingClientRect().top - top) < 4,
          ).length;
          waiting.push({ element, key, delay: inRow * (element.dataset.reveal === "card" ? 0.1 : 0.25) });
        });

        gsap.matchMedia().add(
          { motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" },
          (context) => {
            // With reduced motion only the fade stays.
            const move = Boolean(context.conditions?.motion);

            for (const { element, key, delay } of waiting) {
              // Switching the setting runs this again: what has already appeared stays as it is.
              if (shown.has(key)) continue;
              const kind = element.dataset.reveal;
              const timeline = gsap.timeline({
                delay,
                defaults: { ease, duration: 0.8 },
                scrollTrigger: {
                  trigger: element,
                  start: () => startOf(element),
                  once: true,
                  onEnter: () => shown.add(key),
                },
              });

              if (kind === "card") {
                // An explicit end: a CSS animation may still be running on a card of the Work page.
                timeline.fromTo(
                  element,
                  { opacity: 0, y: move ? 32 : 0 },
                  // A gentler slow-down than the other blocks: the cards are large.
                  { opacity: 1, y: 0, duration: 0.6, ease: "sine.out", clearProps: "opacity,transform" },
                );
              } else if (kind === "words") {
                timeline.from(element.querySelectorAll("[data-reveal-word]"), {
                  opacity: 0,
                  y: move ? 48 : 0,
                  duration: 0.6,
                  stagger: { amount: 0.3 },
                  clearProps: "opacity,transform",
                });
              } else if (kind === "line" && move) {
                timeline.from(element, { scaleX: 0, transformOrigin: "left center", duration: 0.8, clearProps: "transform,transformOrigin" });
              } else if (kind === "image" && move) {
                timeline.fromTo(
                  element,
                  { opacity: 0, clipPath: "inset(20% 20% 20% 20% round 12px)" },
                  { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 0.8, clearProps: "opacity,clipPath" },
                );
              } else {
                timeline.from(element, { opacity: 0, y: move ? 64 : 0, scale: move ? 0.94 : 1, clearProps: "opacity,transform" });
              }

              const lines = element.querySelectorAll("[data-reveal-line]");
              if (move && lines.length > 0) {
                timeline.from(lines, { scaleX: 0, transformOrigin: "left center", duration: 0.8, clearProps: "transform,transformOrigin" }, 0.2);
              }
            }
          },
        );
      });

      // A frame later: after a navigation Next.js has by then scrolled to the top of the new page.
      const frame = requestAnimationFrame(() => setUp());
      return () => cancelAnimationFrame(frame);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
