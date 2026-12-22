import Image from "next/image";
import { GlassCaption } from "@/components/ui/GlassCaption";
import type { CaseStudy } from "@/content/cases/types";

type CaseHeroProps = CaseStudy["hero"];

export const CaseHero = ({ image, caption }: CaseHeroProps) => (
  <figure className="relative overflow-hidden rounded-content bg-surface-panel">
    <Image
      {...image}
      alt={image.alt}
      preload
      sizes="(min-width: 1440px) 1144px, 100vw"
      className="aspect-square w-full object-cover sm:aspect-[1144/760]"
    />
    <figcaption className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
      <GlassCaption>{caption}</GlassCaption>
    </figcaption>
  </figure>
);
