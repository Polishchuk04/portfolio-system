import Image from "next/image";

import portrait from "@/assets/portrait.jpg";
import { Button } from "@/components/Button/Button";

export function Hero() {
  return (
    <section id="hero" className="flex flex-col gap-8 pt-layout-hero-top pb-layout-section-gap hero:flex-row hero:items-center hero:gap-layout-hero-gap">
      <div className="flex-1">
        <p className="mb-6 text-body text-ink">UI/UX Designer · Based in London</p>
        <h1 className="text-balance font-serif text-display text-accent">
          Making <span className="whitespace-nowrap">feature-rich</span> digital products easier to navigate
        </h1>
        <p className="mt-8 max-w-lead text-lead text-ink">
          I help product teams create intuitive interfaces, simplify user journeys and bring ideas
          to life through interactive prototypes.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <Button href="#contact">Get in touch</Button>
        </div>
      </div>
      <Image
        src={portrait}
        alt="Portrait of Vladyslava Polishchuk"
        sizes="(min-width: 75rem) 33vw, (max-width: 24rem) 100vw, 24rem"
        loading="eager"
        className="aspect-portrait h-auto w-full max-w-portrait shrink-0 self-center rounded-card object-cover hero:w-1/4"
      />
    </section>
  );
}
