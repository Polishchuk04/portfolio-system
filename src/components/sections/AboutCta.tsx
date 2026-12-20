import { Button } from "@/components/Button/Button";

export function AboutCta() {
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-text"
      className="flex flex-col items-start gap-6 border-t border-line pt-8 pb-layout-section-gap lg:flex-row lg:items-end lg:justify-between"
    >
      <p
        id="about-cta-text"
        className="font-serif text-heading font-normal text-ink"
      >
        Open to new opportunities in UI/UX and product design.{" "}
        <em className="block text-display font-normal italic text-accent">
          Let&apos;s connect.
        </em>
      </p>
      <div className="w-full md:w-auto lg:shrink-0">
        <Button href="/#contact" fullWidth>
          Contact me
        </Button>
      </div>
    </section>
  );
}
