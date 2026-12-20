import type { MouseEvent } from "react";

/**
 * Click handler for links to "/". Next.js does not scroll when the link points to the page that is already open,
 * so on the home page the link scrolls to the very top itself; from other pages the router does it.
 */
export function scrollTopOnHome(event: MouseEvent<HTMLAnchorElement>, pathname: string | null) {
  if (pathname !== "/" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  window.scrollTo({ top: 0 });
}
