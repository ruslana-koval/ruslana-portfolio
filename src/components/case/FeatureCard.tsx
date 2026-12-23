import { MediaCard } from "@/components/case/MediaCard";
import { TextBlock } from "@/components/case/TextBlock";
import { Reveal } from "@/components/ui/Reveal";
import type { FeatureCardContent } from "@/content/cases/types";
import { classNames } from "@/lib/class-names";

type FeatureCardProps = FeatureCardContent;

const LAYOUTS: Record<
  FeatureCardContent["layout"],
  { card: string; media: string; text: string }
> = {
  wide: {
    card: "gap-8 p-6 @2xl:col-span-2 @2xl:grid-cols-2 @2xl:items-center @2xl:gap-15.75 @2xl:p-9.75",
    media: "aspect-[414/284] @2xl:order-1",
    text: "",
  },
  bleed: {
    card: "content-start gap-8",
    media: "aspect-[477/352] rounded-none",
    text: "px-6 pb-8",
  },
  inset: {
    card: "content-start gap-8 px-6 pt-6 pb-8",
    media: "aspect-[390/298]",
    text: "",
  },
};

/** Quiet grey card with a picture or a video and a short text. */
export const FeatureCard = ({ image, layout, ...topic }: FeatureCardProps) => {
  const styles = LAYOUTS[layout];

  return (
    <Reveal
      as="li"
      className={classNames(
        "grid overflow-hidden rounded-cover bg-case-board",
        styles.card,
      )}
    >
      <MediaCard image={image} isInset className={styles.media} />
      <TextBlock
        {...topic}
        variant="sans"
        gapClassName="gap-3"
        isStatic
        className={styles.text}
      />
    </Reveal>
  );
};
