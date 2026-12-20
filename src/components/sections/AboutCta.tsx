import { Button } from "@/components/Button/Button";

export function AboutCta() {
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-text"
      className="flex flex-col items-start gap-6 border-t border-line pt-8 pb-layout-section-gap lg:flex-row lg:items-center lg:justify-between"
    >
      <p id="about-cta-text" className="font-serif text-heading font-normal text-ink">
        Looking for a designer for your product team?{" "}
        <em className="italic text-accent">I&apos;d be glad to talk.</em>
      </p>
      <div className="w-full md:w-auto lg:shrink-0">
        <Button href="/#contact" fullWidth>
          Get in touch
        </Button>
      </div>
    </section>
  );
}
