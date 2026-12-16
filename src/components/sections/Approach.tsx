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

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="border-t border-line pt-6 pb-layout-section-gap">
      <h2 id="approach-heading" className="mb-6 font-serif text-heading text-accent">
        My design approach
      </h2>
      <ol className="grid gap-6 lg:grid-cols-3">
        {approachStages.map((stage) => (
          <li key={stage.title} className="flex flex-col gap-2">
            <h3 className="text-card-title text-ink">{stage.title}</h3>
            <p className="text-caption text-ink-muted">{stage.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
