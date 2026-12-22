import { SplitHeader } from "@/components/case/SectionHeader";
import type { PosterIntro } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

/** `poster` is set in capitals, `quiet` fades the second line of the heading. */
export type PosterHeaderVariant = "poster" | "quiet";

type PosterHeaderProps = PosterIntro & {
  /** Long text starts next to the tag instead of ending with the heading. */
  isTextOnTop?: boolean;
  variant?: PosterHeaderVariant;
};

/** Section header with a large two-tone heading. */
export const PosterHeader = ({
  tag,
  title,
  titleAccent,
  paragraphs,
  isTextOnTop = false,
  variant = "poster",
}: PosterHeaderProps) => {
  const isQuiet = variant === "quiet";

  return (
    <SplitHeader
      tag={tag}
      tagVariant={isQuiet ? "plain" : "mono"}
      className={classNames(
        "@3xl:justify-between",
        isQuiet && "@3xl:gap-10 @3xl:grid-cols-[minmax(0,32.5rem)_minmax(0,25.75rem)]",
        !isQuiet &&
          (isTextOnTop
            ? "@3xl:grid-cols-[minmax(0,32.5rem)_minmax(0,28.25rem)]"
            : "@3xl:grid-cols-[minmax(0,32.5rem)_minmax(0,25rem)]"),
        !isTextOnTop && "@3xl:items-end",
      )}
      textClassName={
        isQuiet
          ? "text-list leading-normal text-on-cover-meta"
          : "text-base leading-relaxed text-ink-body"
      }
      heading={
        <h2
          className={
            isQuiet
              ? "pt-1 text-two-tone-sm @3xl:text-two-tone"
              : "font-oswald text-impact-sm uppercase @3xl:text-impact"
          }
        >
          {title}{" "}
          <span
            className={classNames(
              "block",
              isQuiet ? "text-ink-faded" : "text-case-accent",
            )}
          >
            {titleAccent}
          </span>
        </h2>
      }
    >
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </SplitHeader>
  );
};
