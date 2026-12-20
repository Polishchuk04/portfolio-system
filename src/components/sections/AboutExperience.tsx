export function AboutExperience() {
  return (
    <section
      id="about-experience"
      aria-labelledby="about-experience-heading"
      className="border-t border-line pt-8 pb-layout-section-gap"
    >
      <div>
        <h2 id="about-experience-heading" className="text-caption uppercase text-ink-muted">
          Experience
        </h2>
      </div>
      <div className="mt-8 flex flex-col gap-8">
        <p className="font-serif text-display font-normal text-accent lg:w-3/5">
          I design for clarity across mobile <em>and web.</em>
        </p>
        <div className="flex max-w-lead flex-col gap-4 text-lead text-ink">
          <p>
            My portfolio projects cover three products: FixItMate, a mobile app for finding home
            services; BookwormHub, a web service for readers; and a redesign of the website for The
            KIDS Place, a children&apos;s centre.
          </p>
          <p>
            I focus on <em className="italic text-accent">clear structure and navigation</em> that
            fit each product and its audience.
          </p>
        </div>
      </div>
    </section>
  );
}
