import { CaseSection } from "@/components/case/CaseSection";
import { TextBlock } from "@/components/case/TextBlock";
import type { TopicContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type TopicsSectionProps = {
  topics: TopicContent[];
  /** Side by side on wide screens instead of one under another. */
  isInColumns?: boolean;
  className?: string;
};

/** Short texts with headings and no pictures. */
export const TopicsSection = ({
  topics,
  isInColumns = false,
  className,
}: TopicsSectionProps) => (
  <CaseSection className={className}>
    <div
      className={classNames("grid gap-10", isInColumns && "@2xl:grid-cols-2")}
    >
      {topics.map((topic) => (
        <TextBlock key={topic.title} {...topic} variant="sans" />
      ))}
    </div>
  </CaseSection>
);
