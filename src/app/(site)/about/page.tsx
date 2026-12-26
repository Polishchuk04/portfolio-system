import type { Metadata } from "next";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About — Vladyslava Polishchuk",
  description:
    "Meet Vladyslava Polishchuk, a London-based UI/UX designer. Discover my design philosophy, professional experience and creative approach.",
});

export default function AboutPage() {
  return (
    <main>
      <ScrollReveal>
        <AboutIntro />
        <AboutExperience />
        <AboutFacts />
        <AboutCta />
      </ScrollReveal>
    </main>
  );
}
