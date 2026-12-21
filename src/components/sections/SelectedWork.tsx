import { WorkCards } from "@/components/sections/WorkCards";
import { TextLink } from "@/components/TextLink/TextLink";
import { getPublishedWork } from "@/lib/work";

/** Home page preview of the published cases. The cards come from Keystatic (Work), in Order. */
export async function SelectedWork() {
  const cases = await getPublishedWork();
  if (cases.length === 0) return null;

  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line pt-6 pb-layout-section-gap">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id="work-heading" className="font-serif text-heading text-accent">
          Selected work
        </h2>
        <TextLink href="/work" size="caption" arrow="right">
          View all projects
        </TextLink>
      </div>
      <WorkCards cases={cases.slice(0, 3)} />
    </section>
  );
}
