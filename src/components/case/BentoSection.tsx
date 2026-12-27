import Image from "next/image";
import type { ReactNode } from "react";
import { CaseSection } from "@/components/case/CaseSection";
import { MediaCard } from "@/components/case/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import type { BentoContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type BentoSectionProps = BentoContent & { className?: string };

type BentoTileProps = { children: ReactNode; className?: string };

/** Adds a soft light along the edges, also over pictures. */
const BentoTile = ({ children, className }: BentoTileProps) => (
  <div
    className={classNames(
      "relative after:pointer-events-none after:absolute after:inset-0 after:rounded-cover after:shadow-tile-edge",
      className,
    )}
  >
    {children}
  </div>
);

/** Brand details: logo, app icon, icons, wallpaper and a button shape. */
export const BentoSection = ({
  logo,
  dock,
  icons,
  wallpaper,
  arrow,
  className,
}: BentoSectionProps) => (
  <CaseSection className={className}>
    <div
      data-corners="compact"
      className="grid gap-4 @2xl:grid-cols-[minmax(0,315fr)_minmax(0,641fr)]"
    >
      <div className="flex flex-col gap-4">
        <BentoTile className="aspect-[308/307]">
          <MediaCard image={logo} className="size-full" />
        </BentoTile>
        <BentoTile className="aspect-[315/224]">
          <Reveal className="flex size-full items-center justify-center rounded-cover bg-surface-night">
            <ul
              aria-label={icons.label}
              className="flex w-[63%] justify-between"
            >
              {icons.images.map((icon) => (
                <li key={icon.src}>
                  <Image {...icon} alt={icon.alt} />
                </li>
              ))}
            </ul>
          </Reveal>
        </BentoTile>
        <Reveal className="@max-2xl:hidden @2xl:pt-3">
          <Image {...arrow} alt={arrow.alt} />
        </Reveal>
      </div>
      <div className="flex flex-col gap-4">
        <BentoTile className="aspect-[641/309]">
          <MediaCard isWide image={dock} className="size-full" />
        </BentoTile>
        <BentoTile className="aspect-[641/316]">
          <MediaCard isWide image={wallpaper} className="size-full" />
        </BentoTile>
      </div>
    </div>
  </CaseSection>
);
