import { CaseSection } from "@/components/case/CaseSection";
import { FindingsBento } from "@/components/case/FindingsBento";
import { MediaCard } from "@/components/case/MediaCard";
import { ResultsTable } from "@/components/case/ResultsTable";
import { SectionHeader } from "@/components/case/SectionHeader";
import { TakeawayCard } from "@/components/case/TakeawayCard";
import type { TestingContent } from "@/content/cases/types";

type TestingSectionProps = TestingContent;

export const TestingSection = ({
  intro,
  results,
  heatmaps,
  findings,
  takeaways,
}: TestingSectionProps) => (
  <CaseSection id="testing" className="gap-8 @3xl:gap-10">
    <SectionHeader {...intro} />
    <ResultsTable {...results} />
    <div className="grid gap-6 @2xl:grid-cols-2">
      {heatmaps.map((heatmap) => (
        <MediaCard
          key={heatmap.tag}
          {...heatmap}
          isTagCaption
          isTagAlwaysVisible
          className="aspect-[474/405]"
        />
      ))}
    </div>
    <FindingsBento findings={findings} />
    <TakeawayCard {...takeaways} />
  </CaseSection>
);
