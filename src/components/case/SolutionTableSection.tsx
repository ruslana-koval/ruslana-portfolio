import { CaseSection } from "@/components/case/CaseSection";
import { PosterHeader } from "@/components/case/PosterHeader";
import { SolutionTable } from "@/components/case/SolutionTable";
import type { CourtSpaceStudy } from "@/content/cases/types";

type SolutionTableSectionProps = CourtSpaceStudy["solution"];

export const SolutionTableSection = ({
  intro,
  table,
}: SolutionTableSectionProps) => (
  <CaseSection id="solution" className="gap-10">
    <PosterHeader {...intro} />
    <SolutionTable {...table} />
  </CaseSection>
);
