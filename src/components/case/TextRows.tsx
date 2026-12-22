import { CaseSection } from "@/components/case/CaseSection";
import { Reveal } from "@/components/ui/Reveal";
import type { TextBlockContent } from "@/content/cases/types";

type TextRowsProps = { rows: TextBlockContent[] };

/** Short topics with the name on the left and the text on the right. */
export const TextRows = ({ rows }: TextRowsProps) => (
  <CaseSection className="gap-10.5 font-mulish">
    {rows.map(({ title, paragraphs }) => (
      <Reveal
        key={title}
        className="grid gap-4 @3xl:grid-cols-[20.625rem_minmax(0,1fr)] @3xl:gap-6"
      >
        <h3 className="text-editorial-sm text-case-ink">{title}</h3>
        <div className="flex flex-col gap-4 text-article font-medium">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    ))}
  </CaseSection>
);
