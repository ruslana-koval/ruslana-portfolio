import Image from "next/image";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { GlassCaption } from "@/components/ui/GlassCaption";
import { Reveal } from "@/components/ui/Reveal";
import { FULL_BLEED } from "@/components/layout/ContentCard";
import type { FigureContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CaseFigureProps = FigureContent & {
  /** Runs to the edges of the content card instead of the text column. */
  isFullBleed?: boolean;
  /** Shows the whole picture or video at its own proportions. */
  hasOwnRatio?: boolean;
};

export const CaseFigure = ({
  image,
  caption,
  isFullBleed = false,
  hasOwnRatio = false,
}: CaseFigureProps) => {
  const { video, ...still } = image;
  const sizes = isFullBleed
    ? "(min-width: 1440px) 1144px, 100vw"
    : "(min-width: 1440px) 982px, 100vw";

  return (
    <Reveal
      as="figure"
      className={classNames(
        "relative overflow-hidden bg-surface-panel",
        video && !hasOwnRatio && "aspect-4/3 sm:aspect-video",
        isFullBleed ? FULL_BLEED : "rounded-cover",
      )}
      style={
        hasOwnRatio
          ? { aspectRatio: `${image.width} / ${image.height}` }
          : undefined
      }
    >
      {video ? (
        <CoverVideo video={video} image={still} sizes={sizes} />
      ) : (
        <Image
          {...still}
          alt={still.alt}
          sizes={sizes}
          className={classNames(
            "w-full object-cover",
            hasOwnRatio ? "h-full" : "aspect-4/3 sm:aspect-auto",
          )}
        />
      )}
      {caption && (
        <figcaption className="absolute bottom-4 left-4 sm:bottom-7 sm:left-7">
          <GlassCaption>{caption}</GlassCaption>
        </figcaption>
      )}
    </Reveal>
  );
};
