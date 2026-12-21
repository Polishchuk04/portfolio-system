"use client";

import { usePathname } from "next/navigation";

import { TextLink } from "@/components/TextLink/TextLink";
import { linkedinHref } from "@/lib/profiles";

/** Footer links. The one for the open page gets `aria-current`, like the menu in the header. */
export function FooterNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Footer" className="lg:justify-self-end">
      <ul className="flex flex-wrap items-center gap-x-6 md:gap-x-4 lg:flex-nowrap lg:gap-x-3 xl:gap-x-4">
        <li>
          <TextLink tone="light" size="body" arrow="none" href="/about" current={pathname === "/about"}>
            About
          </TextLink>
        </li>
        <li>
          <TextLink tone="light" size="body" arrow="none" href="/contact" current={pathname === "/contact"}>
            Contact
          </TextLink>
        </li>
        <li>
          <TextLink compact tone="light" size="body" href={linkedinHref}>
            LinkedIn
          </TextLink>
        </li>
      </ul>
    </nav>
  );
}
