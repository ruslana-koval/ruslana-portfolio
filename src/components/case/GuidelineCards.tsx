import { MediaCard } from "@/components/case/MediaCard";
import type { GuidelineContent } from "@/content/cases/types";

type GuidelineCardsProps = GuidelineContent["cards"];

/** Two cards from the interface. The front one overlaps the back one. */
export const GuidelineCards = ({ back, front }: GuidelineCardsProps) => (
  <div className="relative ml-auto aspect-[435/383] w-full max-w-120 @3xl:mt-[5.5cqw] @3xl:w-[38.4cqw] @3xl:max-w-none">
    <div className="absolute bottom-0 left-0 w-[55%]">
      <MediaCard
        image={back}
        className="aspect-[239/311] border border-case-ink"
      />
    </div>
    <div className="absolute top-0 right-0 w-[57.8%]">
      <MediaCard image={front} className="aspect-[251/299]" />
    </div>
  </div>
);
