import { RevealWords } from "@/components/motion/RevealWords";
import { PointIcon, pointIcon } from "@/components/sections/PointIcon";

const approachStages = [
  {
    title: "Understand",
    steps: ["Explore the problem", "Review existing solutions", "Identify what needs to change"],
    result: "A clearly defined problem",
  },
  {
    title: "Structure",
    steps: ["Define key screens", "Establish visual hierarchy", "Create wireframes"],
    result: "A coherent interface structure",
  },
  {
    title: "Prototype",
    steps: ["Connect screens", "Explore interaction states", "Test and refine prototypes"],
    result: "An interactive prototype",
  },
];

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="border-t border-line pt-8 pb-layout-section-gap">
      <p data-reveal="text" className="text-caption uppercase text-ink-muted">My design approach</p>
      <h2 data-reveal="words" id="approach-heading" className="mt-2 font-serif text-display font-normal text-accent">
        <RevealWords>From problem to</RevealWords> <em><RevealWords>prototype</RevealWords></em>
      </h2>

      <ol className="@container mt-8 grid gap-8 lg:grid-cols-3 lg:gap-0">
        {approachStages.map((stage, index) => {
          const last = index === approachStages.length - 1;
          const icon = pointIcon(stage.title);

          return (
            <li data-reveal="text" key={stage.title} className="flex flex-col">
              <span aria-hidden="true" className="font-serif text-card-title italic text-ink-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="mt-2 flex items-center gap-2">
                {icon ? <PointIcon path={icon} /> : null}
                <h3 className="font-serif text-heading font-normal text-accent">{stage.title}</h3>
              </div>

              {/* One hairline across all stages from lg, with a single arrowhead at the end. */}
              <div aria-hidden="true" className="mt-4 flex h-2 items-center">
                {/* The lead-in puts the middle of the dot under the middle of the icon. */}
                <span className={`h-px w-2 shrink-0 ${index > 0 ? "lg:bg-line" : ""}`} />
                <span className="size-2 shrink-0 rounded-full bg-accent" />
                <span data-reveal-line="" className="h-px flex-1 bg-line" />
                {last && (
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="-ml-3 hidden size-4 shrink-0 text-line lg:block"
                  >
                    <path d="M10 3l5 5-5 5" />
                  </svg>
                )}
              </div>

              <div className="flex flex-1 flex-col pt-6 lg:pr-8">
                <ul className="flex flex-col gap-3 text-body text-ink">
                  {stage.steps.map((step, stepIndex) => (
                    <li key={step} className="relative w-fit">
                      {step}
                      {/* Points back at testing. Hidden when the content is too narrow to fit the label; the label
                          takes two lines where one line would run into the side margins. */}
                      {last && stepIndex === stage.steps.length - 1 && (
                        <span className="absolute inset-y-0 left-full ml-2 hidden w-8 @xs:block">
                          <span className="absolute bottom-full left-0 -ml-2 translate-y-2 font-serif text-card-title whitespace-nowrap italic text-ink-muted md:left-full md:ml-4 md:translate-y-4 lg:left-0 lg:ml-0 lg:translate-y-2 xl:left-full xl:ml-4 xl:translate-y-4">
                            <span className="block md:inline lg:block @7xl:inline">review &amp;</span>{" "}
                            <span className="block md:inline lg:block @7xl:inline">improve</span>
                          </span>
                          <svg
                            viewBox="0 0 32 32"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="absolute top-0 left-0 size-8 overflow-visible text-accent"
                          >
                            <path d="M57 63C63 38 42 19 0 12M9 6L0 12L7 20" />
                          </svg>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex items-start gap-2 font-serif text-lead italic text-accent">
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
                  {stage.result}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
