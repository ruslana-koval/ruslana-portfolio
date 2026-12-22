import { CaseTag } from "@/components/case/CaseTag";
import { SplitHeader } from "@/components/case/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { EditorialIntro } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type EditorialHeaderProps = EditorialIntro & {
  /** Long text starts next to the tag, not next to the heading. */
  isTextOnTop?: boolean;
  titleClassName?: string;
};

/** Section header with a serif heading and a tag in a thin frame. */
export const EditorialHeader = ({
  tag,
  title,
  paragraphs,
  isTextOnTop = false,
  titleClassName,
}: EditorialHeaderProps) => {
  const text = paragraphs.map((paragraph) => (
    <p key={paragraph}>{paragraph}</p>
  ));
  const heading = (
    <h2
      className={classNames(
        "font-times text-editorial text-case-ink",
        titleClassName,
      )}
    >
      {title}
    </h2>
  );

  if (isTextOnTop) {
    return (
      <SplitHeader
        tag={tag}
        tagVariant="outline"
        heading={heading}
        className="@3xl:grid-cols-[20.625rem_minmax(0,1fr)]"
        textClassName="font-mulish text-article font-medium"
      >
        {text}
      </SplitHeader>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {tag && (
        <Reveal>
          <CaseTag variant="outline">{tag}</CaseTag>
        </Reveal>
      )}
      <SplitHeader
        heading={heading}
        className="@3xl:grid-cols-[minmax(0,33.25rem)_minmax(0,22.75rem)] @3xl:justify-between"
        textClassName="font-mulish text-base leading-relaxed font-medium text-ink-secondary"
      >
        {text}
      </SplitHeader>
    </div>
  );
};
