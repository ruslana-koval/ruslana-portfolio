import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { PhoneFigure } from "@/components/case/PhoneFigure";
import { PosterHeader } from "@/components/case/PosterHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { KeyDecisionContent } from "@/content/cases/types";

type KeyDecisionSectionProps = KeyDecisionContent;

export const KeyDecisionSection = ({
  intro,
  phones,
  takeaway,
}: KeyDecisionSectionProps) => (
  <CaseSection className="gap-10 @3xl:mt-10">
    <PosterHeader {...intro} />
    <div className="grid gap-10 @2xl:grid-cols-3 @2xl:gap-6 @4xl:gap-13">
      {phones.map((phone) => (
        <PhoneFigure key={phone.image.src} {...phone} />
      ))}
    </div>
    <Reveal className="flex flex-col gap-3 border-t border-line-faint pt-6 @2xl:flex-row @2xl:gap-6">
      <CaseTag variant="mono">{takeaway.tag}</CaseTag>
      <p className="max-w-195 text-lead leading-snug">{takeaway.text}</p>
    </Reveal>
  </CaseSection>
);
