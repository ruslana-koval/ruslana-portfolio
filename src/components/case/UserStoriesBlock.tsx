import { CaseTag } from "@/components/case/CaseTag";
import { MediaCard } from "@/components/case/MediaCard";
import type { ResearchContent } from "@/content/cases/types";

type UserStoriesBlockProps = ResearchContent["userStories"];

export const UserStoriesBlock = ({
  tag,
  title,
  text,
  board,
}: UserStoriesBlockProps) => (
  <div className="grid items-center gap-8 @3xl:grid-cols-[468fr_474fr] @3xl:gap-10">
    <div className="flex flex-col items-start gap-3">
      <CaseTag>{tag}</CaseTag>
      <h3 className="text-h3">{title}</h3>
      <p className="text-body-lg text-ink-muted">{text}</p>
    </div>
    <MediaCard {...board} hasBorder className="aspect-square" />
  </div>
);
