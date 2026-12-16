import { existsSync } from "node:fs";
import { join } from "node:path";

import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  // "Download CV" turns on by itself once public/cv.pdf is added (checked at build time).
  const cvHref = existsSync(join(process.cwd(), "public", "cv.pdf")) ? "/cv.pdf" : null;

  return (
    <>
      <div className="mx-auto max-w-layout px-layout-gutter">
        <Header cvHref={cvHref} />
        <main>
          <Hero />
          <About />
          <Approach />
          <Contact />
        </main>
      </div>
      {/* Outside the page container: the accent band spans the whole screen. */}
      <Footer />
    </>
  );
}
