import { CaseSection } from "@/components/case/CaseSection";
import { PhoneFigure } from "@/components/case/PhoneFigure";
import { PosterHeader } from "@/components/case/PosterHeader";
import type { CourtSpaceStudy } from "@/content/cases/types";

type SystemStatesSectionProps = CourtSpaceStudy["systemStates"];

export const SystemStatesSection = ({
  intro,
  phones,
}: SystemStatesSectionProps) => (
  <CaseSection className="gap-10">
    <PosterHeader {...intro} isTextOnTop />
    <div className="grid gap-10 rounded-cover border border-line-night bg-surface-subtle px-5 py-12 @2xl:grid-cols-3 @2xl:gap-6 @4xl:gap-10">
      {phones.map((phone) => (
        <PhoneFigure key={phone.image.src} {...phone} isCaptionCentred />
      ))}
    </div>
  </CaseSection>
);
