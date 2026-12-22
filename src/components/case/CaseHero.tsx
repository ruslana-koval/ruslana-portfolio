import Image from "next/image";
import { CoverVideo } from "@/components/ui/CoverVideo";
import { GlassCaption } from "@/components/ui/GlassCaption";
import type { CaseStudy } from "@/content/cases/types";

type CaseHeroProps = CaseStudy["hero"];

const SIZES = "(min-width: 1440px) 1144px, 100vw";

export const CaseHero = ({ image, caption }: CaseHeroProps) => (
  <figure className="relative aspect-square overflow-hidden rounded-content bg-surface-panel sm:aspect-[1144/760]">
    {image.video ? (
      <CoverVideo video={image.video} image={image} sizes={SIZES} />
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
    <figcaption className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
      <GlassCaption>{caption}</GlassCaption>
    </figcaption>
  </figure>
);
