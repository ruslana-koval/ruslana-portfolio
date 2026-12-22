import { CaseSection } from "@/components/case/CaseSection";
import { Reveal } from "@/components/ui/Reveal";
import type { FactsContent } from "@/content/cases/types";

type FactsSectionProps = FactsContent & { className?: string };

/** Row of project facts with a short summary below. */
export const FactsSection = ({ facts, text, className }: FactsSectionProps) => (
  <CaseSection className={className}>
    <Reveal className="flex flex-col gap-10">
      <dl className="grid grid-cols-2 gap-6 @3xl:grid-cols-4">
        {facts.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col gap-2 border-t border-glass-dark-rim pt-4"
          >
            <dt className="text-body-sm leading-tight text-ink-muted">
              {label}
            </dt>
            <dd className="text-list leading-tight font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="max-w-190 text-lead text-on-cover @3xl:text-statement @3xl:leading-normal @3xl:font-normal">
        {text}
      </p>
    </Reveal>
  </CaseSection>
);
