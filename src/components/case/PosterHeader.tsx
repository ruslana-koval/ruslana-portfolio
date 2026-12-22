import { SplitHeader } from "@/components/case/SectionHeader";
import type { PosterIntro } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type PosterHeaderProps = PosterIntro & {
  /** Long text starts next to the tag instead of ending with the heading. */
  isTextOnTop?: boolean;
};

/** Section header with a large two-tone heading in capitals. */
export const PosterHeader = ({
  tag,
  title,
  titleAccent,
  paragraphs,
  isTextOnTop = false,
}: PosterHeaderProps) => (
  <SplitHeader
    tag={tag}
    tagVariant="mono"
    className={classNames(
      "@3xl:justify-between",
      isTextOnTop
        ? "@3xl:grid-cols-[minmax(0,32.5rem)_minmax(0,28.25rem)]"
        : "@3xl:grid-cols-[minmax(0,32.5rem)_minmax(0,25rem)] @3xl:items-end",
    )}
    textClassName="text-base leading-relaxed text-ink-body"
    heading={
      <h2 className="font-oswald text-impact-sm uppercase @3xl:text-impact">
        {title} <span className="block text-case-accent">{titleAccent}</span>
      </h2>
    }
  >
    {paragraphs.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
  </SplitHeader>
);
