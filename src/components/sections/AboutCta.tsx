import { RevealWords } from "@/components/motion/RevealWords";
import { Button } from "@/components/Button/Button";

export function AboutCta() {
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-text"
      className="flex flex-col items-start gap-6 border-t border-line pt-8 pb-layout-section-gap lg:flex-row lg:items-end lg:justify-between"
    >
      <p
        data-reveal="words"
        id="about-cta-text"
        className="font-serif text-heading font-normal text-ink"
      >
        <RevealWords>Open to new opportunities in UI/UX and product design.</RevealWords>{" "}
        <em className="block text-display font-normal italic text-accent">
          <RevealWords>{"Let's connect."}</RevealWords>
        </em>
      </p>
      <div data-reveal="text" className="w-full md:w-auto lg:shrink-0">
        <Button href="/contact" fullWidth>
          Contact me
        </Button>
      </div>
    </section>
  );
}
