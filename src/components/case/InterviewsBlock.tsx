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
  <div className="grid gap-3 @3xl:grid-cols-[minmax(0,474fr)_minmax(0,496fr)]">
    <MediaCard {...board} className="aspect-square" />
    <Reveal className="flex flex-col justify-between gap-16 rounded-cover bg-surface-subtle p-6 sm:p-8">
      <CaseTag>{tag}</CaseTag>
      <div className="flex flex-col gap-3">
        <h3 className="text-statement leading-normal font-semibold tracking-snug">{title}</h3>
        <p className="text-body-lg leading-normal tracking-snug text-ink-muted">{text}</p>
      </div>
    </Reveal>
  </div>
);
