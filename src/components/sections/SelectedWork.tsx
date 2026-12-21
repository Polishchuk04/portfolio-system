import { WorkCards } from "@/components/sections/WorkCards";
import { TextLink } from "@/components/TextLink/TextLink";
import { getPublishedWork } from "@/lib/work";

/** Home page preview of the published cases. The cards come from Keystatic (Work), in Order. */
export async function SelectedWork() {
  const cases = await getPublishedWork();
  if (cases.length === 0) return null;

  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line pt-8 pb-layout-section-gap">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-caption uppercase text-ink-muted">Selected work</p>
          <h2 id="work-heading" className="mt-2 text-balance font-serif text-display font-normal text-accent">
            Design that solves <em>real problems</em>
          </h2>
        </div>
        <TextLink href="/work" size="caption" arrow="right">
          View all projects
        </TextLink>
      </div>
      <div className="mt-8">
        <WorkCards cases={cases.slice(0, 3)} />
      </div>
    </section>
  );
}
