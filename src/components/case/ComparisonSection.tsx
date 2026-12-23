import { CaseSection } from "@/components/case/CaseSection";
import { EditorialHeader } from "@/components/case/EditorialHeader";
import { MediaCard } from "@/components/case/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import type { ComparisonContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type ComparisonSectionProps = ComparisonContent;

/** The old and the new version of one screen, side by side. */
export const ComparisonSection = ({ intro, cards }: ComparisonSectionProps) => (
  <CaseSection className="gap-8">
    <EditorialHeader {...intro} isTextOnTop />
    <ul className="grid gap-3 @2xl:grid-cols-2">
      {cards.map(({ image, label, text, isAfter }) => (
        <Reveal
          as="li"
          key={label}
          className="flex flex-col gap-4 bg-surface-subtle p-3 pb-6"
        >
          <MediaCard
            {...image}
            isInset
            tagVariant="dark"
            className="aspect-[456/320]"
          />
          <div className="flex flex-col gap-1.5 px-3">
            <h3
              className={classNames(
                "font-mulish text-badge font-bold tracking-wider uppercase",
                isAfter ? "text-case-accent-text" : "text-ink-secondary",
              )}
            >
              {label}
            </h3>
            <p className="text-body-lg">{text}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  </CaseSection>
);
