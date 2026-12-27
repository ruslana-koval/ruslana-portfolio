import type { ReactNode } from "react";
import type { CaseTagVariant } from "@/components/case/CaseTag";
import { MediaCard } from "@/components/case/MediaCard";
import type { MosaicContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type MediaMosaicProps = MosaicContent & {
  /** Text over the tall picture. */
  children?: ReactNode;
  tallClassName?: string;
  tagVariant?: CaseTagVariant;
};

/** Small pictures while the mosaic is a single column, up to `@2xl`. */
const NARROW_LAYOUT = {
  /** Whole frame of a 16:9 video. */
  video: "@max-2xl:aspect-video @max-2xl:max-h-60 @max-2xl:w-full @max-2xl:col-span-full",
  /** Portrait with the head in view. */
  portrait: "@max-2xl:max-h-90 @max-2xl:w-full @max-2xl:col-span-full",
} as const;

/**
 * Tall picture on the left; a wide one and two small ones on the right. With
 * a single small picture the right side is wider and the two are stacked.
 */
export const MediaMosaic = ({
  tall,
  wide,
  small,
  children,
  tallClassName = "aspect-[483/651]",
  tagVariant,
}: MediaMosaicProps) => {
  const isStacked = small.length === 1;

  return (
    <div
      className={classNames(
        "grid gap-4",
        isStacked ? "@2xl:grid-cols-[minmax(0,368fr)_minmax(0,588fr)]" : "@2xl:grid-cols-2",
      )}
    >
      <div className="relative">
        <MediaCard image={tall} className={tallClassName} />
        {children}
      </div>
      <div
        className={classNames(
          "grid gap-4 @sm:grid-cols-2",
          isStacked ? "@2xl:grid-rows-[369fr_311fr]" : "@2xl:grid-rows-2",
        )}
      >
        <MediaCard
          isWide
          image={wide}
          className="aspect-[483/317] @sm:col-span-2 @2xl:aspect-auto"
        />
        {small.map(({ image, tag, narrowLayout }) => (
          <MediaCard
            key={image.src}
            image={image}
            isWide={isStacked}
            tag={tag}
            isTagTight={!isStacked}
            tagVariant={tagVariant}
            className={classNames(
              "@2xl:aspect-auto",
              isStacked ? "aspect-[588/311] @sm:col-span-2" : "aspect-[233/317]",
              narrowLayout && NARROW_LAYOUT[narrowLayout],
            )}
            imageClassName={
              narrowLayout === "portrait" ? "@max-2xl:object-top" : undefined
            }
          />
        ))}
      </div>
    </div>
  );
};
