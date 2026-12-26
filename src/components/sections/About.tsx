import Image from "next/image";

import claudeMark from "@/assets/claude-mark.png";
import illustratorMark from "@/assets/illustrator-mark.png";
import photoshopMark from "@/assets/photoshop-mark.png";
import { RevealWords } from "@/components/motion/RevealWords";
import { TextLink } from "@/components/TextLink/TextLink";

function FigmaMark() {
  return (
    <svg viewBox="0 0 38 57" fill="currentColor" aria-hidden="true" className="h-8 w-6">
      <path d="M19 0H9.5a9.5 9.5 0 0 0 0 19H19zM19 19H9.5a9.5 9.5 0 0 0 0 19H19zM19 38H9.5a9.5 9.5 0 1 0 9.5 9.5z" />
      <path
        className="opacity-60"
        d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19zM38 28.5a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0z"
      />
    </svg>
  );
}

const tools = [
  { name: "Figma", mark: <FigmaMark /> },
  { name: "Photoshop", mark: <Image src={photoshopMark} alt="" sizes="32px" className="size-8" /> },
  { name: "Illustrator", mark: <Image src={illustratorMark} alt="" sizes="32px" className="size-8" /> },
  { name: "Claude Code", mark: <Image src={claudeMark} alt="" sizes="32px" className="size-8" /> },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line pt-8 pb-layout-section-gap">
      <p data-reveal="text" className="text-caption uppercase text-ink-muted">About me</p>
      <h2 data-reveal="words" id="about-heading" className="mt-2 font-serif text-display font-normal text-accent">
        <span className="block"><RevealWords>Before the interface,</RevealWords></span>{" "}
        <em className="mt-4 block">
          <RevealWords>there is a task to</RevealWords>{" "}
          <span data-reveal-word="" className="relative mt-4 block w-fit whitespace-nowrap md:mt-0 md:ml-4 md:inline-block">
            understand.
            <span aria-hidden="true" className="pointer-events-none absolute -inset-x-6 -top-3 -bottom-4">
              <svg
                viewBox="0 0 200 80"
                preserveAspectRatio="none"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-full"
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  d="M46 1C60 4 76 3 92 3C160 0 199 14 199 40C199 66 163 78 100 78C35 78 1 66 1 41C1 19 22 7 78 9"
                />
              </svg>
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-full ml-4 hidden flex-col items-start md:flex"
            >
              <span className="-rotate-6 font-serif text-card-title tracking-normal text-ink-muted">
                start here
              </span>
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-8 translate-x-3 translate-y-2"
              >
                <path d="M22 2C31 13 26 24 5 28M13 20L4 28L14 31" />
              </svg>
            </span>
          </span>
        </em>
      </h2>

      <div className="mt-8 grid gap-4 lg:grid-cols-5">
        <div data-reveal="text" className="flex flex-col rounded-card bg-surface p-6 lg:col-span-3">
          <h3 className="text-caption uppercase text-ink-muted">
            My focus
          </h3>
          <div className="mt-3 flex flex-col gap-3 text-body text-ink">
            <p>
              My work focuses on information architecture, navigation and interactive prototyping
              for web platforms and mobile applications.
            </p>
            <p>
              My process starts with understanding the <em className="font-serif text-lead leading-6 font-normal italic text-accent">people using a product</em>, moves into
              structuring content and user flows, and ends with interactive prototypes I test and
              refine.
            </p>
          </div>
          <div className="mt-4 border-t border-line pt-4">
            <h4 className="text-caption text-ink-muted">TOOLS</h4>
            <ul className="mt-3 flex flex-wrap gap-6">
              {tools.map((tool) => (
                <li key={tool.name} className="flex flex-col items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center text-accent"
                  >
                    {tool.mark}
                  </span>
                  <span className="text-caption text-ink-muted">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <div data-reveal="text" className="rounded-card bg-surface p-6 lg:flex-1">
            <h3 className="text-caption uppercase text-ink-muted">
              How I think
            </h3>
            <div className="mt-3 flex flex-col gap-3 text-body text-ink">
              <p>
                I pay attention to how information is organised, how users move through an
                interface, and where they might get confused.
              </p>
              <p>
                I look for <em className="font-serif text-lead leading-6 font-normal italic text-accent">simpler ways to design interactions</em>{" "}
                without losing functionality and stay open to feedback.
              </p>
            </div>
          </div>

          <div data-reveal="text" className="flex items-center justify-between gap-4 rounded-card bg-accent p-6 text-canvas">
            <div className="flex flex-col gap-2">
              <h3 className="text-caption">EDUCATION</h3>
              <p className="text-card-title">UI/UX Design</p>
            </div>
            <p className="font-serif text-heading font-normal">GoIT</p>
          </div>
        </div>
      </div>

      <div data-reveal="text" className="mt-6">
        <TextLink href="/about" arrow="right">
          More about me
        </TextLink>
      </div>
    </section>
  );
}
