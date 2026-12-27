import Image from "next/image";
import { CaseHeaderBar } from "@/components/case/CaseHeaderBar";
import { CaseNav } from "@/components/case/CaseNav";
import { IconLink } from "@/components/ui/IconLink";
import type { CaseImage, CaseStudy } from "@/content/cases/types";
import { getProjectHref, PROJECTS, type Project } from "@/content/projects";

type CaseHeaderProps = {
  project: Project;
  category: string;
  logo?: CaseImage;
  nav: CaseStudy["nav"];
  isDark: boolean;
};

/** Neighbours in the project list. The list loops, so both always exist. */
const getNeighbours = (project: Project) => {
  const index = PROJECTS.indexOf(project);
  return {
    previous: PROJECTS.at(index - 1) ?? project,
    next: PROJECTS[(index + 1) % PROJECTS.length],
  };
};

/** Sticky bar with the name of the case, its sections and its neighbours. */
export const CaseHeader = ({
  project,
  category,
  logo,
  nav,
  isDark,
}: CaseHeaderProps) => {
  const { previous, next } = getNeighbours(project);

  return (
    <CaseHeaderBar isDark={isDark}>
      <div className="grid items-center gap-3 md:p-1.5 md:grid-cols-[1fr_auto_1fr] md:pr-3 md:pl-5">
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
    </CaseHeaderBar>
  );
};
