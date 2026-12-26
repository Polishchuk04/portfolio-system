import Image from "next/image";

import portrait from "@/assets/portrait.jpg";
import { Button } from "@/components/Button/Button";
import { Words } from "@/components/motion/Words";

export function Hero() {
  return (
    <section id="hero" className="flex flex-col gap-8 pt-layout-hero-top pb-layout-section-gap hero:flex-row hero:items-center hero:gap-layout-hero-gap">
      <div className="flex-1">
        <p data-intro="text" className="mb-6 text-body text-ink">UI/UX Designer · Based in London</p>
        <h1 className="text-balance font-serif text-display text-accent">
          <Words>Making</Words>{" "}
          <span className="whitespace-nowrap">
            <Words start={1}>feature-rich</Words>
          </span>{" "}
          <Words start={2}>digital products easier to navigate</Words>
        </h1>
        <p data-intro="text" data-intro-step="1" className="mt-8 max-w-lead text-lead text-ink">
          I help product teams create intuitive interfaces, <em className="font-serif text-heading leading-6 font-normal italic text-accent">simplify user journeys</em> and bring ideas
          to life through interactive prototypes.
        </p>
        <div data-intro="action" className="mt-6 flex flex-wrap items-center gap-6">
          <Button href="#contact">Get in touch</Button>
        </div>
      </div>
      <Image
        src={portrait}
        data-intro="image"
        alt="Portrait of Vladyslava Polishchuk"
        sizes="(min-width: 75rem) 33vw, (max-width: 24rem) 100vw, 24rem"
        loading="eager"
        className="aspect-portrait h-auto w-full max-w-portrait shrink-0 self-center rounded-card object-cover hero:w-1/4"
      />
    </section>
  );
}
