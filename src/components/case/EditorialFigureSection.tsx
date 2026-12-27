import { CaseFigure } from "@/components/case/CaseFigure";
import { CaseSection } from "@/components/case/CaseSection";
import { EditorialHeader } from "@/components/case/EditorialHeader";
import type {
  CaseSectionId,
  EditorialIntro,
  FigureContent,
} from "@/content/cases/types";

type EditorialFigureSectionProps = {
  intro: EditorialIntro;
  figure: FigureContent;
  id?: CaseSectionId;
  isFullBleed?: boolean;
  titleClassName?: string;
  /** Has to include the gap between the header and the picture. */
  className?: string;
};

/** Serif header followed by one large picture or video. */
export const EditorialFigureSection = ({
  intro,
  figure,
  id,
  isFullBleed,
  titleClassName,
  className = "gap-10 @3xl:gap-16",
}: EditorialFigureSectionProps) => (
  <CaseSection id={id} className={className}>
    <EditorialHeader {...intro} titleClassName={titleClassName} />
    <CaseFigure {...figure} isFullBleed={isFullBleed} hasOwnRatio />
  </CaseSection>
);
