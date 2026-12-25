import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";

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
