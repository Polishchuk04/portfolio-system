import { Fragment } from "react";

/**
 * Splits a piece of a section heading into words for `ScrollReveal`; the heading itself is marked
 * `data-reveal="words"`. The spaces stay real, so the text reads and wraps as before.
 */
export function RevealWords({ children }: { children: string }) {
  return children.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      {word ? (
        <span data-reveal-word="" className="inline-block">
          {word}
        </span>
      ) : null}
    </Fragment>
  ));
}
