import { RichText } from "@/components/case/RichText";
import { Reveal } from "@/components/ui/Reveal";
import type { RichTextPart } from "@/content/cases/types";

type PullQuoteProps = {
  lines: RichTextPart[][];
};

/** Large quote. On wide screens the lines break as in the content. */
export const PullQuote = ({ lines }: PullQuoteProps) => (
  <Reveal>
    <blockquote className="text-display-sm @3xl:text-pull-quote">
      {lines.map((parts, index) => (
        <span key={index} className="@3xl:block @3xl:first:pl-75">
          <RichText parts={parts} />{" "}
        </span>
      ))}
    </blockquote>
  </Reveal>
);
