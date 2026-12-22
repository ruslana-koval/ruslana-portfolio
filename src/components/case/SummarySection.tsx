import { CaseSection } from "@/components/case/CaseSection";
import { MascotNote } from "@/components/case/MascotNote";
import { SectionHeader } from "@/components/case/SectionHeader";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import type { SummaryContent } from "@/content/cases/types";

type SummarySectionProps = SummaryContent;

export const SummarySection = ({
  mascot,
  metrics,
  ...intro
}: SummarySectionProps) => (
  <CaseSection>
    {/* One reveal for both, because the mascot leans over the card. */}
    <Reveal className="flex flex-col">
      {mascot && <MascotNote {...mascot} />}
      <div className="flex flex-col gap-6 rounded-cover bg-surface-subtle p-5 pt-10 sm:p-8 sm:pt-12">
        <SectionHeader {...intro} />
        <ul className="grid gap-3 @sm:grid-cols-2 @3xl:grid-cols-4">
          {metrics.map(({ value, caption }) => (
            <Reveal
              as="li"
              key={value}
              className="flex flex-col gap-1.5 rounded-3xl bg-surface p-5"
            >
              <p className="text-metric">
                <CountUp value={value} />
              </p>
              <p className="text-body-sm text-ink-muted">{caption}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Reveal>
  </CaseSection>
);
