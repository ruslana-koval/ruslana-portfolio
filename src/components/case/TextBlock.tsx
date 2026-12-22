import { Reveal } from "@/components/ui/Reveal";
import type { TextBlockContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type TextBlockProps = TextBlockContent & { className?: string };

/** Heading with a narrow column of text under it. */
export const TextBlock = ({ title, paragraphs, className }: TextBlockProps) => (
  <Reveal className={classNames("flex flex-col gap-4 font-mulish", className)}>
    <h2 className="text-editorial text-case-ink">{title}</h2>
    <div className="flex flex-col gap-4 text-note text-ink-secondary">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  </Reveal>
);
