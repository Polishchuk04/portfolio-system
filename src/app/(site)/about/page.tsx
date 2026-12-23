import type { Metadata } from "next";

import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About — Vladyslava Polishchuk",
  description:
    "Meet Vladyslava Polishchuk, a London-based UI/UX designer with a thoughtful approach to information architecture, intuitive navigation and digital experiences.",
});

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
