import { CaseFigure } from "@/components/case/CaseFigure";
import { CaseSection } from "@/components/case/CaseSection";
import { PosterHeader } from "@/components/case/PosterHeader";
import type { FigureContent, PosterIntro } from "@/content/cases/types";

type PosterFigureSectionProps = {
  intro: PosterIntro;
  figure: FigureContent;
  isFullBleed?: boolean;
  /** Has to include the gap between the header and the picture. */
  className?: string;
};

/** Poster header followed by one large picture or video. */
export const PosterFigureSection = ({
  intro,
  figure,
  isFullBleed,
  className = "gap-10",
}: PosterFigureSectionProps) => (
  <CaseSection className={className}>
    <PosterHeader {...intro} />
    <CaseFigure {...figure} isFullBleed={isFullBleed} hasOwnRatio />
  </CaseSection>
);
