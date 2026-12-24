import { existsSync } from "node:fs";
import { join } from "node:path";

import type { ReactNode } from "react";

import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { inter, playfairDisplay } from "./fonts";
import "./globals.css";

// Root document of the public site: header, page container, footer.
// Shared by the (site) layout and global-not-found, so unmatched URLs look the same.
export function SiteShell({ children, banner }: { children: ReactNode; banner?: ReactNode }) {
  // "Download CV" turns on by itself once public/cv.pdf is added (checked at build time).
  const cvHref = existsSync(join(process.cwd(), "public", "cv.pdf")) ? "/cv.pdf" : null;

  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <div className="mx-auto w-full max-w-layout flex-1 px-layout-gutter">
          {banner}
          <Header cvHref={cvHref} />
          {children}
        </div>
        {/* Outside the page container: the accent band spans the whole screen. */}
        <Footer />
      </body>
    </html>
  );
}
