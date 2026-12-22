import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { DecisionPanel } from "@/components/case/DecisionPanel";
import { InsightCard } from "@/components/case/InsightCard";
import type { InsightsContent } from "@/content/cases/types";

type InsightsSectionProps = InsightsContent;

export const InsightsSection = ({
  tag,
  title,
  stats,
  decisions,
}: InsightsSectionProps) => (
  <CaseSection className="gap-7">
    <div className="flex flex-col items-start gap-3">
      <CaseTag>{tag}</CaseTag>
      <h2 className="text-h3">{title}</h2>
    </div>
    <div className="flex flex-col gap-3">
      <ul className="grid gap-3 @md:grid-cols-2 @3xl:grid-cols-4">
        {stats.map((stat) => (
          <InsightCard key={stat.value} {...stat} />
        ))}
      </ul>
      <DecisionPanel {...decisions} />
    </div>
  </CaseSection>
);
