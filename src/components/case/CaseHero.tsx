import Image from "next/image";
import { HeroPoster } from "@/components/case/HeroPoster";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { GlassCaption } from "@/components/ui/GlassCaption";
import type { CaseMedia, HeroPosterContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type CaseHeroProps = {
  image: CaseMedia;
  caption: string;
  poster?: HeroPosterContent;
};

// On phones the frame is a square, so a wide picture runs past its sides.
const SIZES = "(min-width: 1440px) 1144px, (min-width: 640px) 100vw, 150vw";

export const CaseHero = ({ image, caption, poster }: CaseHeroProps) => (
  <figure
    className={classNames(
      "relative overflow-hidden rounded-content bg-surface-panel",
      // On phones the caption of a poster stands below it and adds to the height.
      poster
        ? "@container md:aspect-[1144/760]"
        : "aspect-square sm:aspect-[1144/760]",
    )}
  >
    {image.video ? (
      <CoverVideo
        video={image.video}
        image={image}
        sizes={SIZES}
        loading="eager"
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
