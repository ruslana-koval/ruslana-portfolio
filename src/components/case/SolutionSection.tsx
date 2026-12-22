import { Fragment } from "react";
import { CaseSection } from "@/components/case/CaseSection";
import { ChangeCard } from "@/components/case/ChangeCard";
import { SectionHeader } from "@/components/case/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { SolutionContent } from "@/content/cases/types";

type SolutionSectionProps = SolutionContent;

/**
 * Before and after cards. They stay in pairs in the page order; on wide
 * screens every pair becomes a column.
 */
export const SolutionSection = ({
  intro,
  labels,
  changes,
}: SolutionSectionProps) => (
  <CaseSection id="solution" className="gap-7">
    <SectionHeader {...intro} />
    <ul className="grid gap-3 @lg:grid-cols-2 @3xl:grid-flow-col @3xl:grid-cols-4 @3xl:grid-rows-[auto_auto]">
      {changes.map(({ topic, before, after }) => (
        <Fragment key={topic}>
          <Reveal as="li">
            <ChangeCard topic={topic} label={labels.before} {...before} />
          </Reveal>
          <Reveal as="li">
            <ChangeCard topic={topic} label={labels.after} {...after} isAfter />
          </Reveal>
        </Fragment>
      ))}
    </ul>
  </CaseSection>
);
