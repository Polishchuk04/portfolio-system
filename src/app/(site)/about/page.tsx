import type { Metadata } from "next";

import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";

export const metadata: Metadata = {
  title: "About — Vladyslava Polishchuk",
  description: "About Vladyslava Polishchuk, a UI/UX designer based in London.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutIntro />
      <AboutExperience />
      <AboutFacts />
      <AboutCta />
    </main>
  );
}
