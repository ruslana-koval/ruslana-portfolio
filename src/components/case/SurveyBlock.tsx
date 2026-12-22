import { SplitHeader } from "@/components/case/SectionHeader";
import { SurveyChart } from "@/components/case/SurveyChart";
import type { ResearchContent } from "@/content/cases/types";

type SurveyBlockProps = ResearchContent["survey"];

export const SurveyBlock = ({
  tag,
  value,
  unit,
  text,
  charts,
}: SurveyBlockProps) => (
  <div className="flex flex-col gap-6 @3xl:pt-26">
    <SplitHeader
      tag={tag}
      heading={
        <h3 className="flex flex-col gap-3">
          <span className="text-stat">{value} </span>
          <span className="text-body-lg text-ink-muted">{unit}</span>
        </h3>
      }
    >
      <p>{text}</p>
    </SplitHeader>
    <div className="grid gap-3 @2xl:grid-cols-2">
      {charts.map((chart) => (
        <SurveyChart key={chart.question} {...chart} />
      ))}
    </div>
  </div>
);
