import { CaseSection } from "@/components/case/CaseSection";
import { Glow } from "@/components/case/Glow";
import { PhoneFigure } from "@/components/case/PhoneFigure";
import { PosterHeader } from "@/components/case/PosterHeader";
import type { SonoStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PhonesSectionProps = SonoStudy["idea"] & { className?: string };

/** App screens in a row. The glow behind them reaches the next section. */
export const PhonesSection = ({
  intro,
  phones,
  className,
}: PhonesSectionProps) => (
  <CaseSection
    id="idea"
    className={classNames("relative isolate gap-12 @3xl:gap-18", className)}
  >
    <Glow className="top-[66%] left-1/2 h-125 w-full max-w-150 -translate-x-1/2 bg-case-ember/60 blur-glow-lg" />
    <PosterHeader {...intro} variant="quiet" isTextOnTop />
    <div className="grid gap-12 @2xl:grid-cols-3 @2xl:gap-5 @4xl:gap-10">
      {phones.map((phone) => (
        <PhoneFigure key={phone.image.src} {...phone} isCaptionGlass />
      ))}
    </div>
  </CaseSection>
);
