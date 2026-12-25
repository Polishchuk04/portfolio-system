"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

/**
 * A crossfade between the pages of the site. A new address replaces this invisible mark, which makes
 * React run the navigation as a view transition; the page itself changes outside the boundary, so the
 * whole screen fades (`globals.css`). Wrapping the page instead would move the old one into the new
 * one's place when the reader had scrolled.
 */
export function PageCrossfade() {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname}>
      <span aria-hidden="true" className="sr-only" />
    </ViewTransition>
  );
}
