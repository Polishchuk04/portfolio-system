import { RevealWords } from "@/components/motion/RevealWords";
import { PointIcon, pointIcon } from "@/components/sections/PointIcon";

const facts = [
  {
    title: "Technology",
    text: "Alongside design, I study Computer Science, with an interest in",
    result: "Cybersecurity and its role in digital products.",
  },
  {
    title: "Personal interests",
    text: "Outside my studies and design, I like to spend my free time",
    result: "Reading and exploring new places & cultures.",
  },
];

export function AboutFacts() {
  return (
    <section
      id="about-facts"
      aria-labelledby="about-facts-heading"
      className="border-t border-line pt-8 pb-layout-section-gap"
    >
      <h2
        data-reveal="text"
        id="about-facts-heading"
        className="text-caption uppercase text-ink-muted"
      >
        Beyond design
      </h2>

      <div className="mt-6 lg:flex lg:items-end lg:gap-8">
        <p data-reveal="words" className="font-serif text-display font-normal text-accent lg:w-3/5 lg:shrink-0">
          <RevealWords>Digital products should be both</RevealWords> <em>
            <RevealWords>usable and</RevealWords> <span className="block lg:inline"><RevealWords>secure.</RevealWords></span>
          </em>
        </p>
        {/* Below lg the note sits under the statement: a short arrow rises to the last word, with the note beside it. From lg a wide arrow sweeps from the note to the statement. */}
        <p data-reveal="text" className="mt-2 flex items-end font-serif text-card-title font-normal italic text-ink-muted lg:mt-0 lg:shrink-0 lg:flex-col lg:items-start lg:gap-2 lg:pb-4">
          <span className="order-1 whitespace-nowrap lg:order-none lg:pl-6">equally important</span>
          {/* Nudges the arrow 16px further right; gives way on the narrowest screens. */}
          <span aria-hidden="true" className="w-4 lg:hidden" />
          {/* Invisible copy of the last word: it puts the arrow under the end of the statement without a fixed offset. */}
          <span aria-hidden="true" className="invisible h-0 shrink-0 text-display lg:hidden">
            secur
          </span>
          <svg
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mr-2 size-8 shrink-0 text-accent lg:hidden"
          >
            <path d="M30 22C17 22 8 15 8 3M3 9l5-6 5 6" />
          </svg>
          <span aria-hidden="true" className="hidden shrink-0 text-accent lg:flex">
            {/* One sweeping arrow drawn across two 32px halves. */}
            <svg
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-8 shrink-0"
            >
              <path d="M62 1C61 13 52 23 36 25.5C24 27 10 25.5 2 22M10.4 18.7L2 22L5.3 30.4" />
            </svg>
            <svg
              viewBox="32 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-8 shrink-0"
            >
              <path d="M62 1C61 13 52 23 36 25.5C24 27 10 25.5 2 22M10.4 18.7L2 22L5.3 30.4" />
            </svg>
          </span>
        </p>
      </div>

      <ul className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-0">
        {facts.map((fact, index) => (
          <li data-reveal="text" key={fact.title} className="flex flex-col">
            <div className="flex items-center gap-2">
              <PointIcon path={pointIcon(fact.title)!} />
              <h3 className="font-serif text-heading font-normal text-accent">
                {fact.title}
              </h3>
            </div>
            <div aria-hidden="true" className="mt-4 flex h-2 items-center">
              {/* The lead-in puts the middle of the dot under the middle of the icon. */}
              <span className={`h-px w-2 shrink-0 ${index > 0 ? "lg:bg-line" : ""}`} />
              <span className="size-2 shrink-0 rounded-full bg-accent" />
              <span data-reveal-line="" className="h-px flex-1 bg-line" />
            </div>
            <p className="mt-6 text-body text-ink lg:pr-8">{fact.text}</p>
            <p className="mt-6 flex items-start gap-2 font-serif text-lead italic text-accent lg:pr-8">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="mt-2 size-4 shrink-0"
              >
                <path d="M3 1v5a3 3 0 0 0 3 3h8M11 6l3 3-3 3" />
              </svg>
              {fact.result}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
