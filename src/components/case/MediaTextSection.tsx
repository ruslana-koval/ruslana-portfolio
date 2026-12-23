import { CaseSection } from "@/components/case/CaseSection";
import { MediaCard } from "@/components/case/MediaCard";
import { TextBlock } from "@/components/case/TextBlock";
import type { MediaTextContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type MediaTextSectionProps = { rows: MediaTextContent[]; className?: string };

/** Rows with a picture on one side and its text on the other. */
export const MediaTextSection = ({
  rows,
  className,
}: MediaTextSectionProps) => (
  <CaseSection className={classNames("gap-14 @3xl:gap-20", className)}>
    {rows.map(({ image, isImageFirst = false, ...topic }) => (
      <div
        key={topic.title}
        className="grid items-center gap-6 @2xl:grid-cols-2 @2xl:gap-10"
      >
        <TextBlock {...topic} variant="sans" gapClassName="gap-4 @2xl:gap-6" />
        <MediaCard
          image={image}
          className={classNames(
            "shadow-media",
            isImageFirst && "@2xl:-order-1",
          )}
        />
      </div>
    ))}
  </CaseSection>
);
