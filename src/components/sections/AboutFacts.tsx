const facts = [
  {
    title: "Technology",
    text: "Alongside design, I study Computer Science, with an interest in",
    result: "Cybersecurity and its role in digital products.",
  },
  {
    title: "Personal interests",
    text: "Outside my studies and design, I like to spend my free time",
    result: "Reading and exploring new places and cultures.",
  },
];

export function AboutFacts() {
  return (
    <section
      id="about-facts"
      aria-labelledby="about-facts-heading"
      className="mb-layout-section-gap rounded-card border border-line px-6 pt-8 pb-8 lg:px-8"
    >
      <h2 id="about-facts-heading" className="text-caption uppercase text-ink-muted">
        Beyond design
      </h2>

      <div className="mt-6 lg:flex lg:items-end lg:gap-8">
        <p className="font-serif text-display font-normal text-accent lg:w-3/5 lg:shrink-0">
          Digital products should be both <em>usable and secure.</em>
        </p>
        {/* Straight arrow pointing at the statement: up below lg, left from lg. */}
        <p className="mt-4 flex items-center justify-end gap-2 lg:mt-0 lg:pb-2 font-serif text-card-title italic text-ink-muted">
          <span aria-hidden="true" className="flex shrink-0 flex-col items-center text-accent lg:flex-row">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 shrink-0 rotate-90 lg:rotate-0"
            >
              <path d="M10 3L3 8l7 5M3 8h13" />
            </svg>
            {/* Shaft drawn as SVG so it has the same 1.5px stroke as the head. */}
            <svg viewBox="0 0 16 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-4 lg:hidden">
              <path d="M8 0V32" />
            </svg>
            <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="hidden h-4 w-8 lg:block">
              <path d="M0 8H32" />
            </svg>
          </span>
          equally important
        </p>
      </div>

      <ul className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-0">
        {facts.map((fact) => (
          <li key={fact.title} className="flex flex-col">
            <h3 className="font-serif text-heading font-normal text-accent">{fact.title}</h3>
            <div aria-hidden="true" className="mt-4 flex h-2 items-center">
              <span className="size-2 shrink-0 rounded-full bg-accent" />
              <span className="h-px flex-1 bg-line" />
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
