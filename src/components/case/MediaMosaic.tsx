import type { ReactNode } from "react";
import { MediaCard } from "@/components/case/MediaCard";
import type { MosaicContent } from "@/content/cases/types";

type MediaMosaicProps = MosaicContent & {
  /** Text over the tall picture. */
  children?: ReactNode;
  tallClassName?: string;
};

/** Tall picture on the left; a wide one and two small ones on the right. */
export const MediaMosaic = ({
  tall,
  wide,
  small,
  children,
  tallClassName = "aspect-[483/651]",
}: MediaMosaicProps) => (
  <div className="grid gap-4 @2xl:grid-cols-2">
    <div className="relative">
      <MediaCard image={tall} className={tallClassName} />
      {children}
    </div>
    <div className="grid gap-4 @sm:grid-cols-2 @2xl:grid-rows-2">
      <MediaCard
        image={wide}
        className="aspect-[483/317] @sm:col-span-2 @2xl:aspect-auto"
      />
      {small.map(({ image, tag }) => (
        <MediaCard
          key={image.src}
          image={image}
          tag={tag}
          isTagTight
          className="aspect-[233/317] @2xl:aspect-auto"
        />
      ))}
    </div>
  </div>
);
