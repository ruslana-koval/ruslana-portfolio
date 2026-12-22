import { CaseSection } from "@/components/case/CaseSection";
import { ProjectCard, ProjectCardStatic } from "@/components/ui/ProjectCard";
import type { OtherProjectsContent } from "@/content/cases/types";
import { getProject } from "@/content/projects";
import { jetbrainsMono } from "@/fonts/cases";
import { classNames } from "@/lib/class-names";

type OtherProjectsSectionProps = OtherProjectsContent;

/** Two large cards, then rows of three. */
const LARGE = "@xl:col-span-3";
const SMALL = "@xl:col-span-3 @3xl:col-span-2 @xl:@max-3xl:last:col-span-6";

export const OtherProjectsSection = ({
  eyebrow,
  title,
  slugs,
  unlinked,
}: OtherProjectsSectionProps) => (
  <CaseSection className={classNames(jetbrainsMono.variable, "gap-10")}>
    <div className="flex flex-col gap-2.5">
      <p className="font-mono text-label-caps font-normal text-case-accent-ring uppercase">
        {eyebrow}
      </p>
      <h2 className="text-display-sm">{title}</h2>
    </div>
    <ul className="grid gap-3 @xl:grid-cols-6">
      {slugs.map((slug, index) => (
        <li key={slug} className={index < 2 ? LARGE : SMALL}>
          <ProjectCard project={getProject(slug)} />
        </li>
      ))}
      {unlinked.map((project) => (
        <li key={project.title} className={SMALL}>
          <ProjectCardStatic {...project} />
        </li>
      ))}
    </ul>
  </CaseSection>
);
