import { SplitHeader } from "@/components/case/SectionHeader";
import { SurveyChart } from "@/components/case/SurveyChart";
import { Carousel } from "@/components/ui/Carousel";
import { CountUp } from "@/components/ui/CountUp";
import type { ResearchContent } from "@/content/cases/types";

type SurveyBlockProps = ResearchContent["survey"];

export const SurveyBlock = ({
  tag,
  value,
  unit,
  text,
  carousel,
  charts,
}: SurveyBlockProps) => (
  <div className="flex flex-col gap-6 @3xl:pt-26">
    <SplitHeader
      tag={tag}
      heading={
        <h3 className="flex flex-col gap-3">
          <span className="text-stat">
            <CountUp value={value} />{" "}
          </span>
          <span className="text-body-lg text-ink-muted">{unit}</span>
        </h3>
      }
    >
      <p>{text}</p>
    </SplitHeader>
    {/* Two charts fill the column. The next one shows in the page margin,
        which the row also covers. */}
    <Carousel
      {...carousel}
      items={charts.map((chart) => ({
        key: chart.question,
        content: <SurveyChart {...chart} />,
        className: "w-[88cqw] @2xl:w-[calc(50cqw-0.375rem)]",
      }))}
      viewportClassName="-mr-5 rounded-l-content max-sm:-ml-5 max-sm:scroll-pl-5 max-sm:rounded-none max-sm:pl-5 sm:-mr-10 xl:-mr-gutter"
      // `after` plus the gap is the page margin behind the last card.
      trackClassName="gap-3 after:w-2 after:shrink-0 sm:after:w-7 xl:after:w-[calc(var(--spacing-gutter)-0.75rem)]"
    />
  </div>
);
