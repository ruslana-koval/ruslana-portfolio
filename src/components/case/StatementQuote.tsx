import { CaseSection } from "@/components/case/CaseSection";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseSectionId, StatementQuoteContent } from "@/content/cases/types";

type StatementQuoteProps = StatementQuoteContent & { id?: CaseSectionId };

/** Large centred statement between two sections. */
export const StatementQuote = ({ text, note, id }: StatementQuoteProps) => (
  <CaseSection id={id}>
    <Reveal className="flex flex-col gap-8 text-center text-balance">
      <h2 className="font-times text-editorial text-case-ink @3xl:text-editorial-lg">
        {text}
      </h2>
      {note && (
        <p className="font-mulish text-body-lg leading-relaxed font-medium text-case-accent-text">
          {note}
        </p>
      )}
    </Reveal>
  </CaseSection>
);
