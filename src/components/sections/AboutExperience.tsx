import { RevealWords } from "@/components/motion/RevealWords";

const projects = [
  { name: "FixItMate", description: "Home services", type: "Mobile app" },
  { name: "BookwormHub", description: "Reading platform", type: "Web service" },
  {
    name: "The KIDS Place",
    description: "Children's centre",
    type: "Website redesign",
  },
];

export function AboutExperience() {
  return (
    <section
      id="about-experience"
      aria-labelledby="about-experience-heading"
      className="border-t border-line pt-8 pb-layout-section-gap"
    >
      <h2
        data-reveal="text"
        id="about-experience-heading"
        className="text-caption uppercase text-ink-muted"
      >
        Experience
      </h2>

      <p data-reveal="words" className="mt-6 font-serif text-display font-normal text-accent lg:w-3/5">
        <RevealWords>I design for clarity across mobile</RevealWords> <em><RevealWords>and web.</RevealWords></em>
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5 lg:gap-layout-hero-gap">
        <div className="flex min-w-0 max-w-lead flex-col gap-6 text-body text-ink lg:col-span-2">
          <p data-reveal="text">
            My portfolio spans mobile and web experiences across different
            products and audiences.
          </p>
          <span data-reveal="line" aria-hidden="true" className="h-px w-8 bg-accent" />
          <p data-reveal="text">
            I focus on{" "}
            <em className="font-serif text-lead leading-6 font-normal italic text-accent">
              clear structure and navigation
            </em>{" "}
            that fit each product and its audience.
          </p>
        </div>
        <ul className="min-w-0 lg:col-span-3">
          {projects.map((project) => (
            <li
              data-reveal="text"
              key={project.name}
              className="flex items-end justify-between gap-6 border-b border-line py-6 first:pt-0"
            >
              <div className="flex flex-col gap-2">
                <p className="text-caption uppercase text-ink-muted">
                  {project.type}
                </p>
                <h3 className="font-serif text-heading font-normal text-accent">
                  {project.name}
                </h3>
              </div>
              <p className="flex items-center gap-2 pb-2 text-body italic text-ink-muted">
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center text-accent"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4 shrink-0"
                  >
                    <path d="M10 3L3 8l7 5M3 8h13" />
                  </svg>
                  <svg
                    viewBox="0 0 32 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="hidden h-4 w-8 md:block"
                  >
                    <path d="M0 8H32" />
                  </svg>
                </span>
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
