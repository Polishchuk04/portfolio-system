import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

import bookwormCover from "@/assets/bookwormhub-cover.png";
import fixitmateCover from "@/assets/fixitmate-cover.png";
import kidsPlaceCover from "@/assets/kids-place-cover.png";
import portrait from "@/assets/portrait.jpg";
import { Button } from "@/components/Button/Button";
import { Navigation } from "@/components/Navigation/Navigation";
import { TextLink } from "@/components/TextLink/TextLink";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { WorkCard } from "@/components/WorkCard/WorkCard";

const projects = [
  {
    title: "FixItMate",
    cover: fixitmateCover,
    description: "A mobile app that simplifies booking home services.",
  },
  {
    title: "BookwormHub",
    cover: bookwormCover,
    description: "A reading web service for adult readers.",
  },
  {
    title: "The KIDS Place",
    cover: kidsPlaceCover,
    description: "A redesigned website for a childcare centre.",
  },
];

const approachStages = [
  {
    title: "Understand",
    description:
      "I learn who the product is for, what people need to get done and where they get stuck.",
  },
  {
    title: "Structure",
    description:
      "I organise content and map user journeys, so that every feature has a clear place.",
  },
  {
    title: "Prototype",
    description:
      "I turn ideas into interactive prototypes, test them and refine what is unclear.",
  },
];

export default function Home() {
  // "Download CV" turns on by itself once public/cv.pdf is added (checked at build time).
  const cvHref = existsSync(join(process.cwd(), "public", "cv.pdf")) ? "/cv.pdf" : null;

  return (
    <>
      <div className="mx-auto max-w-layout px-layout-gutter">
        <div className="flex h-layout-header-height flex-col justify-center">
          <Navigation cvHref={cvHref} unavailable={["about", "contact"]} />
        </div>

        <main>
          <section className="flex flex-col gap-8 pt-layout-hero-top pb-layout-hero-bottom hero:flex-row hero:items-center hero:gap-layout-hero-gap">
            <div className="flex-1">
              <p className="mb-6 text-body text-ink">UI/UX Designer · Based in London</p>
              <h1 className="text-balance font-serif text-display text-accent">
                Making feature-rich digital products easier to navigate
              </h1>
              <p className="mt-8 max-w-lead text-lead text-ink">
                I help product teams create intuitive interfaces, simplify user journeys and bring
                ideas to life through interactive prototypes.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Button href="#work">Explore my work</Button>
                <TextLink disabled>Get in touch</TextLink>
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

          <section id="work" aria-labelledby="work-heading" className="border-t border-line pt-4 pb-8">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
              <h2 id="work-heading" className="font-serif text-heading text-accent">
                Selected work
              </h2>
              <TextLink disabled size="caption">
                View all projects
              </TextLink>
            </div>
            <ul className="grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <li key={project.title}>
                  <WorkCard {...project} />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="approach-heading" className="border-t border-line pt-6 pb-8">
            <h2 id="approach-heading" className="mb-6 font-serif text-heading text-accent">
              My design approach
            </h2>
            <ol className="mb-8 grid gap-6 lg:grid-cols-3">
              {approachStages.map((stage) => (
                <li key={stage.title} className="flex flex-col gap-2">
                  <h3 className="text-card-title text-ink">{stage.title}</h3>
                  <p className="text-caption text-ink-muted">{stage.description}</p>
                </li>
              ))}
            </ol>
            {/* No contact page yet: disabled, and only the Tooltip says why. */}
            <Tooltip id="approach-contact-hint" text="Coming soon">
              <Button disabled disabledReason="" aria-describedby="approach-contact-hint">
                Get in touch
              </Button>
            </Tooltip>
          </section>
        </main>
      </div>

      {/* The accent band spans the whole screen; its content keeps the page width and gutters. */}
      <footer className="bg-accent text-canvas">
        <div className="mx-auto max-w-layout px-layout-gutter py-8">
          <h2 className="font-serif text-heading font-normal">Have a project in mind?</h2>
          <p className="mt-2 text-body">Let’s talk about how I can help.</p>
          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-6">
            <p className="text-brand">Vladyslava Polishchuk</p>
            <p className="text-caption">UI/UX Designer · Based in London</p>
          </div>
        </div>
      </footer>
    </>
  );
}
