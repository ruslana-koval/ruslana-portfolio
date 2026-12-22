import { CaseSection } from "@/components/case/CaseSection";
import { PosterHeader } from "@/components/case/PosterHeader";
import { SwatchCards } from "@/components/case/SwatchCards";
import { TypeSpecimen } from "@/components/case/TypeSpecimen";
import type { SonoStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type ColourTypeSectionProps = SonoStudy["colourAndType"] & {
  className?: string;
};

export const ColourTypeSection = ({
  intro,
  typeface,
  swatches,
  className,
}: ColourTypeSectionProps) => (
  <CaseSection className={classNames("gap-4", className)}>
    <PosterHeader {...intro} variant="quiet" />
    <TypeSpecimen {...typeface} />
    <SwatchCards swatches={swatches} />
  </CaseSection>
);
