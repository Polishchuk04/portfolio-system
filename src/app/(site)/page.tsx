import type { Metadata } from "next";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";

// Only the canonical address: title and share tags come from the (site) layout. Not set there, or the 404 page would inherit it.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <ScrollReveal>
        <Hero />
        <About />
        <SelectedWork />
        <Approach />
        <Contact />
      </ScrollReveal>
    </main>
  );
}
