import { CaseSection } from "@/components/case/CaseSection";
import { MediaCard } from "@/components/case/MediaCard";
import { TextBlock } from "@/components/case/TextBlock";
import { FULL_BLEED } from "@/components/layout/ContentCard";
import type { OutcomeContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type OutcomeSectionProps = OutcomeContent;

const TILE = "aspect-[567/744]";

/** Closing text, then a chessboard of pictures that runs edge to edge. */
export const OutcomeSection = ({
  solution,
  value: { image, ...value },
  closing,
}: OutcomeSectionProps) => (
  <CaseSection navId="solution" className="gap-14 @3xl:gap-33">
    <TextBlock {...solution} className="max-w-118 @3xl:ml-40" />
    <div className={classNames(FULL_BLEED, "grid @2xl:grid-cols-2")}>
      <MediaCard isWide image={image} className={TILE} />
      <div className="flex items-center justify-center px-5 py-14 sm:px-10">
        <TextBlock {...value} className="max-w-109" />
      </div>
      {closing.map((picture) => (
        <MediaCard key={picture.src} isWide image={picture} className={TILE} />
      ))}
    </div>
  </CaseSection>
);
