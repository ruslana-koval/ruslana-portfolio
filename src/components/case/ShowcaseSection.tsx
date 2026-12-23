import { CaseFigure } from "@/components/case/CaseFigure";
import { MediaMosaic } from "@/components/case/MediaMosaic";
import { FULL_BLEED } from "@/components/layout/ContentCard";
import { Reveal } from "@/components/ui/Reveal";
import type { CourtSpaceStudy } from "@/content/cases/types";

type ShowcaseSectionProps = {
  mosaic: CourtSpaceStudy["mosaic"];
  figure: CourtSpaceStudy["showcase"];
  className?: string;
};

/** Mosaic of pictures that runs straight into one large picture. */
export const ShowcaseSection = ({
  mosaic: { title, ...media },
  figure,
  className,
}: ShowcaseSectionProps) => (
  <div className={className}>
    <div className={FULL_BLEED}>
      <MediaMosaic {...media} tallClassName="aspect-[556/646]">
        <Reveal className="absolute inset-x-0 bottom-0 rounded-b-cover bg-scrim-bottom px-6 pt-16 pb-2 font-oswald text-impact-sm @3xl:px-8.5 @3xl:text-impact @4xl:text-impact-lg">
          <p>
            {title.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </p>
        </Reveal>
      </MediaMosaic>
    </div>
    <CaseFigure {...figure} isFullBleed hasOwnRatio />
  </div>
);
