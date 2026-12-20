import { existsSync } from "node:fs";
import { join } from "node:path";

import type { Metadata } from "next";

import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { inter, playfairDisplay } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vladyslava Polishchuk — UI/UX Designer",
  description: "Portfolio of Vladyslava Polishchuk, a UI/UX designer based in London.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // "Download CV" turns on by itself once public/cv.pdf is added (checked at build time).
  const cvHref = existsSync(join(process.cwd(), "public", "cv.pdf")) ? "/cv.pdf" : null;

  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <div className="mx-auto w-full max-w-layout flex-1 px-layout-gutter">
          <Header cvHref={cvHref} />
          {children}
        </div>
        {/* Outside the page container: the accent band spans the whole screen. */}
        <Footer />
      </body>
    </html>
  );
}
