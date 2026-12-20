import bookwormCover from "@/assets/bookwormhub-cover.png";
import fixitmateCover from "@/assets/fixitmate-cover.png";
import kidsPlaceCover from "@/assets/kids-place-cover.png";
import { TextLink } from "@/components/TextLink/TextLink";
import { WorkCard } from "@/components/WorkCard/WorkCard";

// Deferred until weeks 5–6: not rendered on the home page yet (see docs/homepage.md).
const projects = [
  {
    title: "FixItMate",
    cover: fixitmateCover,
    description: "A mobile app that simplifies booking home services.",
  },
  {
    title: "BookwormHub",
    cover: bookwormCover,
    description: "A reading web service for adult readers.",
  },
  {
    title: "The KIDS Place",
    cover: kidsPlaceCover,
    description: "A redesigned website for a childcare centre.",
  },
];

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line pt-6 pb-layout-section-gap">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
        <h2 id="work-heading" className="font-serif text-heading text-accent">
          Selected work
        </h2>
        <TextLink disabled size="caption" arrow="right">
          View all projects
        </TextLink>
      </div>
      <ul className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.title}>
            <WorkCard {...project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
