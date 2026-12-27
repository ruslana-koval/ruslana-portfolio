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
  navId?: CaseSectionId;
  isFullBleed?: boolean;
  titleClassName?: string;
  /** Has to include the gap between the header and the picture. */
  className?: string;
};

/** Serif header followed by one large picture or video. */
export const EditorialFigureSection = ({
  intro,
  figure,
  navId,
  isFullBleed,
  titleClassName,
  className = "gap-10 @3xl:gap-16",
}: EditorialFigureSectionProps) => (
  <CaseSection navId={navId} className={className}>
    <EditorialHeader {...intro} titleClassName={titleClassName} />
    <CaseFigure {...figure} isFullBleed={isFullBleed} hasOwnRatio />
  </CaseSection>
);
