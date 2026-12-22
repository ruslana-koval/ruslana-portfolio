import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag, type CaseTagVariant } from "@/components/case/CaseTag";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import type { OtherProjectsContent } from "@/content/cases/types";
import { getProject } from "@/content/projects";
import { jetbrainsMono } from "@/fonts/cases";
import { classNames } from "@/lib/class-names";

type OtherProjectsSectionProps = OtherProjectsContent & {
  tagVariant?: CaseTagVariant;
};

export const OtherProjectsSection = ({
  tag,
  title,
  slugs,
  tagVariant,
}: OtherProjectsSectionProps) => (
  <CaseSection className={classNames(jetbrainsMono.variable, "gap-10")}>
    <Reveal className="flex flex-col gap-2.5">
      <CaseTag variant={tagVariant} className="uppercase">{tag}</CaseTag>
      <h2 className="text-display-sm">{title}</h2>
    </Reveal>
    <ul className="grid gap-3 @xl:grid-cols-2">
      {slugs.map((slug) => (
        <Reveal as="li" key={slug}>
          <ProjectCard project={getProject(slug)} />
        </Reveal>
      ))}
    </ul>
  </CaseSection>
);
