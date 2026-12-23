import { CaseFigure } from "@/components/case/CaseFigure";
import { CaseSection } from "@/components/case/CaseSection";
import { TextBlock } from "@/components/case/TextBlock";
import type { CaseSectionId, TopicFigureContent } from "@/content/cases/types";

type TopicFigureSectionProps = TopicFigureContent & {
  id: CaseSectionId;
  isFullBleed?: boolean;
  textGapClassName?: string;
  /** Has to include the gap between the text and the picture. */
  className?: string;
};

/** Heading and text across the column, then one large picture or video. */
export const TopicFigureSection = ({
  id,
  intro,
  figure,
  isFullBleed,
  textGapClassName,
  className = "gap-10",
}: TopicFigureSectionProps) => (
  <CaseSection id={id} className={className}>
    <TextBlock {...intro} variant="sans" gapClassName={textGapClassName} />
    <CaseFigure {...figure} isFullBleed={isFullBleed} hasOwnRatio />
  </CaseSection>
);
