"use client";

import { usePathname } from "next/navigation";
import { useState, ViewTransition } from "react";

/**
 * A crossfade between the pages of the site. This mark takes no height and changes its width with
 * every new address. React fades the whole screen (`globals.css`) only when something inside a
 * boundary changes size; otherwise it cancels the transition and the new page just appears. So the
 * mark stays in the flow (not absolute or `sr-only`) and keeps its element (no `key`). The page
 * itself stays outside the boundary: it is not remounted and nothing moves.
 */
export function PageCrossfade() {
  const pathname = usePathname();
  const [mark, setMark] = useState({ pathname, wide: false });
  if (mark.pathname !== pathname) setMark({ pathname, wide: !mark.wide });

  return (
    <ViewTransition>
      <span aria-hidden="true" className={mark.wide ? "block h-0 w-3" : "block h-0 w-2"} />
    </ViewTransition>
  );
}
