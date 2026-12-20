import Image from "next/image";

import portrait from "@/assets/portrait.jpg";

export function AboutIntro() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-heading"
      className="flex flex-col gap-8 pt-layout-hero-top pb-layout-section-gap lg:flex-row lg:items-center lg:gap-layout-hero-gap"
    >
      <div className="flex-1">
        <h1 id="about-intro-heading" className="text-balance font-serif text-display text-accent">
          Helping people <em className="block italic">find their way</em> through digital products
        </h1>
        <div className="mt-8 flex max-w-lead flex-col gap-6 text-lead text-ink">
          <p>
            I&apos;m Vladyslava Polishchuk, a UX/UI designer based in London. I design the structure
            of digital products: navigation, user flows and the logic that connects them.
          </p>
          <p>
            I&apos;m particularly interested in where users lose their way and how interface design
            can help. I&apos;m ready to join a product team and to deepen my practice in UX/UI and
            product design.
          </p>
        </div>
      </div>
      <Image
        src={portrait}
        alt="Portrait of Vladyslava Polishchuk, smiling slightly with her chin resting on her hand, in a black coat by a window onto a tree-lined street."
        sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, (max-width: 24rem) 100vw, 24rem"
        className="aspect-portrait h-auto w-full max-w-portrait shrink-0 rounded-card object-cover md:w-1/2 lg:w-1/3 lg:max-w-none"
      />
    </section>
  );
}
