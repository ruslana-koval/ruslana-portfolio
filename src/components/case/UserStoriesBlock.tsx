import { CaseTag } from "@/components/case/CaseTag";
import { MediaCard } from "@/components/case/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import type { ResearchContent } from "@/content/cases/types";

type UserStoriesBlockProps = ResearchContent["userStories"];

export const UserStoriesBlock = ({
  tag,
  title,
  text,
  stories,
  board,
}: UserStoriesBlockProps) => (
  <div className="grid items-center gap-8 @3xl:grid-cols-[468fr_474fr] @3xl:gap-10">
    <Reveal className="flex flex-col items-start gap-3">
      <CaseTag>{tag}</CaseTag>
      <h3 className="text-h3">{title}</h3>
      <p className="text-body-lg text-ink-muted">{text}</p>
      <p className="pt-3 text-body-sm font-medium text-ink-muted">
        {stories.label}
      </p>
      <ul className="flex w-full flex-col divide-y divide-line text-body">
        {stories.items.map((story) => (
          <li
            key={story.tag}
            className="grid gap-x-4 gap-y-0.5 py-2.5 @sm:grid-cols-[4.75rem_1fr]"
          >
            <span className="font-semibold">{story.tag} </span>
            <span className="text-ink-body">{story.text}</span>
          </li>
        ))}
      </ul>
    </Reveal>
    <MediaCard {...board} hasBorder className="aspect-square" />
  </div>
);
