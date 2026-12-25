import Image from "next/image";

import portrait from "@/assets/portrait.jpg";
import { Words } from "@/components/motion/Words";

export function AboutIntro() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-heading"
      className="flex flex-col gap-8 pt-layout-hero-top pb-layout-section-gap lg:flex-row lg:items-center lg:gap-layout-hero-gap"
    >
      <div className="flex-1">
        <h1
          id="about-intro-heading"
          className="text-balance font-serif text-display text-accent"
        >
          <Words>Helping people</Words>{" "}
          <em className="block italic">
            <Words start={2}>find their way</Words>
          </em>{" "}
          <Words start={5}>through digital products</Words>
        </h1>
        <div data-intro="text" className="mt-8 flex max-w-lead flex-col gap-6 text-lead text-ink">
          <p>
            I&apos;m{" "}
            <em className="font-serif text-heading leading-6 font-normal italic text-accent">
              Vladyslava Polishchuk
            </em>
            , a{" "}
            <em className="font-serif text-heading leading-6 font-normal italic text-accent">
              UI/UX designer
            </em>{" "}
            based in London. I design the structure of digital products:{" "}
            <em className="font-serif text-heading leading-6 font-normal italic text-accent">
              navigation, user flows
            </em>{" "}
            and{" "}
            <em className="font-serif text-heading leading-6 font-normal italic text-accent">
              the logic
            </em>{" "}
            that connects them.
          </p>
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          <p>
            I&apos;m particularly interested in where users lose their way and
            how interface design can help. I&apos;m{" "}
            <em className="font-serif text-heading leading-6 font-normal italic text-accent">
              ready to join a product team
            </em>{" "}
            and to deepen my practice in UI/UX and product design.
          </p>
        </div>
      </div>
      <Image
        src={portrait}
        data-intro="image"
        alt="Portrait of Vladyslava Polishchuk, smiling slightly with her chin resting on her hand, in a black coat by a window onto a tree-lined street."
        sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, (max-width: 24rem) 100vw, 24rem"
        preload
        className="aspect-portrait h-auto w-full max-w-portrait shrink-0 rounded-card object-cover md:w-1/2 lg:w-1/3 lg:max-w-none"
      />
    </section>
  );
}
