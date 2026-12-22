import { CaseTag } from "@/components/case/CaseTag";
import { MediaCard } from "@/components/case/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import type { ResearchContent } from "@/content/cases/types";

type InterviewsBlockProps = ResearchContent["interviews"];

export const InterviewsBlock = ({
  board,
  tag,
  title,
  text,
}: InterviewsBlockProps) => (
  <div className="grid gap-3 @3xl:grid-cols-[474fr_496fr]">
    <MediaCard {...board} className="aspect-square" />
    <Reveal className="flex flex-col justify-between gap-16 rounded-cover bg-surface-panel p-6 text-ink-inverse sm:p-8">
      <CaseTag>{tag}</CaseTag>
      <div className="flex flex-col gap-3">
        <h3 className="text-statement font-semibold">{title}</h3>
        <p className="text-body-lg leading-normal text-ink-tertiary">{text}</p>
      </div>
    </Reveal>
  </div>
);
