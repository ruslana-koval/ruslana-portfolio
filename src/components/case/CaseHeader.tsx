import Image from "next/image";
import { CaseNav } from "@/components/case/CaseNav";
import { IconLink } from "@/components/ui/IconLink";
import type { CaseImage, CaseStudy } from "@/content/cases/types";
import { getProjectHref, PROJECTS, type Project } from "@/content/projects";

type CaseHeaderProps = {
  project: Project;
  category: string;
  logo?: CaseImage;
  nav: CaseStudy["nav"];
};

/** Neighbours in the project list. The list loops, so both always exist. */
const getNeighbours = (project: Project) => {
  const index = PROJECTS.indexOf(project);
  return {
    previous: PROJECTS.at(index - 1) ?? project,
    next: PROJECTS[(index + 1) % PROJECTS.length],
  };
};

/**
 * Glass bar that floats over the hero and follows the scroll. The sticky box
 * has no height, so the hero starts at the top of the card, under the bar.
 */
export const CaseHeader = ({
  project,
  category,
  logo,
  nav,
}: CaseHeaderProps) => {
  const { previous, next } = getNeighbours(project);

  return (
    <div className="sticky top-0 z-20 h-0">
      <div className="px-2 pt-2 md:px-5.25 md:pt-4">
        <div className="glass-rim rounded-pill bg-glass bg-sheen shadow-glass-panel backdrop-blur-glass not-supports-backdrop-filter:bg-surface">
          <div className="grid items-center gap-3 p-1.5 md:grid-cols-[1fr_auto_1fr] md:pr-3 md:pl-5">
            <p className="hidden items-center gap-1.5 text-body md:flex">
              {logo && (
                <Image {...logo} alt={logo.alt} className="size-6.25" />
              )}
              <span className="font-semibold">{project.title}</span>
              <span className="font-medium max-xl:hidden">{category}</span>
            </p>
            <CaseNav items={nav} />
            <div className="hidden justify-end gap-1.5 md:flex">
              <IconLink
                icon="chevron-left"
                label={`Previous project: ${previous.title}`}
                href={getProjectHref(previous)}
                variant="glass"
              />
              <IconLink
                icon="chevron-right"
                label={`Next project: ${next.title}`}
                href={getProjectHref(next)}
                variant="glass"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
