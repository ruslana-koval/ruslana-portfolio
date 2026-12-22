import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { OtherProjectsContent } from "@/content/cases/types";
import { getProject } from "@/content/projects";
import { jetbrainsMono } from "@/fonts/cases";
import { classNames } from "@/lib/class-names";

type OtherProjectsSectionProps = OtherProjectsContent;

export const OtherProjectsSection = ({
  tag,
  title,
  slugs,
}: OtherProjectsSectionProps) => (
  <CaseSection className={classNames(jetbrainsMono.variable, "gap-10")}>
    <div className="flex flex-col gap-2.5">
      <CaseTag className="uppercase">{tag}</CaseTag>
      <h2 className="text-display-sm">{title}</h2>
    </div>
    <ul className="grid gap-3 @xl:grid-cols-2">
      {slugs.map((slug) => (
        <li key={slug}>
          <ProjectCard project={getProject(slug)} />
        </li>
      ))}
    </ul>
  </CaseSection>
);
