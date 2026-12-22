import { CaseSection } from "@/components/case/CaseSection";
import { MediaCard } from "@/components/case/MediaCard";
import { PosterHeader } from "@/components/case/PosterHeader";
import type { SonoStudy } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type KeyScreensSectionProps = SonoStudy["keyScreens"] & { className?: string };

export const KeyScreensSection = ({
  intro,
  screens,
  className,
}: KeyScreensSectionProps) => (
  <CaseSection className={classNames("gap-10", className)}>
    <PosterHeader {...intro} variant="quiet" />
    <div className="grid gap-4 @2xl:grid-cols-2">
      {screens.map(({ image, tag }) => (
        <MediaCard
          key={image.src}
          image={image}
          tag={tag}
          tagVariant="dark"
          className="aspect-[478/640]"
        />
      ))}
    </div>
  </CaseSection>
);
