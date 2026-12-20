"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { scrollTopOnHome } from "@/lib/scroll-top";

/** The footer name: a link to the top of the home page, also when the home page is already open. */
export function HomeLink({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      onClick={(event) => scrollTopOnHome(event, pathname)}
      className="inline-flex min-h-12 items-center justify-self-start text-brand font-normal underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
    >
      {children}
    </Link>
  );
}
