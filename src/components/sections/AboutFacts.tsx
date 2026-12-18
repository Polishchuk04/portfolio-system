const facts = ["Travelling and getting to know new cultures", "Reading", "Learning French"];

export function AboutFacts() {
  return (
    <section
      id="about-facts"
      aria-labelledby="about-facts-heading"
      className="border-t border-line pt-8 pb-layout-section-gap"
    >
      <h2 id="about-facts-heading" className="font-serif text-heading font-normal text-accent">
        Beyond design
      </h2>
      <ul className="mt-4 grid gap-6 text-body text-ink lg:grid-cols-3">
        {facts.map((fact) => (
          <li key={fact} className="border-t border-line pt-4">
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}
