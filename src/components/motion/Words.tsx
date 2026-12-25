import { Fragment } from "react";

/** The later words of a long heading start together, so that the heading is in place in time. */
const LAST_STEP = 6;

/**
 * Splits a piece of a heading into words for the first-screen entrance (`globals.css`). The spaces
 * stay real, so the text reads and wraps as before. `start` is the number of words before this piece.
 */
export function Words({ children, start = 0 }: { children: string; start?: number }) {
  return children.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      <span data-intro="word" data-intro-step={Math.min(start + index, LAST_STEP)} className="inline-block">
        {word}
      </span>
    </Fragment>
  ));
}
