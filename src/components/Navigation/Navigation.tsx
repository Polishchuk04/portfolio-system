"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent } from "react";

import { Button } from "@/components/Button/Button";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { scrollTopOnHome } from "@/lib/scroll-top";

const items = [
  { id: "work", label: "Work", href: "/work" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;

type NavigationProps = {
  /** Menu item to mark as current. By default the item whose page is open is marked, from the route. */
  active?: (typeof items)[number]["id"];
  /** Address of the CV file behind "Download CV". `null` while there is no file yet. */
  cvHref?: string | null;
  /** Menu items whose section does not exist yet: shown, but not links. */
  unavailable?: (typeof items)[number]["id"][];
  /** Menu items left out of the menu altogether, for example while their section is postponed. */
  hidden?: (typeof items)[number]["id"][];
};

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

const downloadIcon = (
  // The arrow grows on hover and keyboard focus of the nearest `group`, if there is one.
  <svg
    {...iconProps}
    className={`${iconProps.className} transition-transform duration-200 motion-safe:group-hover:scale-125 motion-safe:group-focus-within:scale-125`}
  >
    <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 14h10" />
  </svg>
);

// Short press feedback, mainly for touch screens, where there is no hover.
const pressed = "transition-states active:opacity-80";

const focusRing =
  "rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Site header: the name, the main menu and the CV download. On narrow screens
 * the menu collapses behind a button and opens over the page.
 */
export function Navigation({ active, cvHref = "/cv.pdf", unavailable = [], hidden = [] }: NavigationProps) {
  // `usePathname` is null where there is no router, such as in Storybook: then no item comes from the route.
  const pathname = usePathname() ?? "";
  // The menu is open only on the page where it was opened, so any change of route closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const setOpen = (value: boolean) => setOpenedAt(value ? pathname : null);
  const panelId = useId();
  // The page that is open, from the route. Items with an anchor are sections of the home page, never a page of their own.
  const routeItem = items.find(
    (item) => !item.href.includes("#") && (pathname === item.href || pathname.startsWith(`${item.href}/`)),
  );
  const currentId = active ?? routeItem?.id;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenedAt(null);
      toggleRef.current?.focus();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Tabbing out of the header closes the menu, so it never covers the focused element.
  function onBlur(event: FocusEvent<HTMLElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <header onBlur={onBlur} className="relative flex items-center justify-between gap-4 py-4 font-sans">
      {/* 48px tall hit area; the header centres it, so the name does not move. */}
      <Link href="/" onClick={(event) => scrollTopOnHome(event, pathname)} className={`inline-flex min-h-12 items-center text-brand text-accent ${pressed} ${focusRing}`}>
        Vladyslava Polishchuk
      </Link>

      <span className="lg:hidden">
        <Button
          ref={toggleRef}
          variant="secondary"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          <svg {...iconProps}>
            <path d="M2 4h12M2 8h12M2 12h12" />
          </svg>
        </Button>
      </span>

      <div
        id={panelId}
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full z-10 flex-col items-start gap-4 rounded-card border border-line bg-canvas p-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:p-0`}
      >
        <nav aria-label="Main">
          <ul className="flex flex-col items-start gap-2 lg:flex-row lg:items-center lg:gap-4">
            {items.filter((item) => !hidden.includes(item.id)).map((item) => {
              const current = item.id === currentId;

              if (unavailable.includes(item.id)) {
                return (
                  <li key={item.id}>
                    <Tooltip id={`${panelId}-${item.id}`} text="Coming soon" inset>
                      <span
                        role="link"
                        aria-disabled="true"
                        aria-describedby={`${panelId}-${item.id}`}
                        tabIndex={0}
                        className={`inline-flex min-h-12 cursor-not-allowed items-center px-3 text-body text-ink-muted ${focusRing}`}
                      >
                        {item.label}
                      </span>
                    </Tooltip>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`inline-flex min-h-12 items-center px-3 text-body text-accent underline decoration-1 underline-offset-8 ${pressed} ${focusRing} ${current ? "decoration-current" : "decoration-transparent hover:decoration-current"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Narrow menu: a plain row under a divider. Wide header: the secondary Button. */}
        <div className="mx-3 self-stretch border-t border-line pt-2 lg:hidden">
          {cvHref === null ? (
            // A wide row is a large object: the hint follows the resting pointer, as on a WorkCard.
            <Tooltip id={`${panelId}-cv-row`} text="Coming soon" position="cursor" fill>
              <span
                role="link"
                aria-disabled="true"
                aria-describedby={`${panelId}-cv-row`}
                tabIndex={0}
                className={`flex min-h-12 cursor-not-allowed items-center justify-between gap-4 text-body text-ink-muted ${focusRing}`}
              >
                Download CV
                {downloadIcon}
              </span>
            </Tooltip>
          ) : (
          <a
            href={cvHref}
            download
            onClick={() => setOpen(false)}
            className={`group flex min-h-12 items-center justify-between gap-4 text-body text-accent underline decoration-transparent decoration-1 underline-offset-8 hover:decoration-current ${pressed} ${focusRing}`}
          >
            Download CV
            {downloadIcon}
          </a>
          )}
        </div>

        {/* `group` drives the icon animation, so only the available button has it. */}
        <span className={`hidden lg:inline-flex ${cvHref === null ? "" : "group"}`}>
          {cvHref === null ? (
            <Tooltip id={`${panelId}-cv`} text="Coming soon">
              {/* Empty reason: the hint explains it, without a caption under the button. */}
              <Button variant="secondary" disabled disabledReason="" aria-describedby={`${panelId}-cv`}>
                Download CV
                {downloadIcon}
              </Button>
            </Tooltip>
          ) : (
            <Button href={cvHref} variant="secondary" download>
              Download CV
              {downloadIcon}
            </Button>
          )}
        </span>
      </div>
    </header>
  );
}
