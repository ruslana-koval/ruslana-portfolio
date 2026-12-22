import Image from "next/image";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { GlassCaption } from "@/components/ui/GlassCaption";
import { Reveal } from "@/components/ui/Reveal";
import type { FigureContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CaseFigureProps = FigureContent & {
  /** Runs to the edges of the content card instead of the text column. */
  isFullBleed?: boolean;
};

export const CaseFigure = ({
  image,
  caption,
  isFullBleed = false,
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
        video && "aspect-4/3 sm:aspect-video",
        // Cancels SIDE_PADDING of the case column.
        isFullBleed ? "-mx-5 sm:-mx-10 xl:-mx-gutter" : "rounded-cover",
      )}
    >
      {video ? (
        <CoverVideo video={video} image={still} sizes={sizes} />
      ) : (
        <Image
          {...still}
          alt={still.alt}
          sizes={sizes}
          className="aspect-4/3 w-full object-cover sm:aspect-auto"
        />
      )}
      <figcaption className="absolute bottom-4 left-4 sm:bottom-7 sm:left-7">
        <GlassCaption>{caption}</GlassCaption>
      </figcaption>
    </Reveal>
  );
};
