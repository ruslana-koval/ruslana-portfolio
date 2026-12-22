import { CaseSection } from "@/components/case/CaseSection";
import { CaseTag } from "@/components/case/CaseTag";
import { EditorialHeader } from "@/components/case/EditorialHeader";
import { GuidelineCards } from "@/components/case/GuidelineCards";
import { GuidelineSwatches } from "@/components/case/GuidelineSwatches";
import { GuidelineTypeface } from "@/components/case/GuidelineTypeface";
import { FULL_BLEED } from "@/components/layout/ContentCard";
import { Reveal } from "@/components/ui/Reveal";
import type { TheCoatStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type GuidelineSectionProps = TheCoatStudy["designSystem"];

/**
 * Brand guideline sheet on a ruled grey board. Sizes in `cqw` are shares of
 * the board width, so the sheet keeps its composition on wide screens.
 */
export const GuidelineSection = ({
  intro,
  guideline: { eyebrow, typeface, note, cards, palette },
}: GuidelineSectionProps) => (
  <CaseSection id="design-system" className="gap-10 @3xl:gap-26">
    <EditorialHeader {...intro} />
    <div
      className={classNames(
        FULL_BLEED,
        "@container bg-case-board font-mulish text-case-ink",
      )}
    >
      <div className="px-4 @3xl:px-[3.7cqw]">
        <div className="relative border-x border-case-board-line pb-10 @3xl:pb-[6cqw]">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 hidden w-px bg-case-board-line @3xl:block"
          />
          <GuidelineTypeface eyebrow={eyebrow} {...typeface} />
          <div className="relative ml-4 grid gap-10 border-t border-case-board-line pt-10 pb-10 @3xl:ml-[1.7cqw] @3xl:grid-cols-2 @3xl:gap-0 @3xl:pt-[5cqw] @3xl:pb-[6.5cqw]">
            <Reveal className="flex flex-col gap-4 pr-4 @3xl:w-[49.6cqw] @3xl:pr-0">
              <span
                aria-hidden="true"
                className="mb-3 size-3.5 rounded-full bg-case-accent-soft"
              />
              <h3 className="text-badge tracking-wider uppercase">
                {note.label}
              </h3>
              <p className="text-lead font-medium @3xl:text-guide">
                {note.text}
              </p>
            </Reveal>
            <GuidelineCards {...cards} />
            <CaseTag
              variant="outline"
              isSmall
              isInherited
              className="@3xl:absolute @3xl:bottom-[6.5cqw] @3xl:left-0"
            >
              {palette.tag}
            </CaseTag>
          </div>
          <GuidelineSwatches swatches={palette.swatches} />
        </div>
      </div>
    </div>
  </CaseSection>
);
