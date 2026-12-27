import Image from "next/image";
import { HeroPoster } from "@/components/case/HeroPoster";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { GlassCaption } from "@/components/ui/GlassCaption";
import type { CaseMedia, HeroPosterContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CaseHeroProps = {
  image: CaseMedia;
  caption: string;
  deviceCenter?: number;
  poster?: HeroPosterContent;
};

// On phones the frame is less wide than the picture, so its sides are cut.
const SIZES = "(min-width: 1440px) 1144px, (min-width: 768px) 100vw, 115vw";

export const CaseHero = ({
  image,
  caption,
  deviceCenter,
  poster,
}: CaseHeroProps) => (
  <figure
    className={classNames(
      "relative overflow-hidden rounded-content bg-surface-panel",
      // On phones the caption of a poster stands below it and adds to the height.
      poster
        ? "@container md:aspect-[1144/760]"
        : "aspect-4/3 md:aspect-[1144/760]",
    )}
  >
    {image.video ? (
      <CoverVideo
        video={image.video}
        image={image}
        sizes={SIZES}
        loading="eager"
        phoneCenter={deviceCenter}
      />
    ) : (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        sizes={SIZES}
        className="object-cover"
      />
    )}
    {poster ? (
      <HeroPoster {...poster} caption={caption} />
    ) : (
      <figcaption className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
        <GlassCaption>{caption}</GlassCaption>
      </figcaption>
    )}
  </figure>
);
